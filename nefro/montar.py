# -*- coding: utf-8 -*-
"""Monta saida_llm.json só com trechos abertos em 2026-12-17. Sem dose inventada."""
import json
from pathlib import Path

ACESSO = "2026-12-17"
GERADO = "2026-12-17T05:40:00-03:00"
OUT = Path("/workspace/nefro/saida_llm.json")

def S(texto, fonte="fonte_01"):
    return {"conteudo": texto, "id_fonte": fonte}

def fonte(fid, titulo, editor, url, localizador, versao=None):
    return {
        "id": fid,
        "titulo": titulo,
        "editor": editor,
        "url": url,
        "data_acesso": ACESSO,
        "versao_diretriz": versao,
        "localizador": localizador,
    }

def receita(pa=None, apresentacao=None, dose=None, via=None, freq=None, dur=None, ajuste=None, alertas=None, texto=None, fonte="fonte_01"):
    return {
        "principio_ativo": pa,
        "apresentacao": apresentacao,
        "dose_padrao": dose,
        "via": via,
        "frequencia": freq,
        "duracao": dur,
        "ajuste_renal": ajuste,
        "alertas_seguranca": alertas or ["Modelo educacional inativo: revisado_por permanece nulo até ratificação."],
        "texto_modelo": texto,
        "id_fonte": fonte,
    }

def ficha(id_, nome, secoes, rec, fontes, lacunas):
    vazio = any(secoes[k]["conteudo"] in (None, "", []) for k in secoes)
    if vazio or rec["principio_ativo"] is None or lacunas:
        status = "parcial"
    else:
        status = "completo"
    return {
        "id": id_,
        "especialidade": "nefrologia",
        "nome": nome,
        "cid10": None,
        "secoes": secoes,
        "modelo_receita": rec,
        "rastreabilidade": {
            "fontes": fontes,
            "metadados_extracao": {
                "modelo": "grok-build",
                "versao_prompt": "1.0.0",
                "gerado_em": GERADO,
                "status_validacao": status,
                "revisado_por": None,
                "lacunas": lacunas,
            },
        },
    }

MSD = "Manuais MSD, edição para profissionais"
KDIGO_URL = "https://kdigo.org/wp-content/uploads/2026/05/KDIGO-2024-CKD-Guideline-Summary-Recommendations-and-Practice-Points.pdf"

fichas = []

fichas.append(ficha(
    "doenca_renal_cronica_3_5",
    "Doença renal crônica estágios 3 a 5",
    {
        "definicao": S("O sumário KDIGO 2024 exige prova de cronicidade de no mínimo 3 meses (medidas antigas de TFG, albuminúria, imagem, histologia, história ou repetição após 3 meses). Não assumir cronicidade por um único eGFR ou RAC, porque pode ser lesão aguda. Neste mesmo PDF, TFG <60 mL/min/1,73 m² é rotulada CKD G3a–G5 e TFG <30 mL/min/1,73 m² é rotulada CKD G4–G5."),
        "epidemiologia": S("Não há prevalência de G3–G5 no trecho extraído deste sumário."),
        "fisiopatologia": S("O capítulo 1 orienta estabelecer a causa pelo contexto clínico, história, medicamentos, exame, laboratório, imagem e, quando couber, genética ou biópsia. A biópsia é sugerida como teste diagnóstico aceitável quando clinicamente apropriada (recomendação 1.1.4.1, 2D)."),
        "sinais_sintomas": S("O sumário não lista um quadro clínico próprio de G3–G5 nas páginas lidas. O ponto prático 3.10.1 cita acidose com implicação clínica, por exemplo bicarbonato sérico <18 mmol/L em adultos."),
        "diagnostico": S("Testar pessoa em risco ou com DRC com albumina urinária e TFG. Após RAC, hematúria ou eGFR baixo incidentais, repetir para confirmar. Em adultos em risco, usar eGFR pela creatinina; se houver cistatina C, a categoria deve usar creatinina e cistatina (recomendação 1.1.2.1, 1B)."),
        "tratamento": S("Proteína 0,8 g/kg/dia em adultos com CKD G3–G5 (recomendação 3.3.1.1, 2C). Evitar proteína >1,3 g/kg/dia se houver risco de progressão. Sódio <2 g/dia (ou <90 mmol). Meta de sistólica <120 mmHg quando tolerada, com medida padronizada de consultório (recomendação 3.4.1, 2B), com ressalva para fragilidade, queda, vida limitada ou hipotensão postural. iECA ou BRA na albuminúria A3 sem diabetes (G1–G4, 1B), sugestão na A2 sem diabetes (2C) e recomendação na A2–A3 com diabetes (1B). Não combinar iECA, BRA e inibidor direto de renina. SGLT2i em diabetes tipo 2 com DRC e eGFR ≥20 (1A); em adultos com eGFR ≥20 e RAC ≥200 mg/g, ou insuficiência cardíaca, qualquer albuminúria (1A); sugestão se eGFR 20–45 e RAC <200 mg/g (2B). Pode-se manter o SGLT2i se a eGFR cair abaixo de 20, salvo intolerância ou início de terapia renal substitutiva. Finerenona, na figura 26: 10 mg/dia se eGFR 25–59; 20 mg/dia se eGFR ≥60, com monitorização de potássio. O ponto 3.8.2 limita o MRA não esteroidal acrescentado a iECA/BRA e SGLT2i ao diabetes tipo 2 com DRC."),
        "complicacoes": S("Hiperpotassemia pode acompanhar iECA/BRA e MRA. O ponto 3.6.3 diz que muitas vezes se maneja o potássio sem suspender o iECA/BRA. Gadolínio: se TFG <30 (G4–G5), preferir contrastes do grupo II e III do American College of Radiology. Contraste iodado venoso em TFG <60 (G3a–G5) segue consenso das sociedades de radiologia."),
    },
    receita(
        pa="finerenona",
        apresentacao=None,
        dose="10 mg ao dia se eGFR 25–59 mL/min/1,73 m²; 20 mg ao dia se eGFR ≥60",
        via="oral",
        freq="uma vez ao dia",
        dur=None,
        ajuste="Segurar se potássio >5,5 mmol/L. Reiniciar 10 mg se o potássio voltar a ≤5,0 mmol/L. A figura 26 vem dos protocolos FIDELIO-DKD e FIGARO-DKD.",
        alertas=[
            "Não é receita de toda DRC G3–G5. O ponto 3.8.2 fala em acrescentar MRA não esteroidal a iECA/BRA e SGLT2i no diabetes tipo 2 com DRC.",
            "O sumário não traz o miligrama de um SGLT2i específico.",
            "Receita não ratificada. revisado_por nulo.",
        ],
        texto="Finerenona, via oral, uma vez ao dia: 10 mg se eGFR 25–59 mL/min/1,73 m², ou 20 mg se eGFR ≥60, conforme a figura 26 do sumário KDIGO 2024. Modelo educacional, não assinado, restrito ao contexto da figura (protocolos de doença renal diabética).",
    ),
    [fonte("fonte_01", "KDIGO 2024 Clinical Practice Guideline for the Evaluation and Management of Chronic Kidney Disease — Summary of recommendation statements and practice points", "KDIGO / Kidney International", KDIGO_URL, "Kidney International (2024) 105 (Suppl 4S), S117–S314. Recomendações 3.3.1.1, 3.4.1, 3.6.1–3.6.4, 3.7.1–3.7.3 e figura 26; pontos 1.1.3.1, 4.4.1.2 e 4.4.2.1.", "2024")],
    ["Faixas internas de G3a, G3b e o corte isolado de G5 em mL/min não apareceram nas páginas extraídas, só as equivalências <60 = G3a–G5 e <30 = G4–G5.", "CID-10 não impresso nesta fonte.", "Duração da finerenona não consta na figura 26."],
))

# IgA
IGA = "https://www.msdmanuals.com/pt/profissional/nefrologia/doen%C3%A7as-glomerulares/nefropatia-por-imunoglobulina-a"
fichas.append(ficha(
    "nefropatia_iga",
    "Nefropatia por IgA (doença de Berger)",
    {
        "definicao": S("Deposição de imunocomplexos de IgA nos glomérulos, com hematúria, proteinúria e, em geral, doença renal crônica lentamente progressiva. É uma síndrome nefrítica."),
        "epidemiologia": S("Forma mais comum de glomerulonefrite no mundo, mais frequente em países asiáticos e em alguns europeus do que em países africanos e sul-americanos. Pico entre 20 e 30 anos. A página diz que um número substancial de pessoas saudáveis tem depósitos de IgA sem doença clínica."),
        "fisiopatologia": S("A página aberta descreve produção aumentada de IgA1, defeito de glicosilação com maior ligação a células mesangiais, depuração diminuída de IgA1, defeito da imunidade de mucosa, citocinas que estimulam o mesângio e agrupamentos familiares."),
        "sinais_sintomas": S("Hematúria persistente ou recorrente. Proteinúria em geral leve. Episódio agudo pode ter dor lombar e febre baixa. Hematúria macroscópica 1 a 2 dias depois de doença febril de mucosa. Glomerulonefrite rapidamente progressiva é a manifestação inicial em cerca de 5%."),
        "diagnostico": S("Urinálise e biópsia. Proteinúria leve (<1 g/dia) é típica e pode ocorrer sem hematúria. Síndrome nefrótica em cerca de 10%. Creatinina em geral normal. A biópsia mostra depósito granular de IgA e C3 no mesângio expandido, com focos proliferativos segmentares ou necrosantes. Não há, na diretriz KDIGO citada em outra ficha, biomarcador sérico ou urinário validado; o diagnóstico de IgA exige biópsia."),
        "tratamento": S("iECA ou BRA se hipertensão, creatinina >1,2 mg/dL (106,08 micromol/L) ou macroalbuminúria (proteína urinária >300 mg/dia), com alvo de proteína urinária <500 mg/dia. Esparsentana se risco de progressão rápida (relação proteína/creatinina ≥1,5). SGLT2i se a proteinúria persistir apesar do bloqueio da angiotensina. Corticoide na doença progressiva, sobretudo proteinúria nefrótica (≥3 g/dia) ou creatinina em alta. Corticoide e ciclofosfamida na lesão proliferativa ou na forma rapidamente progressiva. Transplante na doença avançada."),
        "complicacoes": S("Progressão para insuficiência renal em 5 a 60% após 10 anos. Fatores citados: proteinúria >1 g/dia, creatinina elevada, hipertensão descontrolada, hematúria microscópica persistente e fibrose glomerular ou intersticial extensa. Recorrência em cerca de 30% dos enxertos."),
    },
    receita(
        pa="esparsentana",
        alertas=["A página nomeia esparsentana quando a relação proteína/creatinina urinária é ≥1,5, sem miligrama, via, intervalo ou duração.", "iECA/BRA, SGLT2i, corticoide e ciclofosfamida também são nomeados, sem posologia fechada nesta página.", "Receita não ratificada."],
        texto=None,
    ),
    [fonte("fonte_01", "Nefropatia por imunoglobulina A", MSD, IGA, "Página profissional, atualização citada na abertura como ago. 2025. Seções Diagnóstico, tratamento (iECA/BRA, esparsentana, SGLT2) e Prognóstico (5 a 60% em 10 anos).")],
    ["CID-10 ausente na página.", "Dose, via, frequência e duração da esparsentana não constam na página aberta."],
))

MEM = "https://www.msdmanuals.com/pt/profissional/nefrologia/doen%C3%A7as-glomerulares/nefropatia-membranosa"
fichas.append(ficha(
    "nefropatia_membranosa",
    "Nefropatia membranosa",
    {
        "definicao": S("Deposição de imunocomplexos na membrana basal glomerular, com espessamento da membrana. O receptor PLA2R do podócito é o principal antígeno-alvo."),
        "epidemiologia": S("Atinge sobretudo adultos e é uma causa comum de síndrome nefrótica. Rara na criança; quando ocorre, em geral por hepatite B crônica, lúpus ou doença tireoidiana autoimune. De 6 a 15% têm câncer subjacente."),
        "fisiopatologia": S("Imunocomplexos na membrana basal. Causas secundárias citadas: medicamentos, infecções, autoimunidade (incluindo lúpus), tireoidite, câncer, parasitoses (malária, esquistossomose, leishmaniose)."),
        "sinais_sintomas": S("Início insidioso de edema e proteinúria maciça, sedimento benigno, função renal normal, pressão normal ou alta. Trombose de veia renal é mais frequente e em geral assintomática; pode dar dor no flanco, hematúria e hipertensão."),
        "diagnostico": S("Biópsia renal. A página diz que a presença ou ausência de anticorpo anti-PLA2R e a subclasse de IgG ajudam a separar a forma secundária da idiopática: depósitos da forma idiopática positivos para PLA2R e predominantemente IgG4; anti-PLA2R em geral negativo, com IgG1 e IgG2, na forma associada a neoplasia."),
        "tratamento": S("Remissão espontânea é comum. Para alto risco de progressão, a página indica corticoides e outros imunossupressores, por exemplo rituximabe ou ciclofosfamida, sem posologia."),
        "complicacoes": S("Cerca de um terço remite sozinho, um terço fica com doença renal crônica estável e um terço vai à insuficiência renal. Pouca progressão em mulheres, crianças, adultos jovens com proteinúria fora da faixa nefrótica e em quem mantém função normal 3 anos após o diagnóstico. Trombose de veia renal."),
    },
    receita(
        pa="rituximabe",
        alertas=["A página escreve «p. ex., rituximabe ou ciclofosfamida», junto de corticoides, sem dose, via, intervalo ou duração.", "Não é esquema único. Receita não ratificada."],
    ),
    [fonte("fonte_01", "Nefropatia membranosa", MSD, MEM, "Abertura da página (definição, PLA2R, 6 a 15% com câncer) e seções Diagnóstico e Prognóstico (um terço / um terço / um terço). Atualização da busca: 2025.")],
    ["CID-10 ausente.", "Posologia de rituximabe e de ciclofosfamida ausente na página aberta."],
))

NEF = "https://www.msdmanuals.com/pt/profissional/nefrologia/doen%C3%A7as-glomerulares/vis%C3%A3o-geral-da-s%C3%ADndrome-nefr%C3%B3tica"
fichas.append(ficha(
    "sindrome_nefrotica_primaria",
    "Síndrome nefrótica primária",
    {
        "definicao": S("Excreção urinária >3 g de proteína/dia por doença glomerular, mais edema ou hipoalbuminemia. A visão geral das doenças glomerulares, na mesma coleção, define síndrome nefrótica como sedimento nefrótico mais edema e hipoalbuminemia, em geral com hipercolesterolemia e hipertrigliceridemia."),
        "epidemiologia": S("Mais comum em crianças. Em adultos é frequentemente secundária, mais a diabetes, lúpus ou pré-eclâmpsia. A lista nominal das causas primárias mais comuns não veio no trecho extraído."),
        "fisiopatologia": S("Perda urinária de proteínas, sobretudo albumina, e também opsoninas, imunoglobulinas, eritropoetina, transferrina, proteínas ligadoras de hormônio (incluindo tireoglobulina e proteína ligadora de vitamina D) e antitrombina III."),
        "sinais_sintomas": S("Edema ou hipoalbuminemia acompanham a proteinúria >3 g/dia na definição da página. O sedimento nefrótico, na visão geral glomerular, tem cilindros gordurosos e corpos gordurosos ovais, com poucas células."),
        "diagnostico": S("A página manda testar causas secundárias e biopsiar de modo seletivo. Exames citados: glicose e HbA1c, FAN, sorologia de hepatite B e C, eletroforese de proteínas no soro e na urina, crioglobulinas, fator reumatoide e sorologia para sífilis."),
        "tratamento": S("Tratar a doença causadora com terapia específica. A página não nomeia um fármaco único da síndrome nefrótica primária."),
        "complicacoes": S("Infecção, hipertensão, uremia importante, hematúria e tromboses (veias cerebral, pulmonar, periférica ou renal) pesam no prognóstico. Recidiva alta no transplante quando a causa é glomeruloesclerose segmentar e focal, nefropatia por IgA ou glomerulonefrite membranoproliferativa, sobretudo a tipo 2."),
    },
    receita(
        pa=None,
        alertas=["A página não declara um princípio ativo da síndrome: manda tratar a causa.", "Receita não ratificada."],
        texto=None,
    ),
    [fonte("fonte_01", "Visão geral da síndrome nefrótica", MSD, NEF, "Definição (>3 g/dia mais edema ou hipoalbuminemia), perdas proteicas, exames de causa secundária e pontos-chave. Atualização da busca: 2025.")],
    ["A enumeração das causas primárias mais comuns estava anunciada e não veio no texto extraído.", "CID-10 ausente.", "Sem fármaco específico, o modelo de receita fica vazio de propósito."],
))

LUP = "https://www.msdmanuals.com/pt/profissional/nefrologia/doen%C3%A7as-glomerulares/nefrite-l%C3%BApica"
fichas.append(ficha(
    "nefrite_lupica",
    "Nefrite lúpica",
    {
        "definicao": S("Glomerulonefrite causada por lúpus eritematoso sistêmico."),
        "epidemiologia": S("Presente em 20 a 60% das pessoas com lúpus. Nos Estados Unidos, a página diz que afeta de modo desproporcional minorias, em particular afro-americanos."),
        "fisiopatologia": S("Deposição de imunocomplexos. Os complexos incluem antígenos nucleares, sobretudo DNA, e anticorpos antinucleares IgG de alta afinidade que fixam complemento. Na síndrome antifosfolípide, o anticoagulante lúpico circulante causa microtrombos, lesão endotelial e atrofia isquêmica cortical."),
        "sinais_sintomas": S("Hematúria, proteinúria em nível nefrótico (≥3 g/dia) e uremia nos estágios mais avançados."),
        "diagnostico": S("Biópsia renal. O índice de cronicidade da página descreve cicatriz: esclerose glomerular, crescentes fibrosos, atrofia tubular e fibrose intersticial. A classificação de atividade é usada para identificar nefrite ativa e se correlaciona menos com a progressão."),
        "tratamento": S("Tratar o lúpus. A página diz que o tratamento em geral envolve corticoides e outros imunossupressores. Não há miligrama no trecho extraído da edição em português."),
        "complicacoes": S("Uremia nos estágios avançados. Nefropatia da síndrome antifosfolípide aumenta o risco de hipertensão e de doença renal crônica ou falência renal em relação à nefrite lúpica isolada."),
    },
    receita(
        pa="corticoide",
        alertas=["A página nomeia a classe (corticoides e outros imunossupressores) sem molécula, miligrama, via ou duração no trecho em português.", "Receita não ratificada."],
    ),
    [fonte("fonte_01", "Nefrite lúpica", MSD, LUP, "Abertura (20 a 60%, proteinúria ≥3 g/dia), fisiopatologia e imunodepressão (índice de cronicidade).")],
    ["Posologia fechada ausente na página em português aberta.", "CID-10 ausente.", "Classes histológicas ISN/RPS não foram transcritas porque a tabela não veio no texto extraído."],
))

TIN = "https://www.msdmanuals.com/pt/profissional/nefrologia/doen%C3%A7as-tubulointersticiais/nefrite-tubulointersticial"
fichas.append(ficha(
    "nefrite_intersticial_aguda",
    "Nefrite intersticial aguda",
    {
        "definicao": S("Lesão primária de túbulos e interstício com queda da função renal. A forma aguda é infiltrado inflamatório e edema do interstício, em dias a meses. Mais de 95% dos casos vêm de infecção ou de reação alérgica a fármaco."),
        "epidemiologia": S("A página não dá incidência populacional. A tríade febre, exantema e eosinofilia está em menos de 10% das formas induzidas por medicamento."),
        "fisiopatologia": S("Edema intersticial e depois infiltrado de linfócitos, plasmócitos, eosinófilos e alguns polimorfonucleares. Nos casos graves há tubulite. Granuloma pode seguir betalactâmico, sulfonamida, micobactéria ou fungo; granuloma não caseoso sugere sarcoidose. Infiltrado linfoplasmocitário com fibrose estoriforme sugere doença relacionada a IgG4."),
        "sinais_sintomas": S("Muitas vezes inespecíficos, ausentes até haver insuficiência renal. Poliúria e noctúria são comuns. Latência de semanas, ou 3 a 5 dias na reexposição; extremos de 1 dia (rifampicina) a 18 meses (AINE). Febre e exantema urticariforme no início da forma medicamentosa. Dor abdominal, perda de peso e rins aumentados. Edema e hipertensão não são comuns, salvo se houver insuficiência renal."),
        "diagnostico": S("Sedimento ativo com leucócitos, eritrócitos e cilindros leucocitários, cultura sem bactéria. Eosinofilúria não é particularmente útil. Proteinúria em geral mínima; pode ser nefrótica se houver lesão glomerular concomitante por AINE, ampicilina, rifampicina, interferon alfa ou ranitidina. Hipopotassemia e acidose metabólica com ânion gap normal. Biópsia se o diagnóstico é incerto, a lesão progride, não há melhora após suspender a droga, ou se cogita corticoide."),
        "tratamento": S("Tratar a causa, por exemplo suspender o medicamento. Na forma imune e, às vezes, na medicamentosa: prednisona 1 mg/kg por via oral uma vez ao dia, com redução em 4 a 6 semanas. Mais eficaz se iniciada em até 2 semanas depois de parar o causador. A forma por AINE responde menos. A página exige biópsia antes do corticoide."),
        "complicacoes": S("Lesão renal aguda. Caso grave, tratamento tardio ou manutenção do fármaco podem deixar lesão permanente e doença renal crônica."),
    },
    receita(
        pa="prednisona",
        apresentacao=None,
        dose="1 mg/kg",
        via="oral",
        freq="uma vez ao dia",
        dur="redução gradual ao longo de 4 a 6 semanas",
        ajuste=None,
        alertas=[
            "A página pede biópsia antes de iniciar o corticoide.",
            "Mais útil se começar em até 2 semanas após suspender o causador. NTIA por AINE responde menos.",
            "Não é o tratamento de toda nefrite intersticial: primeiro suspender a causa.",
            "Receita não ratificada.",
        ],
        texto="Prednisona 1 mg/kg, via oral, uma vez ao dia, com diminuição gradual ao longo de 4 a 6 semanas. Modelo educacional da página de nefrite tubulointersticial do MSD profissional, para forma imune ou medicamentosa selecionada, depois de biópsia. Não assinado.",
    ),
    [fonte("fonte_01", "Nefrite tubulointersticial", MSD, TIN, "Seção Nefrite tubulointersticial aguda e Tratamento: prednisona 1 mg/kg VO uma vez ao dia, redução em 4 a 6 semanas. Atualização fev. 2026.")],
    ["CID-10 ausente.", "Ajuste por TFG da prednisona não consta nessa linha."],
))

NTA = "https://www.msdmanuals.com/pt/profissional/dist%C3%BArbios-geniturin%C3%A1rios/doen%C3%A7as-tubulointersticiais/necrose-tubular-aguda-nta"
fichas.append(ficha(
    "necrose_tubular_aguda",
    "Necrose tubular aguda",
    {
        "definicao": S("Lesão renal por lesão tubular aguda e disfunção. A página de lesão renal aguda acrescenta que a NTA afeta os túbulos e é mais comumente causada por isquemia; a outra causa principal é nefrotóxica."),
        "epidemiologia": S("Sem incidência populacional no trecho. É mais provável se já existe doença renal crônica."),
        "fisiopatologia": S("Hipotensão ou sepse com hipoperfusão, ou medicamento nefrotóxico. A toxina causa oclusão luminal irregular e segmentar por cilindros e debris, ou necrose tubular segmentar. Na página de LRA, pigmentos endógenos (mioglobina, hemoglobina), contraste iodado, vancomicina e aminoglicosídeos entram como nefrotoxinas."),
        "sinais_sintomas": S("Assintomática, salvo quando causa falência renal."),
        "diagnostico": S("Suspeitar quando a creatinina sobe ≥0,3 mg/dL/dia (26,5 micromol/L) acima do basal, ou 1,5 a 2 vezes, depois de hipotensão, sepse grave ou nefrotoxina. A subida pode ocorrer em 1 a 2 dias (contraste) ou mais tarde (aminoglicosídeo). Diferenciar da uremia pré-renal pelo laboratório e, se houve perda de volume, pela resposta à expansão."),
        "tratamento": S("Suporte: suspender a nefrotoxina quando possível, manter euvolemia, nutrição e tratar infecção de preferência com fármaco não nefrotóxico. A página não nomeia um princípio ativo que reverta a necrose."),
        "complicacoes": S("Falência renal. A distinção com a forma pré-renal importa porque a expansão de volume pode responder na perda de sangue ou líquido e não define a NTA já instalada."),
    },
    receita(pa=None, alertas=["Tratamento de suporte. A página não declara princípio ativo específico da NTA.", "Receita não ratificada."]),
    [fonte("fonte_01", "Necrose tubular aguda (NTA)", MSD, NTA, "Abertura, etiologia, diagnóstico (creatinina ≥0,3 mg/dL/dia ou 1,5 a 2 vezes) e tratamento de suporte."),
     fonte("fonte_02", "Lesão renal aguda", MSD, "https://www.msdmanuals.com/pt/profissional/nefrologia/les%C3%A3o-renal-aguda/les%C3%A3o-renal-aguda", "Frase: necrose tubular aguda é mais comumente causada por isquemia; outra causa principal é a lesão nefrotóxica.")],
    ["Sem fármaco específico: modelo de receita vazio de propósito.", "CID-10 ausente.", "A fonte_02 só apoia a frase sobre isquemia; o restante desta ficha está na fonte_01."],
))

LRA = "https://www.msdmanuals.com/pt/profissional/nefrologia/les%C3%A3o-renal-aguda/les%C3%A3o-renal-aguda"
fichas.append(ficha(
    "lesao_renal_aguda_isquemica",
    "Lesão renal aguda isquêmica",
    {
        "definicao": S("Lesão renal aguda é a queda rápida da função renal em dias a semanas, com acúmulo de escórias nitrogenadas, com ou sem queda do débito urinário. A forma isquêmica, nesta ficha, é a NTA por hipoperfusão: a mesma página diz que a NTA é mais comumente causada por isquemia."),
        "epidemiologia": S("Quem já tem doença renal crônica tem maior risco de LRA, de precisar de diálise na LRA e de ir a doença renal em estágio terminal. Em beneficiários do Medicare internados nos Estados Unidos em 2023, morte ou alta para cuidado paliativo ocorreu em 5,4% sem LRA, 13,8% com LRA sem diálise e 38,3% com diálise."),
        "fisiopatologia": S("Estado pré-renal prolongado ou grave leva à lesão tubular isquêmica. Causas de baixo fluxo citadas na tabela de LRA incluem depleção, perda gastrintestinal, hemorragia, sequestro, choque, vasoconstrição aferente e queda do tônus eferente."),
        "sinais_sintomas": S("Azotemia, com ou sem oligúria. O prognóstico da LRA não oligúrica (débito >500 mL/dia) é melhor do que o da oligúrica ou anúrica."),
        "diagnostico": S("Depois de otimizar o volume e excluir obstrução, a página remete ao estadiamento KDIGO 2012 em 3 estágios por creatinina ou débito urinário; a tabela numérica não veio no texto extraído. FENa <1% sugere causa pré-renal, mas também pode ocorrer em alguns tipos de NTA, inclusive rabdomiólise e contraste, e na obstrução parcial grave. FENa >2% sugere causa intrarrenal, como NTA ou nefrite intersticial aguda. Evitar gadolínio se eGFR <30 mL/min/1,73 m²."),
        "tratamento": S("Tratar a causa, repor equilíbrio hidroeletrolítico e, às vezes, dialisar. Diálise ou hemofiltração se não se controla distúrbio grave (exemplo: potássio >6 mmol/L), se o edema pulmonar persiste apesar do medicamento, se a acidose não responde, ou se há sintoma urêmico (vômito atribuído a uremia, asterixe, encefalopatia, pericardite ou convulsão). Água do dia: débito urinário da véspera mais perdas extrarrenais medidas mais 500 a 1.000 mL de perdas insensíveis. Proteína cerca de 0,8 g/kg/dia. Não há fármaco que trate a lesão isquêmica em si."),
        "complicacoes": S("Mesmo após recuperação aparente, permanece risco de DRC. Hiperpotassemia, acidose, hiperfosfatemia e uremia são as complicações que a página usa como gatilho de diálise ou de medida de suporte."),
    },
    receita(pa=None, alertas=["A página não nomeia princípio ativo da lesão isquêmica. Há medidas de suporte para potássio e acidose, e indicação de diálise, que não foram convertidas em receita.", "A linha de gluconato de cálcio veio truncada na extração e não foi fechada.", "Receita não ratificada."]),
    [fonte("fonte_01", "Lesão renal aguda", MSD, LRA, "Definição, frase da NTA isquêmica, prognóstico Medicare 2023, indicações de diálise (potássio >6 mmol/L) e restrição hídrica. Atualização fev. 2026.")],
    ["Cortes numéricos dos 3 estágios KDIGO 2012 não vieram na tabela, só a existência do estadiamento.", "Posologia de insulina, gluconato e bicarbonato não foi fechada aqui para não completar frase truncada.", "CID-10 ausente.", "Sem princípio ativo da lesão isquêmica, de propósito."],
))

ITU = "https://www.msdmanuals.com/pt/profissional/doen%C3%A7as-infecciosas/infec%C3%A7%C3%B5es-do-trato-urin%C3%A1rio/infec%C3%A7%C3%B5es-bacterianas-do-trato-urin%C3%A1rio"
fichas.append(ficha(
    "pielonefrite_aguda",
    "Pielonefrite aguda",
    {
        "definicao": S("Infecção bacteriana do parênquima renal. A página de infecções bacterianas do trato urinário descreve a pielonefrite aguda com inflamação que, em alguns dias, pode formar abscesso medular ou subcortical, com parênquima normal entre os focos."),
        "epidemiologia": S("Sem incidência própria no trecho. Necrose papilar pode ocorrer se houver diabetes, obstrução, anemia falciforme, pielonefrite em rim transplantado, candidíase ou nefropatia por analgésico."),
        "fisiopatologia": S("Células da inflamação crônica surgem em alguns dias. A via ascendente é o contexto da seção de ITU; o trecho não detalha uma sequência própria além da infecção do parênquima e da necrose papilar nas condições acima."),
        "sinais_sintomas": S("O critério de alta da página inclui capacidade de tomar antibiótico oral, imunocompetência, ausência de náusea, vômito, depleção ou sepse, ausência de obstrução, defeito anatômico e cálculo, e analgesia oral suficiente. Febre não é listada como obrigatória nesse parágrafo."),
        "diagnostico": S("Cilindros leucocitários indicam reação inflamatória e podem estar na pielonefrite, na glomerulonefrite e na nefrite tubulointersticial não infecciosa. O diagnóstico de pielonefrite, no trecho, é clínico-urinário dentro da seção de ITU, sem um ponto de corte laboratorial adicional extraído."),
        "tratamento": S("Ambulatorial se os critérios acima forem todos verdadeiros. Ciprofloxacino 500 mg por via oral duas vezes ao dia por 7 dias, ou levofloxacino 750 mg por via oral uma vez ao dia por 5 a 7 dias, se menos de 10% dos uropatógenos da comunidade forem resistentes. Alternativa se houver risco de fluoroquinolona (tendinite e ruptura): sulfametoxazol/trimetoprima 160/800 mg via oral duas vezes ao dia por 14 dias. Doença grave ou obstrução: a página reserva cefalosporinas de amplo espectro, aztreonam, betalactâmico com inibidor ou carbapenêmico, e cita piperacilina/tazobactam ou meropeném se a pielonefrite é grave, sem miligrama nessa frase. Na gestação, evitar fluoroquinolona e sulfametoxazol/trimetoprima pelos efeitos fetais citados."),
        "complicacoes": S("Abscesso, necrose papilar nas condições nomeadas, sepse se o quadro deixa de ser o perfil ambulatorial. Obstrução e cálculo tiram o paciente do esquema oral de primeira linha."),
    },
    receita(
        pa="ciprofloxacino",
        apresentacao="comprimido de 500 mg",
        dose="500 mg",
        via="oral",
        freq="duas vezes ao dia",
        dur="7 dias",
        ajuste=None,
        alertas=[
            "Só no perfil ambulatorial da página: via oral possível, imunocompetente, sem vômito, sem depleção, sem sepse, sem obstrução, sem defeito anatômico, sem cálculo, com analgesia oral.",
            "Se ≥10% de resistência local, essa linha deixa de ser a primeira escolha escrita.",
            "Levofloxacino 750 mg VO uma vez ao dia por 5 a 7 dias é a alternativa da mesma frase.",
            "Sulfametoxazol/trimetoprima 160/800 mg VO duas vezes ao dia por 14 dias se houver risco de fluoroquinolona.",
            "Ajuste por TFG não veio nessa linha.",
            "Receita não ratificada.",
        ],
        texto="Ciprofloxacino 500 mg, via oral, duas vezes ao dia, por 7 dias. Modelo educacional da seção de pielonefrite aguda do MSD profissional, restrito aos critérios ambulatoriais da página. Não assinado.",
    ),
    [fonte("fonte_01", "Infecções bacterianas do trato urinário — pielonefrite aguda", MSD, ITU, "Parágrafo Pielonefrite aguda: ciprofloxacino 500 mg VO duas vezes ao dia por 7 dias; levofloxacino 750 mg VO uma vez ao dia por 5–7 dias; TMP/SMX 160/800 mg VO duas vezes ao dia por 14 dias.")],
    ["CID-10 ausente.", "Ajuste renal do ciprofloxacino não está nessa linha.", "Miligrama de ceftriaxona, piperacilina/tazobactam e meropeném não veio no parágrafo."],
))

CALC = "https://www.msdmanuals.com/pt/profissional/dist%C3%BArbios-geniturin%C3%A1rios/c%C3%A1lculos-urin%C3%A1rios/c%C3%A1lculos-urin%C3%A1rios"
fichas.append(ficha(
    "litiase_renal_calcica",
    "Litíase renal cálcica",
    {
        "definicao": S("Cálculo urinário cujo componente é cálcio. Nos Estados Unidos, cerca de 85% dos cálculos são de cálcio, sobretudo oxalato de cálcio. A página é de cálculos urinários em geral; os números abaixo são os que ela prende ao cálcio."),
        "epidemiologia": S("Hipercalciúria é o principal fator de risco nos EUA: hereditária, em 50% dos homens e 75% das mulheres com cálculo de cálcio, com urina >250 mg/dia nos homens e >200 mg/dia nas mulheres. Hipocitratúria (citrato <350 mg/dia) em 40 a 50% de quem forma cálculo de cálcio."),
        "fisiopatologia": S("Mais de 10% dos cálculos de cálcio podem decorrer de acidose tubular renal. Até 5% de quem tem cálculo de cálcio pode ter hiperparatireoidismo primário. Oxalato urinário >40 mg/dia favorece oxalato de cálcio. Causas raras citadas: sarcoidose, intoxicação por vitamina D, hipertireoidismo, mieloma, câncer metastático e hiperoxalúria primária. Vitamina C >2000 mg/dia e dieta com restrição de cálcio entram como fatores. Obstrução completa sem infecção: disfunção permanente em geral só após 28 dias."),
        "sinais_sintomas": S("Cálculo parado no parênquima ou no coletor costuma ser assintomático até obstruir ou infectar. Cólica intensa, intermitente, 20 a 60 minutos, com náusea e vômito, quando o cálculo desce o ureter. Hematúria micro ou macroscópica."),
        "diagnostico": S("Tomografia sem contraste é a preferida. No cálculo único de cálcio sem outro fator de risco, excluir hiperparatireoidismo com urinálise e cálcio sérico em duas ocasiões. Se recorrente ou com fator de risco: eletrólitos, ácido úrico, cálcio, PTH se preciso, e duas urinas de 24 horas (volume, pH, cálcio, ácido úrico, citrato, oxalato, sódio e creatinina)."),
        "tratamento": S("Analgesia (a página cita opioide, por exemplo morfina ou fentanil, e cetorolaco, sem dose). Expulsão de cálculo <1 cm sem infecção nem obstrução: líquido em volume habitual (a página diz que aumentar líquido não acelera a saída) e bloqueador alfa, por exemplo tansulosina, sem dose. Litotripsia extracorpórea para cálculo sintomático <1 cm no coletor ou ureter proximal. Ureteroscopia para os maiores ou ureterais. Nefrolitotomia percutânea se o cálculo renal é >2 cm. Prevenção: tiazídico (exemplo clortalidona ou indapamida) na hipercalciúria, sem miligrama; citrato de potássio na hipocitratúria, sem a dose de 20 mEq, que a página reserva à dissolução de cálculo de ácido úrico e diz não se aplicar aos outros cálculos de cálcio; líquido ≥3 L/dia; cálcio da dieta 1000 mg/dia, sem restringir cálcio."),
        "complicacoes": S("Obstrução, infecção, queda persistente breve da filtração depois da saída do cálculo, e perda funcional se a obstrução completa sem infecção passa de cerca de 28 dias."),
    },
    receita(
        pa="clortalidona",
        alertas=["Nomeada, com a indapamida, como tiazídico da hipercalciúria, sem miligrama, via ou intervalo.", "A dose de citrato de potássio 20 mEq 2 a 3 vezes ao dia é de cálculo de ácido úrico, não de cálcio.", "Tansulosina é nomeada na expulsão, também sem dose.", "Receita não ratificada."],
    ),
    [fonte("fonte_01", "Cálculos urinários", MSD, CALC, "85% cálcio; hipercalciúria >250 mg/dia homens e >200 mg/dia mulheres; prevenção com tiazídico e líquido ≥3 L/dia. Atualização abr. 2025.")],
    ["CID-10 ausente.", "Miligrama de clortalidona, indapamida, tansulosina, morfina e cetorolaco ausente.", "Dose de citrato para hipocitratúria do cálculo de cálcio ausente."],
))

PKD = "https://www.msdmanuals.com/pt/profissional/nefrologia/doen%C3%A7a-renal-polic%C3%ADstica/doen%C3%A7a-renal-polic%C3%ADstica-autoss%C3%B4mica-dominante-drpad"
fichas.append(ficha(
    "doenca_policistica_autossomica_dominante",
    "Doença renal policística autossômica dominante",
    {
        "definicao": S("Doença hereditária com cistos renais, aumento gradual dos dois rins e, às vezes, insuficiência renal. Quase todas as formas vêm de mutação familiar. Herança autossômica dominante."),
        "epidemiologia": S("A maioria dos sintomáticos manifesta-se no fim da casa dos 20 anos. Insuficiência renal em 35 a 45% aos 60 anos, segundo a página."),
        "fisiopatologia": S("Mutação de PKD1 no cromossomo 16 (maioria; policistina 1) ou PKD2 no cromossomo 4 (policistina 2). Com o tempo os túbulos se separam do néfron e enchem de líquido secretado, não filtrado. Hemorragia no cisto causa hematúria. Maior risco de pielonefrite, infecção de cisto e cálculo."),
        "sinais_sintomas": S("Dor surda no flanco, abdome e lombar. Dor aguda por hemorragia de cisto ou cálculo. Febre na pielonefrite; ruptura retroperitoneal pode manter febre por semanas. Cisto hepático pode doer no hipocôndrio direito. Cefaleia, náusea, vômito e déficit de nervo craniano se houver aneurisma cerebral."),
        "diagnostico": S("Suspeita por história familiar, quadro típico ou cisto na imagem. Ultrassonografia com cistos bilaterais extensos e rins aumentados. A página diz que há critérios ultrassonográficos por idade e número de cistos, mas a tabela numérica não veio no texto extraído. TC ou RM medem volume. Teste de PKD1/PKD2 se não há família, a imagem é inconclusiva, ou a pessoa tem menos de 30 anos. Urina: proteinúria leve e hematúria micro ou macroscópica."),
        "tratamento": S("Controle estrito da pressão com iECA ou BRA, sem dose. Tratar ITU logo. Aspiração de cisto se dor por sangramento ou compressão. Nefrectomia em dor, hematúria ou infecção de repetição graves. Diálise ou transplante na insuficiência. Mais líquido para suprimir vasopressina, sem volume fechado. Tolvaptana para frear o crescimento renal e a queda da função, sobretudo se o risco de progressão é rápido; contraindicada se o fígado está comprometido de modo importante; não estudada em menores de 18 anos. Em criança, a página cita pravastatina para frear a progressão, sem dose."),
        "complicacoes": S("Insuficiência renal (35–45% aos 60 anos), pielonefrite, infecção de cisto, cálculo, hematúria, cistos hepáticos, pancreáticos e intestinais, divertículo de colo, hérnia, prolapso mitral, regurgitação aórtica, dilatação da raiz da aorta e aneurismas. A página escreve que aneurisma cerebral rompe em 65 a 75% e em geral antes dos 50 anos. Proteinúria em geral subnefrótica. Anemia é menos comum. Policitemia é rara."),
    },
    receita(
        pa="tolvaptana",
        alertas=["Nomeada como antagonista do receptor V2, sem miligrama, intervalo ou duração.", "Contraindicada na página se há comprometimento hepático importante. Não estudada abaixo de 18 anos.", "Receita não ratificada."],
    ),
    [fonte("fonte_01", "Doença renal policística autossômica dominante (DRPAD)", MSD, PKD, "PKD1/PKD2, sintomas, tolvaptana e complicações (35 a 45% de insuficiência renal aos 60 anos). Atualização out. 2025.")],
    ["Tabela de critérios ultrassonográficos por idade não extraída.", "Dose de tolvaptana, iECA, BRA e pravastatina ausente.", "CID-10 ausente.", "A frase de ruptura de aneurisma em 65 a 75% está como a página escreve, sem reinterpretação."],
))

RAS = "https://www.msdmanuals.com/pt/profissional/nefrologia/doen%C3%A7as-renovasculares/oclus%C3%A3o-e-estenose-da-art%C3%A9ria-renal"
fichas.append(ficha(
    "estenose_arteria_renal",
    "Estenose de artéria renal",
    {
        "definicao": S("Diminuição do fluxo por uma ou ambas as artérias renais ou seus ramos. Oclusão é a interrupção completa. Em geral por tromboêmbolo, aterosclerose ou displasia fibromuscular."),
        "epidemiologia": S("Sem prevalência no trecho extraído."),
        "fisiopatologia": S("Êmbolo cardíaco (fibrilação atrial, após infarto, vegetação) ou aórtico; menos vezes êmbolo gorduroso ou tumoral. Trombose espontânea ou após trauma, cirurgia, angiografia ou angioplastia. Dissecção de aorta e ruptura de aneurisma também ocluem. Oclusão rápida e total de uma artéria grande por 30 a 60 minutos resulta em infarto. Na tabela de causas de LRA, iECA e BRA diminuem o tônus eferente e a TFG, em especial na estenose bilateral."),
        "sinais_sintomas": S("Oclusão aguda completa: dor contínua no flanco, dor abdominal, febre, náusea e vômito. Pode haver hematúria macroscópica, oligúria ou anúria. Hipertensão é rara nesse quadro agudo. Depois de 24 horas podem surgir sinais de lesão renal aguda. O trecho não descreve o quadro crônico de estenose aterosclerótica além da definição."),
        "diagnostico": S("A página de LRA diz que a arteriografia convencional ocasionalmente se indica se a causa macrovascular é sugerida e há intervenção à vista. Angiorressonância pode diagnosticar estenose e trombose, com a ressalva do gadolínio. Não há critério percentual de estenose no trecho."),
        "tratamento": S("O parágrafo de tratamento da estenose crônica (angioplastia, stent ou fármaco) não veio na extração. O que está escrito é a consequência hemodinâmica: iECA e BRA podem derrubar a TFG na estenose bilateral. Não fecho indicação de revascularização."),
        "complicacoes": S("Infarto se a oclusão total dura 30 a 60 minutos. Lesão renal aguda após 24 horas na oclusão completa. Queda de TFG com iECA ou BRA na estenose bilateral."),
    },
    receita(pa=None, alertas=["Nenhum princípio ativo de revascularização ou de controle pressórico foi extraído com posologia.", "iECA e BRA aparecem como risco hemodinâmico na estenose bilateral, não como receita.", "Receita não ratificada."]),
    [fonte("fonte_01", "Oclusão e estenose da artéria renal", MSD, RAS, "Definição e oclusão aguda: dor, hematúria, infarto em 30 a 60 minutos."),
     fonte("fonte_02", "Principais causas da lesão renal aguda", MSD, "https://www.msdmanuals.com/pt/profissional/multimedia/table/principais-causas-da-les%C3%A3o-renal-aguda", "Linha do tônus eferente: iECA e BRA, especialmente na estenose arterial renal bilateral.")],
    ["Tratamento eletivo da estenose crônica não estava no texto extraído.", "CID-10 ausente.", "Sem princípio ativo, de propósito."],
))

FSGS = "https://www.msdmanuals.com/pt/profissional/nefrologia/doen%C3%A7as-glomerulares/glomerulosclerose-segmentar-e-focal"
fichas.append(ficha(
    "glomeruloesclerose_segmentar_focal",
    "Glomeruloesclerose segmentar e focal",
    {
        "definicao": S("Esclerose mesangial dispersa, segmentar, que começa em alguns glomérulos e com o tempo pode envolver todos."),
        "epidemiologia": S("Causa mais comum de síndrome nefrótica idiopática em adultos nos Estados Unidos. Especialmente comum em homens negros, segundo a página."),
        "fisiopatologia": S("Em geral idiopática. Forma secundária citada: heroína, infecção por HIV, obesidade, anemia falciforme, doença ateroembólica ou perda de néfrons (nefropatia de refluxo, nefrectomia subtotal, disgenesia)."),
        "sinais_sintomas": S("Manifesta-se sobretudo na adolescência, também em adultos jovens e de meia-idade. Início insidioso de proteinúria, hematúria leve, hipertensão e uremia."),
        "diagnostico": S("Urinálise, ureia, creatinina e proteinúria de 24 horas ou relação proteína/creatinina. Biópsia: hialinização focal e segmentar; imunofluorescência em geral com IgM e C3 nodular e disperso."),
        "tratamento": S("Inibidores da angiotensina e, na doença idiopática, corticoides e eventualmente outros imunossupressores. Sem miligrama no trecho."),
        "complicacoes": S("Remissão espontânea em menos de 10%. Insuficiência renal em cerca de metade em 8 anos; mais rápido se há fibrose tubulointersticial importante. A visão geral da síndrome nefrótica cita recidiva alta no transplante."),
    },
    receita(pa="corticoide", alertas=["Indicado na página para a forma idiopática, sem molécula, miligrama ou duração.", "Inibidor da angiotensina também é nomeado, sem dose.", "Receita não ratificada."]),
    [fonte("fonte_01", "Glomerulosclerose segmentar e focal", MSD, FSGS, "Abertura, diagnóstico por biópsia e prognóstico (<10% de remissão espontânea; metade com insuficiência renal em 8 anos).")],
    ["Posologia ausente.", "CID-10 ausente."],
))

DM = "https://www.msdmanuals.com/pt/profissional/nefrologia/doen%C3%A7as-glomerulares/nefropatia-diab%C3%A9tica"
fichas.append(ficha(
    "nefropatia_diabetica",
    "Nefropatia diabética",
    {
        "definicao": S("Esclerose e fibrose glomerulares pelas alterações metabólicas e hemodinâmicas do diabetes. Albuminúria lentamente progressiva, com piora da hipertensão e doença renal crônica."),
        "epidemiologia": S("Causa mais comum de síndrome nefrótica em adultos e de insuficiência renal no mundo, até metade dos casos novos nos Estados Unidos. Prevalência ao longo da vida de insuficiência renal cerca de 40% no diabetes tipo 1. No tipo 2, 25% terão microalbuminúria 10 anos após o diagnóstico. Um estudo citado na página: mediana de 14 anos do diagnóstico do tipo 2 até a insuficiência renal; o intervalo geral escrito é 10 a 20 anos."),
        "fisiopatologia": S("Doença de pequenos vasos, glicosilação de proteínas, citocinas (exemplo TGF-beta), expansão de matriz e mudança hemodinâmica. Hiperfiltração precoce. Membrana basal espessada. Glomerulosclerose difusa ou nodular; o nódulo pode ser lesão de Kimmelstiel-Wilson. Hialinose das arteríolas aferente e eferente. Microalbuminúria: 30 a 300 mg/dia. Macroalbuminúria: proteinúria >300 mg/dia. Síndrome nefrótica: ≥3 g/dia. Rins em geral normais ou grandes (>10 a 12 cm)."),
        "sinais_sintomas": S("A página centra o quadro na albuminúria progressiva e na hipertensão, não numa lista de sintomas urinários. Necrose papilar, acidose tubular renal tipo 4 e infecção urinária podem acelerar a queda da função."),
        "diagnostico": S("Suspeitar se há diabetes e proteinúria, sobretudo com retinopatia. Pensar em outra doença se a proteinúria maciça tem história curta de diabetes, não há retinopatia, a proteinúria sobe rápido, há hematúria macroscópica, cilindro hemático, queda rápida da TFG ou rim pequeno. Rastreio anual pela relação albumina/creatinina. Relação ≥30 mg/g (≥34 mg/mmol) em pelo menos 2 de 3 amostras em 3 a 6 meses, sem infecção ou exercício, indica microalbuminúria. Tipo 1: começar 5 anos após o diagnóstico. Tipo 2: no diagnóstico e depois todo ano. Biópsia raramente necessária."),
        "tratamento": S("HbA1c ≤7,0. A página escreve controle de pressão para <130/80 mmHg e, na mesma seção, que alguns especialistas recomendam <140/90 mmHg. Também registra a sugestão de 110 a 120/65 a 80 mmHg se a proteinúria é >1 g/dia, e a afirmação de outros de que pressão <120/85 mmHg se associa a mais morte cardiovascular e insuficiência cardíaca. Não escolho uma meta. Primeiro tratamento anti-hipertensivo: iECA, em geral tentado antes; BRA se tosse. Começar quando a microalbuminúria aparece, haja ou não hipertensão. Reduzir a dose se houver hipotensão ortostática ou creatinina sobe mais de 30%. Diurético associado na maioria, sem nome nem dose. Tratar dislipidemia, sem fármaco nessa frase. A extração interrompeu nos bloqueadores de canal de cálcio."),
        "complicacoes": S("Síndrome nefrótica, insuficiência renal, necrose papilar, acidose tubular tipo 4 e infecção urinária. A página alerta para o risco cardiovascular das metas pressóricas muito baixas, sem resolver a contradição."),
    },
    receita(
        pa="inibidor da enzima conversora de angiotensina",
        alertas=["Classe nomeada, sem molécula nem miligrama.", "A mesma página traz metas de pressão que não coincidem: <130/80, <140/90, 110–120/65–80 e o alerta de <120/85. Nenhuma foi escolhida aqui.", "Reduzir a dose se a creatinina subir mais de 30% ou se houver hipotensão ortostática.", "Receita não ratificada."],
    ),
    [fonte("fonte_01", "Nefropatia diabética", MSD, DM, "Definição, 30–300 mg/dia, RAC ≥30 mg/g, HbA1c ≤7,0 e o parágrafo das metas de pressão conflitantes.")],
    ["Miligrama do iECA ausente.", "CID-10 ausente.", "SGLT2i não estava no trecho desta página (está no sumário KDIGO da ficha de DRC, não foi copiado para cá).", "A extração do tratamento parou nos bloqueadores de canal de cálcio."],
))

NEFROESC = "https://www.msdmanuals.com/pt/profissional/dist%C3%BArbios-geniturin%C3%A1rios/doen%C3%A7as-renovasculares/nefrosclerose-arteriolar-hipertensiva"
fichas.append(ficha(
    "nefroesclerose_hipertensiva",
    "Nefroesclerose hipertensiva",
    {
        "definicao": S("Doença renal progressiva pela hipertensão crônica mal controlada. A página usa o nome nefrosclerose arteriolar hipertensiva e a descreve como benigna para separar da forma maligna, que progride rápido."),
        "epidemiologia": S("Vai à insuficiência renal em somente uma pequena porcentagem. Ainda assim é um dos diagnósticos mais comuns em quem tem insuficiência renal, porque hipertensão crônica e nefroesclerose são comuns. Sem percentual fechado no trecho."),
        "fisiopatologia": S("A hipertensão crônica lesa pequenos vasos, glomérulos e o túbulo-interstício, e disso segue insuficiência renal progressiva."),
        "sinais_sintomas": S("Sinais de insuficiência renal crônica: anorexia, náusea, vômito, prurido, sonolência ou confusão, além de lesão de órgão-alvo da hipertensão."),
        "diagnostico": S("Clínico. História de hipertensão, exame com insuficiência renal, lesão de órgão-alvo e ausência de outra causa de DRC. Suspeitar quando ureia e creatinina sobem, com hiperfosfatemia, numa pessoa hipertensa. Ultrassonografia e laboratório de rotina apoiam."),
        "tratamento": S("Controle estrito da pressão e suporte da função renal. O trecho não nomeia molécula nem meta em mmHg."),
        "complicacoes": S("Insuficiência renal, antes chamada doença renal em estágio terminal, na pequena porcentagem em que a forma dita benigna chega lá. A forma maligna, citada só para contraste, lesa órgão-alvo depressa."),
    },
    receita(pa=None, alertas=["A página não nomeia princípio ativo, só controle estrito da pressão e suporte.", "Receita não ratificada."]),
    [fonte("fonte_01", "Nefrosclerose arteriolar hipertensiva", MSD, NEFROESC, "Definição, diagnóstico clínico e frase de tratamento (controle estrito da pressão).")],
    ["Fármaco e meta pressórica ausentes nesta página.", "CID-10 ausente."],
))

RTA = "https://www.msdmanuals.com/pt/profissional/nefrologia/anormalidades-do-transporte-renal/acidose-tubular-renal"
fichas.append(ficha(
    "acidose_tubular_renal",
    "Acidose tubular renal",
    {
        "definicao": S("Acidose e distúrbio eletrolítico por falha em excretar hidrogênio (tipo 1), em reabsorver bicarbonato (tipo 2) ou por produção ou resposta anormal de aldosterona (tipo 4). Acidose metabólica crônica com ânion gap normal e, em geral, hipercloremia."),
        "epidemiologia": S("Sem incidência no trecho."),
        "fisiopatologia": S("Tipo 1: secreção distal de hidrogênio prejudicada, pH urinário persistentemente >5,5, bicarbonato plasmático frequentemente <15 mEq/L, em geral hipopotassemia, hipercalciúria e baixo citrato. Tipo 2: reabsorção proximal de bicarbonato; causas citadas incluem Fanconi, cadeia leve do mieloma, acetazolamida, sulfonamida, ifosfamida, tetraciclina vencida, estreptozocina, metais pesados, Wilson, Lowe, cistinose. Tipo 4: aldosterona; a página cita insuficiência suprarrenal, pseudo-hipoaldosteronismo e expansão de volume, por exemplo na glomerulonefrite aguda ou na DRC."),
        "sinais_sintomas": S("O tipo 1 pode complicar com nefrocalcinose e nefrolitíase se a urina é relativamente alcalina. O trecho não lista um quadro clínico único para os três tipos."),
        "diagnostico": S("Acidose hiperclorêmica com ânion gap normal e o padrão de cada tipo. No tipo 1, pH urinário >5,5 e bicarbonato frequentemente <15 mEq/L. A tabela comparativa completa não veio na extração."),
        "tratamento": S("Citrato de potássio pode substituir quando a hipopotassemia persiste ou quando há cálculo de cálcio, porque o sódio diminui a excreção de cálcio. Sem dose do citrato. Para deformidade óssea de osteomalacia ou raquitismo: ergocalciferol 800 UI por via oral uma vez ao dia e cálcio elementar 500 mg por via oral 3 vezes ao dia, por exemplo carbonato de cálcio 1250 mg por via oral 3 vezes ao dia. Isso não é o álcali da acidose."),
        "complicacoes": S("Nefrocalcinose, nefrolitíase, hipopotassemia, osteomalacia e raquitismo nas situações em que a página indica vitamina D e cálcio."),
    },
    receita(
        pa="ergocalciferol",
        apresentacao=None,
        dose="800 UI",
        via="oral",
        freq="uma vez ao dia",
        dur=None,
        alertas=["É o adjuvante ósseo da página, não a reposição de álcali.", "O álcali citado é citrato de potássio, sem dose.", "Cálcio elementar 500 mg VO 3 vezes ao dia (carbonato de cálcio 1250 mg VO 3 vezes ao dia) está na mesma frase.", "Receita não ratificada."],
        texto="Ergocalciferol 800 UI, via oral, uma vez ao dia. Modelo educacional só do adjuvante ósseo escrito na página de acidose tubular renal do MSD. Não cobre o álcali. Não assinado.",
    ),
    [fonte("fonte_01", "Acidose tubular renal", MSD, RTA, "Tipos 1, 2 e 4; tratamento com citrato de potássio sem dose e ergocalciferol 800 UI VO uma vez ao dia.")],
    ["Dose do citrato de potássio ou do bicarbonato ausente.", "CID-10 ausente.", "A tabela que compara os três tipos não foi extraída por inteiro."],
))

BART = "https://www.msdmanuals.com/pt/profissional/pediatria/anormalidades-cong%C3%AAnitas-no-transporte-renal/s%C3%ADndromes-de-bartter-e-de-gitelman"
fichas.append(ficha(
    "sindrome_bartter",
    "Síndrome de Bartter",
    {
        "definicao": S("Distúrbio autossômico recessivo do transporte renal, com perda de sódio, cloreto, potássio e hidrogênio, hipopotassemia, hiperreninemia e hiperaldosteronismo sem hipertensão, e alcalose metabólica. O defeito está no ramo ascendente da alça de Henle."),
        "epidemiologia": S("Doença rara. Incidência anual de 1,2 por milhão num estudo de base sueca citado na página."),
        "fisiopatologia": S("Reabsorção de cloreto de sódio desarranjada na alça. Aumento da prostaglandina E2 renal e defeito de concentração urinária por falha do gradiente medular. Cálcio urinário em geral alto."),
        "sinais_sintomas": S("Anormalidades eletrolíticas, de crescimento e, às vezes, neuromusculares. Sem hipertensão, apesar do hiperaldosteronismo."),
        "diagnostico": S("Sugerido por eletrólitos urinários e hormônios; a página diz que o diagnóstico em geral é de exclusão. Sódio, potássio e cloreto urinários altos para o estado de volume, alcalose metabólica e hipopotassemia."),
        "tratamento": S("Suplementação é a base: cloreto de sódio em geral 5 a 10 mEq/kg/dia; cloreto de potássio inicialmente 1 a 3 mEq/kg/dia. AINE oral, por exemplo indometacina ou ibuprofeno, porque a prostaglandina E2 participa da patogênese, sem dose. Inibidor seletivo de COX-2, por exemplo celecoxibe, também pode ser usado, e então a página manda suprimir a acidez gástrica. Magnésio (aspartato, citrato ou lactato) se houver perda, sem dose."),
        "complicacoes": S("A página liga o quadro a alteração de crescimento e, às vezes, a sintoma neuromuscular, sem uma lista fechada de eventos."),
    },
    receita(
        pa="cloreto de potássio",
        dose="inicialmente 1 a 3 mEq/kg/dia",
        via=None,
        freq=None,
        alertas=["A via da suplementação de potássio não está explícita na frase extraída.", "Cloreto de sódio 5 a 10 mEq/kg/dia é a outra perna da suplementação.", "Indometacina ou ibuprofeno orais são nomeados sem dose.", "Receita não ratificada."],
        texto=None,
    ),
    [fonte("fonte_01", "Síndromes de Bartter e de Gitelman", MSD, BART, "Bartter: alça de Henle, incidência 1,2/milhão, KCl 1 a 3 mEq/kg/dia, AINE sem dose. Atualização out. 2024.")],
    ["Via e intervalo do cloreto de potássio ausentes.", "Dose do AINE ausente.", "CID-10 ausente."],
))

fichas.append(ficha(
    "sindrome_gitelman",
    "Síndrome de Gitelman",
    {
        "definicao": S("Distúrbio autossômico recessivo do transporte, no túbulo distal, com o mesmo perfil geral de perda salina, hipopotassemia, alcalose metabólica e hiperaldosteronismo sem hipertensão. Diferencia da Bartter: hipomagnesemia e baixa excreção urinária de cálcio são comuns."),
        "epidemiologia": S("A página estima cerca de 1 em 40.000 nos Estados Unidos e escreve cerca de 3% no Japão e na China. O número de 3% fica como está impresso, sem correção."),
        "fisiopatologia": S("Defeito no túbulo distal, não na alça. Cálcio urinário em geral baixo. Hipomagnesemia comum."),
        "sinais_sintomas": S("Os mesmos grupos da página para as duas síndromes: eletrólito, crescimento e, às vezes, neuromuscular, sem hipertensão. Não há frase de sintoma exclusiva de Gitelman no trecho além do laboratório."),
        "diagnostico": S("Eletrólitos urinários e contexto de exclusão, como na página conjunta. Hipomagnesemia e calciúria baixa separam de Bartter no texto lido."),
        "tratamento": S("A mesma suplementação da página conjunta: cloreto de sódio 5 a 10 mEq/kg/dia e cloreto de potássio inicialmente 1 a 3 mEq/kg/dia. Sais de magnésio (aspartato, citrato ou lactato) se há perda, sem dose. A página não indica AINE para Gitelman."),
        "complicacoes": S("Hipomagnesemia e a alcalose hipopotassêmica. Sem lista adicional exclusiva no trecho."),
    },
    receita(
        pa="cloreto de potássio",
        dose="inicialmente 1 a 3 mEq/kg/dia",
        alertas=["Via não explícita.", "Não usar a indicação de AINE da Bartter nesta ficha: a página não a repete para Gitelman.", "Magnésio sem dose.", "Receita não ratificada.", "A prevalência de 3% no Japão e na China está como a página escreve."],
        texto=None,
    ),
    [fonte("fonte_01", "Síndromes de Bartter e de Gitelman", MSD, BART, "Gitelman: túbulo distal, 1 em 40.000 nos EUA, frase de 3% no Japão e na China, calciúria baixa, suplementação sem AINE.")],
    ["Dose de magnésio ausente.", "Via do potássio ausente.", "CID-10 ausente.", "O percentual de 3% não foi reinterpretado."],
))

AMIL = "https://www.msdmanuals.com/pt/profissional/hematologia/amiloidose/amiloidose"
MIELOMA = "https://www.msdmanuals.com/pt/profissional/nefrologia/doen%C3%A7as-tubulointersticiais/doen%C3%A7a-renal-relacionada-a-mieloma"
fichas.append(ficha(
    "amiloidose_renal",
    "Amiloidose renal",
    {
        "definicao": S("A página de amiloidose define o grupo como proteínas malformadas que se agregam em fibrilas insolúveis e se depositam nos órgãos. No rim, a página de doença renal do mieloma diz que a amiloidose AL deposita material no mesângio e/ou no espaço subepitelial ou subendotelial."),
        "epidemiologia": S("A visão geral da síndrome nefrótica chama a amiloidose de causa subdiagnosticada, mais esperada no adulto acima de 40 anos na tabela de doenças glomerulares por idade. Sem incidência renal própria no trecho."),
        "fisiopatologia": S("Cadeias leves de imunoglobulina de plasmócito clonal ou de outra doença linfoproliferativa B formam amiloide AL. A página hematológica separa também ATTR e outros tipos; o acometimento cardíaco domina o prognóstico que ela quantifica, e não foi transposto como número renal."),
        "sinais_sintomas": S("Quando o depósito glomerular gera síndrome nefrótica, vale a definição já usada: proteinúria >3 g/dia com edema ou hipoalbuminemia. A página renal do mieloma não lista um quadro exclusivo além do depósito."),
        "diagnostico": S("A página de amiloidose: diagnóstico por biópsia; a tipagem por testes imunológicos, genéticos e bioquímicos; espectrometria de massa é o método mais sensível e específico. Não há frase renal adicional de Congo red no trecho do mieloma."),
        "tratamento": S("Tratar o processo de base. Na AL de plasmócito ou doença linfoproliferativa, a página diz que a quimioterapia pode ser muito eficaz, sem esquema. Suporte e, em selecionados, transplante de órgão. Sem miligrama."),
        "complicacoes": S("Disfunção do órgão onde a fibrila se deposita. A página hematológica dá sobrevida da cardiomiopatia AL (<1 ano se grave) e não a uso como complicação renal."),
    },
    receita(pa=None, alertas=["Quimioterapia é nomeada para a AL, sem esquema. Não invento protocolo.", "Receita não ratificada."]),
    [fonte("fonte_01", "Amiloidose", MSD, AMIL, "Definição por fibrilas, biópsia e tipagem por espectrometria de massa; quimioterapia na AL sem esquema."),
     fonte("fonte_02", "Doença renal relacionada a mieloma", MSD, MIELOMA, "Amiloidose AL: depósito mesangial e/ou subepitelial ou subendotelial.")],
    ["Esquema quimioterápico ausente.", "CID-10 ausente.", "Sobrevida cardíaca não foi usada como dado renal."],
))

fichas.append(ficha(
    "rim_mieloma",
    "Rim de mieloma (nefropatia por cadeias leves)",
    {
        "definicao": S("Lesão renal do mieloma múltiplo pelas cadeias leves monoclonais (proteína de Bence Jones), filtradas e nefrotóxicas. O rim do mieloma, no texto, é a nefropatia por cilindro."),
        "epidemiologia": S("Sem percentual de acometimento renal no trecho."),
        "fisiopatologia": S("A cadeia leve satura o túbulo proximal, chega ao néfron distal e combina com proteína filtrada e uromodulina (Tamm-Horsfall) da alça ascendente larga, formando cilindro obstrutivo. Pioram o cilindro: cloreto de sódio luminal alto (por exemplo diurético de alça) e cálcio intratubular alto da hipercalcemia da lise óssea. Outras lesões: Fanconi adquirido, depósito intersticial com necrose tubular aguda, amiloidose AL, doença de depósito de cadeia leve e, raro, de cadeia pesada."),
        "sinais_sintomas": S("O trecho não lista sintomas próprios; descreve lesão tubular, glomerular e de Fanconi. Hipercalcemia é citada como promotora do cilindro."),
        "diagnostico": S("Contexto de mieloma com cadeia leve e a lesão descrita. Sem critério laboratorial numérico adicional no trecho (não há corte de cadeia livre)."),
        "tratamento": S("O esquema antineoplásico não está no texto extraído. O que a página deixa explícito é evitar o que promove cilindro: diurético de alça e hipercalcemia não controlada. Sem fármaco de tratamento com dose."),
        "complicacoes": S("Necrose tubular aguda, Fanconi, obstrução por cilindro, amiloidose AL e doença de depósito de cadeias."),
    },
    receita(pa=None, alertas=["Sem princípio ativo de tratamento no trecho. Diurético de alça é citado como fator que piora o cilindro, não como terapia.", "Receita não ratificada."]),
    [fonte("fonte_01", "Doença renal relacionada a mieloma", MSD, MIELOMA, "Cilindro de mieloma, Tamm-Horsfall, diurético de alça e hipercalcemia como promotores.")],
    ["Esquema do mieloma (corticoide, inibidor de proteassoma ou outro) ausente nesta página.", "CID-10 ausente."],
))

RPGN = "https://www.msdmanuals.com/pt/profissional/dist%C3%BArbios-geniturin%C3%A1rios/doen%C3%A7as-glomerulares/glomerulonefrite-rapidamente-progressiva"
fichas.append(ficha(
    "vasculite_anca",
    "Vasculite associada a ANCA com acometimento renal",
    {
        "definicao": S("A página de glomerulonefrite rapidamente progressiva descreve a forma pauci-imune: quase todos têm ANCA elevado, em geral antiproteinase 3 ou antimieloperoxidase, e vasculite sistêmica. É uma das causas mais frequentes de GNRP, junto da doença anti-MBG e da glomerulonefrite por imunocomplexo."),
        "epidemiologia": S("GNRP é relativamente incomum. A incidência varia com a causa. Sem número próprio de vasculite ANCA no trecho."),
        "fisiopatologia": S("GNRP é síndrome nefrítica aguda com crescentes. O critério escrito: mais de 50% dos glomérulos da amostra têm crescente. Sem tratamento, evolui para insuficiência renal em semanas ou meses. A forma pauci-imune é a ligada a ANCA nesta página."),
        "sinais_sintomas": S("Síndrome nefrítica aguda. Hemoptise pode ocorrer na granulomatose com poliangiite, frase que está na página de lesão renal aguda, não como obrigatória."),
        "diagnostico": S("História, urinálise, sorologia e biópsia. ANCA (PR3 ou MPO) na forma pauci-imune. A biópsia diferencia o padrão. Para transplante, a página pede doença quiescente por pelo menos 6 meses; o título de ANCA não precisa estar suprimido."),
        "tratamento": S("Corticoides, com ou sem ciclofosfamida ou rituximabe, e às vezes troca plasmática. Sem miligrama. Transplante é eficaz, com risco de recidiva que cai com o tempo."),
        "complicacoes": S("Insuficiência renal em semanas ou meses se não tratada. Recidiva no enxerto."),
    },
    receita(pa="rituximabe", alertas=["A página escreve corticoides com ou sem ciclofosfamida ou rituximabe, e às vezes troca plasmática, sem dose de nenhum.", "Receita não ratificada."]),
    [fonte("fonte_01", "Glomerulonefrite rapidamente progressiva", MSD, RPGN, "Forma pauci-imune (ANCA PR3 ou MPO), crescentes em >50% dos glomérulos, tratamento com corticoide ± ciclofosfamida ou rituximabe, transplante após 6 meses quiescente.")],
    ["Dose de rituximabe, ciclofosfamida, corticoide e troca plasmática ausente.", "CID-10 ausente."],
))

SHU = "https://www.msdmanuals.com/pt/profissional/hematologia/trombocitopenia-e-disfun%C3%A7%C3%A3o-plaquet%C3%A1ria/s%C3%ADndrome-hemol%C3%ADtico-ur%C3%AAmica"
fichas.append(ficha(
    "sindrome_hemolitico_uremica",
    "Síndrome hemolítico-urêmica",
    {
        "definicao": S("Doença aguda fulminante com trombocitopenia, anemia hemolítica microangiopática e lesão renal aguda."),
        "epidemiologia": S("Costuma ocorrer em crianças depois de infecção, em geral bactéria produtora de toxina Shiga, por exemplo Escherichia coli O157:H7, mas também ocorre em adultos. Sem incidência no trecho."),
        "fisiopatologia": S("Destruição plaquetária não imune, como na PTT. Lesão endotelial. Plaquetas e fibrina em pequenos vasos, com dano de plaquetas e eritrócitos. Os microtrombos não incluem o padrão de CIVD nem o infiltrado granulocítico da vasculite. Cérebro, coração e rins são os mais atingidos."),
        "sinais_sintomas": S("Lesão renal: hematúria, queda da diurese ou anúria, e/ou hipertensão. Púrpura e sangramento manifesto são incomuns apesar da trombocitopenia. Isquemia intestinal pode dar colite hemorrágica, dor, náusea, vômito e diarreia com sangue."),
        "diagnostico": S("Tríade escrita na definição. O trecho não traz corte de hemoglobina, plaquetas ou creatinina."),
        "tratamento": S("Mais da metade precisa de diálise, e nesse caso a página diz que em geral se administra eculizumabe ou ravulizumabe. Diferente da PTT, não se usam troca plasmática nem corticoide. Na SHU por desregulação do complemento, incluindo a maioria das crianças, eculizumabe, ravulizumabe ou pegcetacoplan com frequência revertem a insuficiência renal. Sem dose."),
        "complicacoes": S("Lesão renal aguda, anúria, necessidade de diálise em mais da metade, colite hemorrágica e acometimento de cérebro e coração."),
    },
    receita(pa="eculizumabe", alertas=["Nomeado, com ravulizumabe e pegcetacoplan, sem miligrama, via ou intervalo.", "A página diz para não usar troca plasmática nem corticoide, ao contrário da PTT.", "Receita não ratificada."]),
    [fonte("fonte_01", "Síndrome hemolítico-urêmica", MSD, SHU, "Definição, E. coli O157:H7, tratamento: eculizumabe ou ravulizumabe se há diálise; sem troca plasmática nem corticoide.")],
    ["Dose do inibidor de complemento ausente.", "CID-10 ausente."],
))

PSGN = "https://www.msdmanuals.com/pt/profissional/dist%C3%BArbios-geniturin%C3%A1rios/doen%C3%A7as-glomerulares/glomerulonefrite-p%C3%B3s-infecciosa-gnpi"
fichas.append(ficha(
    "glomerulonefrite_pos_estreptococica",
    "Glomerulonefrite pós-estreptocócica",
    {
        "definicao": S("Glomerulonefrite depois de infecção, em geral cepa nefritogênica de estreptococo beta-hemolítico do grupo A."),
        "epidemiologia": S("A maioria dos casos é pelo tipo 12 (faringite) ou tipo 49 (impetigo). Latência típica 6 a 21 dias, podendo chegar a 6 semanas. Num estudo citado na página de GNRP, cerca de 12% progrediram para glomerulonefrite rapidamente progressiva."),
        "fisiopatologia": S("Pós-infecciosa, por cepa nefritogênica. O mecanismo fino (depósito de imunocomplexo) não está desenvolvido no trecho além do contexto de glomerulonefrite após a infecção."),
        "sinais_sintomas": S("De hematúria assintomática com proteinúria leve até nefrite completa: hematúria micro ou macroscópica (coca-cola, marrom, enegrecida ou francamente hemorrágica), proteinúria às vezes nefrótica, oligúria, edema, hipertensão e lesão renal aguda."),
        "diagnostico": S("História e urinálise; complemento baixo confirma, às vezes com sorologia. Proteinúria 0,5 a 2 g/m²/dia. Eritrócitos dismórficos, leucócitos, células tubulares e cilindros. Relação proteína/creatinina em geral 0,2 a 2 (normal <0,2), ocasionalmente nefrótica (≥3 g/dia)."),
        "tratamento": S("Suporte. Pode incluir restrição de proteína, sódio e líquido, e tratar edema e hipertensão nos casos graves. Às vezes diálise. A página não nomeia antibiótico nem imunossupressor como tratamento da nefrite já instalada."),
        "complicacoes": S("Lesão renal aguda, hipertensão, edema e, no estudo citado, progressão para GNRP em cerca de 12%."),
    },
    receita(pa=None, alertas=["Tratamento de suporte. Sem princípio ativo da nefrite na página.", "Receita não ratificada."]),
    [fonte("fonte_01", "Glomerulonefrite pós-infecciosa (GNPI)", MSD, PSGN, "Tipos 12 e 49, latência 6 a 21 dias, proteinúria 0,5 a 2 g/m²/dia, tratamento de suporte."),
     fonte("fonte_02", "Glomerulonefrite rapidamente progressiva", MSD, RPGN, "Cerca de 12% de um estudo de glomerulonefrite pós-estreptocócica progrediram para GNRP.")],
    ["Sem fármaco da nefrite, de propósito.", "CID-10 ausente."],
))

REFL = "https://www.msdmanuals.com/pt/profissional/doen%C3%A7as-infecciosas/infec%C3%A7%C3%B5es-do-trato-urin%C3%A1rio/nefropatia-de-refluxo-pielonefrite-cr%C3%B4nica"
fichas.append(ficha(
    "nefropatia_refluxo",
    "Nefropatia de refluxo",
    {
        "definicao": S("Cicatriz renal e atrofia do parênquima por lesão inflamatória aguda. Ocorre quase só quando há anomalia anatômica importante e está fortemente associada ao refluxo vesicoureteral na lactância e na infância. A página também a chama de pielonefrite crônica."),
        "epidemiologia": S("Na página de infecções bacterianas do trato urinário, refluxo vesicoureteral é identificado em imagem em 30 a 40% das crianças depois de ITU. Não há incidência da nefropatia já cicatricial no trecho."),
        "fisiopatologia": S("Mecanismo habitual: refluxo de urina infectada para a pelve. Causas: uropatia obstrutiva, cálculo de estruvita e, mais vezes, refluxo vesicoureteral. Atrofia e deformidade dos cálices com cicatriz do parênquima. Pode ir a doença renal crônica. Focos residuais de infecção predispõem a bacteremia."),
        "sinais_sintomas": S("O trecho de nefropatia de refluxo não lista sintomas próprios além da consequência da cicatriz e da infecção de repetição. A página antiga de pielonefrite crônica, do mesmo tema, dizia que os sintomas podem faltar ou incluir febre, mal-estar e dor no flanco."),
        "diagnostico": S("Imagem com cicatriz cortical. Na descrição de pielonefrite crônica da coleção, as cicatrizes são grandes, profundas, em geral até um cálice, mais no polo superior. Urina e urocultura entram no diagnóstico da forma infecciosa crônica."),
        "tratamento": S("Corrigir a obstrução. Se a obstrução não sai e a ITU repete, antibiótico prolongado, por exemplo sulfametoxazol/trimetoprima, trimetoprima, fluoroquinolona ou nitrofurantoína, que pode ser necessário por tempo indefinido. Sem dose. Às vezes nefrectomia e, em seguida, transplante. Quem vai a transplante e tem nefropatia de refluxo pode precisar de nefrectomia antes."),
        "complicacoes": S("Doença renal crônica, bacteremia a partir de foco residual, e infecção do trato urinário no transplantado."),
    },
    receita(
        pa="sulfametoxazol/trimetoprima",
        alertas=["Citado como exemplo de antibiótico prolongado, ao lado de trimetoprima, fluoroquinolona e nitrofurantoína, sem dose nem duração fechada. Pode ser indefinido se a obstrução permanece.", "Receita não ratificada."],
    ),
    [fonte("fonte_01", "Nefropatia de refluxo (pielonefrite crônica)", MSD, REFL, "Definição, refluxo de urina infectada, antibiótico prolongado sem dose. Atualização mar. 2026."),
     fonte("fonte_02", "Infecções bacterianas do trato urinário", MSD, ITU, "Refluxo vesicoureteral em 30 a 40% das crianças após ITU na imagem.")],
    ["Dose e duração do antibiótico ausentes.", "CID-10 ausente."],
))

CIST = "https://www.msdmanuals.com/pt/profissional/pediatria/anormalidades-cong%C3%AAnitas-no-transporte-renal/cistin%C3%BAria"
fichas.append(ficha(
    "cistinuria",
    "Cistinúria",
    {
        "definicao": S("Defeito hereditário do túbulo em que a reabsorção de cistina está prejudicada, a excreção urinária aumenta e formam-se cálculos de cistina."),
        "epidemiologia": S("Sem prevalência no trecho. Sintomas podem começar na criança, mas em geral entre 10 e 30 anos."),
        "fisiopatologia": S("Menor reabsorção proximal de cistina e maior concentração urinária. A cistina é pouco solúvel na urina ácida; acima da solubilidade, precipita e forma cálculo."),
        "sinais_sintomas": S("Cólica renal. Infecção urinária e doença renal crônica podem seguir a obstrução."),
        "diagnostico": S("Cristais hexagonais marrom-amarelados na urina são diagnósticos. Cianeto-nitroprussiato pode revelar cistina. Excreção quantitativa em geral >400 mg/dia (normal <30 mg/dia)."),
        "tratamento": S("Penicilamina e tiopronina são os quelantes citados. Piridoxina deve ser dada com a penicilamina. Sem dose de nenhum dos três. Cerca de metade desenvolve toxicidade da penicilamina: febre, exantema, artralgia ou, mais raro, síndrome nefrótica, pancitopenia ou reação lúpus-símile."),
        "complicacoes": S("Cálculo, infecção, doença renal crônica e toxicidade do quelante, inclusive síndrome nefrótica."),
    },
    receita(
        pa="tiopronina",
        alertas=["Nomeada junto da penicilamina, sem dose.", "Piridoxina acompanha a penicilamina, sem dose.", "Cerca de metade tem alguma toxicidade com penicilamina.", "Receita não ratificada."],
    ),
    [fonte("fonte_01", "Cistinúria", MSD, CIST, "Excreção >400 mg/dia (normal <30 mg/dia); penicilamina e tiopronina sem dose.")],
    ["Dose de tiopronina, penicilamina e piridoxina ausente.", "CID-10 ausente.", "Meta de pH urinário e volume hídrico não vieram no trecho."],
))

ALDO = "https://www.msdmanuals.com/pt/profissional/dist%C3%BArbios-end%C3%B3crinos-e-metab%C3%B3licos/doen%C3%A7as-suprarrenais/aldosteronismo-prim%C3%A1rio"
fichas.append(ficha(
    "hiperaldosteronismo_primario",
    "Hiperaldosteronismo primário",
    {
        "definicao": S("Produção autônoma de aldosterona pelo córtex suprarrenal, por hiperplasia, adenoma ou carcinoma. Também chamada síndrome de Conn na página."),
        "epidemiologia": S("Pequenos adenomas secretores são cada vez mais reconhecidos como causa de hipertensão primária, mesmo com potássio normal. Sem percentual no trecho."),
        "fisiopatologia": S("A retenção de sódio e água aumenta o volume e reduz a renina. Causas: adenoma em geral unilateral, hiperplasia, carcinoma. Há forma hereditária dominante suprimível por dexametasona, sem dose. Não confundir com Liddle: na Liddle, renina e aldosterona são baixas."),
        "sinais_sintomas": S("Fraqueza episódica, hipertensão e hipopotassemia. Hipertensão diastólica e nefropatia hipocalêmica com poliúria e polidipsia são comuns. Podem ocorrer hipernatremia, hipovolemia e alcalose hipocalêmica, com parestesia, paralisia transitória e tetania."),
        "diagnostico": S("A aldosterona não cai abaixo do valor diagnóstico porque a produção é autônoma. Alguns preferem 3 dias de carga oral de sal. O número do ponto de corte e a relação aldosterona/renina não vieram no trecho. Renina baixa com aldosterona baixa sugere outro mineralocorticoide (alcaçuz, Cushing, Liddle), não este diagnóstico."),
        "tratamento": S("O tratamento (cirurgia do adenoma ou antagonista mineralocorticoide) não está no texto extraído. A única menção farmacológica é a supressão por dexametasona na forma hereditária, sem dose."),
        "complicacoes": S("Hipertensão e nefropatia hipocalêmica. Paralisia transitória e tetania no trecho de sintomas."),
    },
    receita(pa=None, alertas=["Nenhum princípio ativo de tratamento foi extraído. Dexametasona só é citada na forma hereditária suprimível, sem dose.", "Receita não ratificada."]),
    [fonte("fonte_01", "Aldosteronismo primário", MSD, ALDO, "Definição, hipopotassemia, carga de sal de 3 dias sem o valor de corte, e o contraste com renina e aldosterona baixas.")],
    ["Ponto de corte da aldosterona e da relação com a renina ausentes.", "Fármaco e dose do tratamento ausentes.", "CID-10 ausente."],
))

NDI = "https://www.msdmanuals.com/pt/profissional/nefrologia/anormalidades-do-transporte-renal/resist%C3%AAncia-a-arginina-vasopressina"
fichas.append(ficha(
    "diabetes_insipido_nefrogenico",
    "Diabetes insípido nefrogênico",
    {
        "definicao": S("A página usa o nome atual resistência à arginina vasopressina (AVP-R), antes diabetes insípido nefrogênico: incapacidade de concentrar a urina por resposta tubular prejudicada à vasopressina, com grande volume de urina diluída."),
        "epidemiologia": S("Forma leve adquirida pode ocorrer em pessoa idosa ou em insuficiência renal aguda ou crônica. Sem incidência no trecho."),
        "fisiopatologia": S("O túbulo não responde ao ADH. Forma adquirida quando doença medular ou do néfron distal, ou medicamento, impede a concentração. Causas citadas: DRPAD, doença policística medular e nefronoftise, nefropatia da anemia falciforme, rim esponjoso medular, pielonefrite, hipercalcemia, amiloidose, Sjögren, lítio e outros fármacos (demeclociclina, anfotericina B, dexametasona, dopamina, ifosfamida, ofloxacino, orlistate), e talvez nefropatia hipocalêmica crônica."),
        "sinais_sintomas": S("A definição implica poliúria de urina diluída. O trecho extraído não acrescenta uma lista de sintomas além disso."),
        "diagnostico": S("O título e a definição fecham o conceito. O protocolo de privação hídrica e o corte de osmolalidade não vieram no texto extraído."),
        "tratamento": S("O tratamento farmacológico (tiazídico ou outro) não está no trecho extraído. A página lista lítio entre as causas, não como terapia."),
        "complicacoes": S("A forma adquirida acompanha as doenças tubulointersticiais citadas e pode ser leve no idoso ou na insuficiência renal."),
    },
    receita(pa=None, alertas=["Nenhum princípio ativo de tratamento no trecho. Lítio está na lista de causas.", "Receita não ratificada."]),
    [fonte("fonte_01", "Resistência a arginina vasopressina (diabetes insípido nefrogênico)", MSD, NDI, "Definição e lista de causas adquiridas, incluindo lítio. Atualização 2026.")],
    ["Teste diagnóstico numérico e tratamento ausentes na extração.", "CID-10 ausente."],
))

RAB = "https://www.msdmanuals.com/pt/profissional/nefrologia/les%C3%A3o-renal-aguda/rabdomi%C3%B3lise"
fichas.append(ficha(
    "rabdomiolise_com_lra",
    "Rabdomiólise com lesão renal aguda",
    {
        "definicao": S("Ruptura do músculo esquelético com liberação de mioglobina, creatina quinase e eletrólitos. A lesão renal aguda é complicação da mioglobinúria."),
        "epidemiologia": S("A tríade fraqueza, mialgia e urina cor de chá ou marrom-avermelhada ocorre em menos de 10%. Lesão renal aguda em 15 a 55%, mais provável se há desidratação, sepse ou CK acima de 15.000 UI/L (250 microkat/L)."),
        "fisiopatologia": S("Mioglobina e eletrólitos saem do miócito. Mioglobinúria e o distúrbio eletrolítico lesionam órgãos, inclusive o rim. Causas citadas: distúrbio eletrolítico (hipopotassemia, hipofosfatemia), endocrineopatia (cetoacidose, hiperglicemia hiperosmolar), doença genética muscular, exercício extremo ou imobilização prolongada."),
        "sinais_sintomas": S("Fraqueza, mialgia e urina escura, nem sempre juntas. A página não exige a tríade."),
        "diagnostico": S("CK em geral >5 vezes o limite superior; o exemplo da página é >1000 UI/L (16,7 microkat/L). Mioglobina urinária apoia, sobretudo se não há eritrócito no sedimento. Mioglobinúria detectável acima de 250 mcg/mL. Pode haver subida rápida da creatinina, hiperpotassemia, hiperuricemia, hipo ou hipercalcemia, hiperfosfatemia, acidose láctica e trombocitopenia."),
        "tratamento": S("Suporte com líquido intravenoso para prevenir a lesão renal, tratar a causa e as complicações (ventilação se houver insuficiência respiratória). Sem tipo de soro, sem vazão e sem fármaco com dose."),
        "complicacoes": S("Lesão renal aguda (15 a 55%), distúrbio eletrolítico, acidose láctica, trombocitopenia e insuficiência respiratória."),
    },
    receita(pa=None, alertas=["Líquido intravenoso sem volume nem vazão na página. Sem princípio ativo.", "Receita não ratificada."]),
    [fonte("fonte_01", "Rabdomiólise", MSD, RAB, "CK >5 vezes o limite (exemplo >1000 UI/L); LRA em 15 a 55% se CK >15.000 UI/L; líquido IV sem vazão. Atualização fev. 2026.")],
    ["Volume e vazão do soro ausentes.", "CID-10 ausente."],
))

CON = "https://www.msdmanuals.com/pt/profissional/dist%C3%BArbios-geniturin%C3%A1rios/doen%C3%A7as-tubulointersticiais/nefropatia-por-contraste"
fichas.append(ficha(
    "nefropatia_contraste",
    "Nefropatia induzida por contraste",
    {
        "definicao": S("Piora da função renal depois de contraste radiológico intravenoso, em geral temporária. É necrose tubular aguda por contraste iodado, todos nefrotóxicos."),
        "epidemiologia": S("Sem incidência no trecho. O risco sobe com idade, DRC prévia, diabetes, insuficiência cardíaca, mieloma, dose alta (exemplo >100 mL de contraste hiperosmolar), depleção de volume, AINE, diurético, iECA e outro nefrotóxico (aminoglicosídeo)."),
        "fisiopatologia": S("Mecanismo preciso desconhecido. A página suspeita de vasoconstrição renal mais efeito citotóxico, talvez por radical livre de oxigênio, levando a necrose tubular aguda. Iodixanol, iso-osmolal, tem 290 mOsm/kg, quase igual ao sangue; os outros citados são hiperosmolares em relação ao sangue."),
        "sinais_sintomas": S("Em geral sem quadro próprio além da piora laboratorial da função renal."),
        "diagnostico": S("Creatinina sobe de modo progressivo 24 a 48 horas depois do contraste."),
        "tratamento": S("Suporte. Prevenção: expansão com soro fisiológico isotônico antes e depois do contraste. Sem volume nem vazão. O sumário KDIGO 2024, na ficha de DRC, manda avaliar risco de LRA no contraste intra-arterial cardíaco e seguir consenso radiológico no contraste venoso se a TFG é <60."),
        "complicacoes": S("Necrose tubular aguda, em geral temporária. Fatores de risco acima aumentam a chance."),
    },
    receita(pa=None, alertas=["Soro fisiológico isotônico é a prevenção escrita, sem volume. Não converti em receita.", "Receita não ratificada."]),
    [fonte("fonte_01", "Nefropatia por contraste", MSD, CON, "Definição, creatinina em 24 a 48 h, soro fisiológico isotônico sem volume, dose >100 mL como exemplo de risco."),
     fonte("fonte_02", "KDIGO 2024 CKD guideline summary", "KDIGO / Kidney International", KDIGO_URL, "Practice Point 4.4.1.1 e 4.4.1.2: contraste e TFG <60 mL/min/1,73 m² (G3a–G5).", "2024")],
    ["Volume do soro fisiológico ausente.", "CID-10 ausente."],
))

TX = "https://www.msdmanuals.com/pt/profissional/nefrologia/tratamento-de-substitui%C3%A7%C3%A3o-renal/transplante-de-rim"
fichas.append(ficha(
    "rejeicao_transplante_renal",
    "Rejeição de transplante renal",
    {
        "definicao": S("Episódio em que o enxerto é agredido apesar da imunossupressão. A página separa rejeição mediada por anticorpo e rejeição mediada por célula T, distinguíveis pela biópsia."),
        "epidemiologia": S("Cerca de 20% dos receptores têm um ou mais episódios no primeiro ano."),
        "fisiopatologia": S("Indução na cirurgia, por exemplo globulina antitimócito ou alentuzumabe, em quase todos. Inibidor de calcineurina logo após o transplante, titulado para reduzir toxicidade e rejeição, mantendo nível sérico alto o bastante para evitá-la. A rejeição crônica não é igual à nefropatia crônica do aloenxerto, que a página define como insuficiência do enxerto ≥3 meses, na maioria por toxicidade de inibidor de calcineurina, nefropatia diabética ou hipertensiva, ou poliomavírus tipo 1."),
        "sinais_sintomas": S("O trecho não lista febre, dor ou queda de diurese. O marcador implícito é a piora da função do enxerto que leva à biópsia."),
        "diagnostico": S("Biópsia para separar rejeição por anticorpo, rejeição por célula T, toxicidade de inibidor de calcineurina, nefropatia diabética ou hipertensiva e infecção por poliomavírus tipo 1."),
        "tratamento": S("A maioria dos episódios é tratada com bolus de corticoide, sem miligrama. Contribuem, a longo prazo, para insuficiência do rim, perda do enxerto ou ambas. Sem esquema de globulina ou de aumento do inibidor de calcineurina no trecho."),
        "complicacoes": S("Insuficiência renal e perda do enxerto. Toxicidade do inibidor de calcineurina entra no diagnóstico diferencial, não como complicação automática de todo episódio."),
    },
    receita(
        pa="corticoide",
        alertas=["A página diz bolus de corticoide na maioria dos episódios, sem molécula, miligrama, via ou número de doses.", "Receita não ratificada."],
    ),
    [fonte("fonte_01", "Transplante de rim", MSD, TX, "Cerca de 20% com rejeição no primeiro ano; a maioria tratada com bolus de corticoide, sem dose. Nefropatia crônica do aloenxerto ≥3 meses.")],
    ["Dose do bolus ausente.", "CID-10 ausente.", "Nível-alvo do inibidor de calcineurina ausente."],
))

assert len(fichas) == 30, len(fichas)
ids = [f["id"] for f in fichas]
assert len(ids) == len(set(ids))
OUT.write_text(json.dumps(fichas, ensure_ascii=False, indent=2), encoding="utf-8")
print("escrevi", OUT, "n=", len(fichas))
