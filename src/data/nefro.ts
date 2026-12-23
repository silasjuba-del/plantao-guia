import fichasJson from "./nefro.json";
import relatorioJson from "./nefro-relatorio.json";

export const FONTE_NEFRO =
  "Base de estudo KDIGO 2024 e Manuais MSD para profissionais, aberta em 17/12/2026. Não é o Guia de Prescrições da Emergência, não é o Harrison e não é a seção de cardiologia. Onde a página não fechou miligrama, a ficha não completa. Nenhuma receita está ratificada.";

export type SituacaoNefro = "aprovado" | "parcial" | "reprovado";

export type SecaoNefro = { conteudo: string | string[] | null; id_fonte: string | null };

export type FichaNefro = {
  id: string;
  especialidade: "nefrologia";
  nome: string;
  cid10: string | null;
  secoes: {
    definicao: SecaoNefro;
    epidemiologia: SecaoNefro;
    fisiopatologia: SecaoNefro;
    sinais_sintomas: SecaoNefro;
    diagnostico: SecaoNefro;
    tratamento: SecaoNefro;
    complicacoes: SecaoNefro;
  };
  modelo_receita: {
    principio_ativo: string | null;
    apresentacao: string | null;
    dose_padrao: string | null;
    via: string | null;
    frequencia: string | null;
    duracao: string | null;
    ajuste_renal: string | null;
    alertas_seguranca: string[];
    texto_modelo: string | null;
    id_fonte: string | null;
  };
  rastreabilidade: {
    fontes: {
      id: string;
      titulo: string;
      editor: string;
      url: string;
      data_acesso: string;
      versao_diretriz: string | null;
      localizador: string;
    }[];
    metadados_extracao: {
      modelo: string;
      versao_prompt: "1.0.0";
      gerado_em: string;
      status_validacao: "completo" | "parcial" | "falhou";
      revisado_por: string | null;
      lacunas: string[];
    };
  };
};

export const fichasNefro = fichasJson as FichaNefro[];

const situacao = new Map(
  (relatorioJson as { itens: { id: string; situacao: SituacaoNefro }[] }).itens.map((item) => [item.id, item.situacao]),
);

export function situacaoNefro(id: string): SituacaoNefro {
  return situacao.get(id) ?? "parcial";
}

export function fichaNefroById(id: string) {
  return fichasNefro.find((item) => item.id === id);
}

export const ORDEM_SECAO: { chave: keyof FichaNefro["secoes"]; titulo: string }[] = [
  { chave: "definicao", titulo: "Definição" },
  { chave: "epidemiologia", titulo: "Epidemiologia" },
  { chave: "fisiopatologia", titulo: "Fisiopatologia" },
  { chave: "sinais_sintomas", titulo: "Sinais e sintomas" },
  { chave: "diagnostico", titulo: "Diagnóstico" },
  { chave: "tratamento", titulo: "Tratamento na fonte" },
  { chave: "complicacoes", titulo: "Complicações" },
];

export function textoSecao(secao: SecaoNefro) {
  if (secao.conteudo == null) return "A fonte aberta não trouxe este bloco.";
  return Array.isArray(secao.conteudo) ? secao.conteudo.join("\n") : secao.conteudo;
}

export function textoFicha(ficha: FichaNefro) {
  const linhas = [
    ficha.nome,
    situacaoNefro(ficha.id) === "parcial" ? "PENDENTE — sem princípio ativo na fonte." : "Estudo — receita não ratificada.",
    "",
  ];
  for (const bloco of ORDEM_SECAO) {
    linhas.push(bloco.titulo, textoSecao(ficha.secoes[bloco.chave]), "");
  }
  linhas.push("Lacunas", ...ficha.rastreabilidade.metadados_extracao.lacunas, "");
  linhas.push("Isto não é prescrição. O médico assina.");
  return linhas.join("\n");
}
