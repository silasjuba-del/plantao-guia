export type Receita = {
  id: string;
  porta: string;
  imprimivel: boolean;
  cenario: string;
  linhas: string[];
  duracao: string;
  quantidade: string;
  ajustes: string;
  alternativa: string;
  farmacos: string[];
  confianca: string;
};

export type Ficha = {
  id: string;
  novo?: boolean;
  especialidade: string;
  nome: string;
  cid: string;
  sinonimos: string[];
  sintomas: string[];
  diagnostico: string;
  foco: string;
  alarmes: string[];
  nao_fazer: string[];
  fontes: string[];
  confianca: string;
  revisado?: string;
  definicao?: string;
  epidemiologia?: string;
  fisiopatologia?: string;
  receitas: Receita[];
};
