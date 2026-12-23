import json, sys, yaml
from jsonschema import Draft7Validator

PROIBIDOS = ["wikipedia.org", "medium.com", "webmd.com", "blogspot.", "wordpress.com"]
SECOES = ["definicao","epidemiologia","fisiopatologia","sinais_sintomas","diagnostico","tratamento","complicacoes"]

def validar(caminho_yaml, caminho_json):
    with open(caminho_yaml, encoding="utf-8") as arq:
        config = yaml.safe_load(arq)
    esquema = config["esquema"]
    esperados = [d["id"] for d in config["doencas"]]

    with open(caminho_json, encoding="utf-8") as arq:
        fichas = json.load(arq)
    if isinstance(fichas, dict):
        fichas = [fichas]

    validador = Draft7Validator(esquema)
    relatorio, ids_vistos = [], []

    for ficha in fichas:
        item = {"id": ficha.get("id"), "situacao": "aprovado", "erros": [], "avisos": []}
        ids_vistos.append(ficha.get("id"))

        erros_esquema = sorted(validador.iter_errors(ficha), key=lambda e: list(e.path))
        for erro in erros_esquema:
            item["erros"].append("esquema: " + erro.message)

        if not erros_esquema:
            fontes = {f["id"]: f for f in ficha["rastreabilidade"]["fontes"]}
            usadas = [ficha["secoes"][s]["id_fonte"] for s in SECOES]
            usadas.append(ficha["modelo_receita"]["id_fonte"])
            for ref in usadas:
                if ref is not None and ref not in fontes:
                    item["erros"].append("fonte inexistente: " + str(ref))
            for fonte in fontes.values():
                if any(p in fonte["url"] for p in PROIBIDOS):
                    item["erros"].append("dominio proibido: " + fonte["url"])
                if not fonte.get("localizador"):
                    item["erros"].append("fonte sem localizador: " + fonte["id"])
            vazios = [s for s in SECOES if ficha["secoes"][s]["conteudo"] in (None, "", [])]
            if vazios:
                item["avisos"].append("secoes vazias: " + ", ".join(vazios))
            if ficha["modelo_receita"]["principio_ativo"] is None:
                item["avisos"].append("modelo_receita sem principio ativo")

        if item["erros"]:
            item["situacao"] = "reprovado"
        elif item["avisos"]:
            item["situacao"] = "parcial"
        relatorio.append(item)

    faltando = [i for i in esperados if i not in ids_vistos]
    duplicados = [i for i in set(ids_vistos) if ids_vistos.count(i) > 1]
    resumo = {
        "esperadas": len(esperados),
        "recebidas": len(fichas),
        "faltando": faltando,
        "duplicadas": duplicados,
        "aprovadas": sum(1 for r in relatorio if r["situacao"] == "aprovado"),
        "parciais": sum(1 for r in relatorio if r["situacao"] == "parcial"),
        "reprovadas": sum(1 for r in relatorio if r["situacao"] == "reprovado"),
    }
    resultado = {"resumo": resumo, "itens": relatorio}
    print(json.dumps(resultado, ensure_ascii=False, indent=2))
    with open("relatorio_validacao.json", "w", encoding="utf-8") as arq:
        json.dump(resultado, arq, ensure_ascii=False, indent=2)
    return 1 if (resumo["reprovadas"] or faltando or duplicados) else 0

if __name__ == "__main__":
    if len(sys.argv) != 3:
        print("Uso: python validar_nefro.py nefrologia.yaml saida_llm.json")
        sys.exit(2)
    sys.exit(validar(sys.argv[1], sys.argv[2]))
