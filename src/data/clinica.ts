export const FONTE_CLINICA =
  "Apontamento de estudo de Gonçalo Oliveira Ramos sobre Harrison's Principles of Internal Medicine, 16ª edição (exame de especialidade, 2005). Complemento ao livro, não substituto. Não é o Guia de Prescrições da Emergência: as fichas do Plantão não usam estes números.";

export const AREAS = [
  { id: "gastro", nome: "Gastro" },
  { id: "nefro", nome: "Nefro" },
  { id: "cardio", nome: "Cardio" },
  { id: "pneumo", nome: "Pneumo" },
  { id: "hemato", nome: "Hemato" },
] as const;

export type AreaId = (typeof AREAS)[number]["id"];

export type Bloco = { titulo: string; itens: string[] };

export type Topico = {
  id: string;
  area: AreaId;
  nome: string;
  paginas: string;
  resumo: string;
  blocos: Bloco[];
  aviso?: string;
};

export const topicos: Topico[] = [
  {
    id: "gastro-nausea",
    area: "gastro",
    nome: "Náusea e vômito",
    paginas: "p. 6",
    resumo: "O resumo lista classes e indicações. Não traz dose, via nem intervalo.",
    blocos: [
      {
        titulo: "Antiêmicos",
        itens: [
          "Dimenidrinato: enjoo de movimento e ouvido interno.",
          "Escopolamina: enjoo de movimento e ouvido interno.",
          "Proclorperazina: êmese por fármaco, toxina ou causa metabólica.",
          "Ondansetrona: pós-operatório, quimioterapia e radioterapia.",
          "Amitriptilina: náusea funcional (diabetes ou sem explicação).",
        ],
      },
      {
        titulo: "Procinéticos e outros",
        itens: [
          "Cisaprida: gastroparesia, dispepsia funcional, refluxo, pseudo-obstrução.",
          "Metoclopramida: gastroparesia e dispepsia funcional.",
          "Eritromicina: gastroparesia; pseudo-obstrução marcada com dúvida no texto.",
          "Domperidona: gastroparesia e dispepsia funcional.",
          "Octreotida: pseudo-obstrução intestinal.",
          "Lorazepam: náusea antecipatória e êmese da quimioterapia.",
          "Corticoide ou canabinoide: êmese da quimioterapia.",
        ],
      },
    ],
    aviso: "Sem miligrama nesta página. Não complete com o guia de emergência.",
  },
  {
    id: "gastro-diarreia",
    area: "gastro",
    nome: "Diarreia",
    paginas: "p. 6",
    resumo: "Peso fecal acima de 200 g/dia. O capítulo classifica o mecanismo. Não traz esquema antimicrobiano.",
    blocos: [
      {
        titulo: "Tempo",
        itens: [
          "Aguda: menos de 2 semanas; mais de 90% infecciosa.",
          "Persistente: 2 a 4 semanas.",
          "Crônica: mais de 4 semanas; prevalência 2–7%.",
        ],
      },
      {
        titulo: "Aguda, pelo mecanismo",
        itens: [
          "Toxina: aquosa, abundante, vômitos. Pré-formada: C. perfringens, S. aureus. Enterotoxina: V. cholerae, E. coli enterotoxinogênica.",
          "Enteroaderente: aquosa e abundante (E. coli enteroaderente e enteropatogênica, Giardia, parasitas).",
          "Citotoxina: dor e febre (C. difficile, E. coli hemorrágica).",
          "Invasiva: dor e febre (rotavírus, Salmonella, Campylobacter, Yersinia, Shigella, E. coli enteroinvasiva).",
        ],
      },
      {
        titulo: "Crônica",
        itens: [
          "Secretória: aquosa, grande volume, sem dor, persiste no jejum. Gap osmótico fecal normal, abaixo de 25 mosm/L.",
          "Osmótica: para com o jejum. Gap acima de 50–100 mosm/L.",
          "Esteatorreia: gordura fecal acima de 7 g/dia (mais de 6% da gordura ingerida). Sudão III detecta, não quantifica.",
          "Inflamatória: febre, dor, sangue, leucócitos fecais.",
          "Gap: 2 × (Na fecal + K fecal), comparado com osmolalidade assumida de 300 mosmol/kg.",
        ],
      },
    ],
  },
  {
    id: "gastro-hemorragia",
    area: "gastro",
    nome: "Hemorragia digestiva",
    paginas: "p. 7",
    resumo: "Separa alta e baixa pela causa mais comum no apontamento. Sem dose de IBP nem de vasoconstritor nesta página.",
    blocos: [
      {
        titulo: "Alta",
        itens: [
          "Mortalidade 5–10%, na maior parte pela doença de base. Idade, comorbidade e instabilidade hemodinâmica predizem.",
          "Úlcera péptica cerca de 50%. Varizes 5–30%. Mallory-Weiss 5–15%. Esofagite ou gastropatia erosiva raramente causam hemorragia alta major.",
        ],
      },
      {
        titulo: "Baixa",
        itens: [
          "Delgado: divertículo de Meckel na criança; tumor antes dos 40–50 anos; ectasia vascular depois dos 50–60.",
          "Cólon: hemorróidas são a primeira causa. Também fissura, divertículo, ectasia, neoplasia e colite.",
          "Em criança e jovem, pensar em doença inflamatória intestinal e pólipo juvenil.",
        ],
      },
    ],
  },
  {
    id: "gastro-ascite",
    area: "gastro",
    nome: "Ascite, PBE e hepatorrenal",
    paginas: "p. 7 e 38–39",
    resumo: "Primeiro o gradiente. Depois o que o resumo aceita como conduta, sem miligrama de diurético.",
    blocos: [
      {
        titulo: "Transudado ou exsudado",
        itens: [
          "Transudado: proteína abaixo de 25 g/L, densidade abaixo de 1,016, SAAG acima de 1,1. Cirrose, insuficiência cardíaca (às vezes exsudado), nefrose, Meigs.",
          "Exsudado: piogênico, neoplasia, tuberculose, pancreático, quiloso, mucinoso.",
          "SAAG é o que melhor acompanha a pressão portal.",
          "Clinicamente evidente acima de 500 mL.",
        ],
      },
      {
        titulo: "Conduta da ascite no resumo",
        itens: [
          "Tirar o precipitante. Restrição de sal: 2 g de NaCl (800 mg de sódio). Restrição hídrica de 1 L/dia.",
          "Anticaliurético pela ativação do sistema renina-angiotensina; furosemida se a diurese não sobe. O resumo não dá a dose.",
          "Moderada, ambulatório: perder 1,0 kg/dia se há edema, ou 0,5 kg/dia se só ascite.",
          "Marcada: internar, paracentese evacuadora e albumina.",
          "Refratária: shunt portocava laterolateral ou TIPS. O resumo diz que não aumenta a sobrevida.",
        ],
      },
      {
        titulo: "PBE e hepatorrenal",
        itens: [
          "PBE: peritonite sem precipitante aparente. Febre em 80%. Maioria tem dor e irritação peritoneal.",
          "Mais de 300 PMN/µL e proteína abaixo de 1 g/dL. Um só germe; polimicrobiano sugere peritonite secundária. Excluir foco com TC.",
          "Antibiótico de largo espectro, exemplo cefalosporina de 3ª geração, até a cultura. Cobertura empírica de anaeróbio é desnecessária.",
          "O resumo escreve a duração como «5 a 15 de AB», sem unidade nessa linha.",
          "Recorrência acima de 70% em um ano. Profilaxia com ciprofloxacino ou cotrimoxazol reduz para menos de 20%. Sem dose.",
          "Hepatorrenal: IRA pré-renal progressiva, mortalidade acima de 90%. Sódio urinário abaixo de 5 mmol/L, oligúria, hipotensão. Não responde a volume. Albumina dessalgada, vasoconstritor, transplante.",
        ],
      },
    ],
    aviso: "Não há espironolactona em miligrama neste trecho. Não importe a dose do guia de emergência.",
  },
  {
    id: "gastro-varizes",
    area: "gastro",
    nome: "Varizes e encefalopatia",
    paginas: "p. 37–39",
    resumo: "Hipertensão portal acima de 10 mmHg (normal 5–10). Ruptura quando a pressão passa de 12 mmHg e a variz é grande.",
    blocos: [
      {
        titulo: "Hemorragia varicosa",
        itens: [
          "Muitas vezes sem dor e sem precipitante claro. Fazer endoscopia.",
          "Aguda, em terapia intensiva: fluido, transfusão, plasma fresco se coagulopatia.",
          "Vasopressina: o resumo cita 80% de eficácia, recorrência em mais da metade ao parar, risco de isquemia; nitroglicerina aumenta o efeito e reduz complicação. Octreotida tão eficaz, com menos complicação. Sem dose.",
          "Balão: entubar antes; insuflar o balão gástrico e depois o esofágico. Complicação em 15%.",
          "Ligadura é primeira linha, 90% eficaz. TIPS se falha clínica ou endoscópica, ou ponte até o transplante.",
          "Variz gástrica fúndica: vasoconstritor e cirurgia ou TIPS. Se isolada, pensar em trombose da veia esplênica e esplenectomia.",
        ],
      },
      {
        titulo: "Prevenção",
        itens: [
          "Rastreio endoscópico de 2 em 2 anos se há hipertensão portal.",
          "Betabloqueador não seletivo: baixar a frequência de repouso em 25%, ou o gradiente portal para menos de 12 mmHg, ou 20% do valor inicial. Reduz o risco da primeira hemorragia em 40–50%.",
          "Secundária: ligadura mais betabloqueador reduz a recorrência em mais da metade. Cirurgia reduz recorrência, não a mortalidade.",
        ],
      },
      {
        titulo: "Encefalopatia",
        itens: [
          "Precipitante mais comum: hemorragia digestiva. Também proteína, alcalose hipocalêmica, depressor do sistema nervoso, obstipação, cirurgia, hepatite, obstrução biliar.",
          "Consciência, comportamento, asterixis, hálito hepático. EEG com ondas trifásicas.",
          "I: euforia ou depressão, confusão leve, fala lenta. Asterixis pode faltar.",
          "II: letargia e confusão moderada, asterixis presente.",
          "III: confusão marcada, fala incoerente, sonolento mas desperta, asterixis presente.",
          "IV: coma. Asterixis ausente. Atividade delta.",
          "Aguda: tirar precipitante, restringir proteína, lactulose, antibiótico (neomicina ou metronidazol). Crônica: lactulose, restrição proteica, neomicina. Sem dose.",
        ],
      },
    ],
  },
  {
    id: "gastro-disfagia",
    area: "gastro",
    nome: "Disfagia e acalásia",
    paginas: "p. 8",
    resumo: "Sólido que para sugere mecânica. Líquido e sólido juntos, desde o início, sugerem motor.",
    blocos: [
      {
        titulo: "Como separar",
        itens: [
          "Mecânica: sólidos se o lúmen chega a 2,5 cm ou menos (normal 4 cm); constante se 1,3 cm ou menos. Endoscopia é o exame de escolha.",
          "Motora: músculo estriado ou liso. Estudo baritado.",
          "Estriado: paralisia orofaríngea, barra cricofaríngea, globus.",
        ],
      },
      {
        titulo: "Acalásia",
        itens: [
          "Perda de neurônio intramural. Esfíncter inferior hipertônico, relaxa mal, contração paradoxal com colecistocinina. Contrações não peristálticas.",
          "Idiopática ou secundária: carcinoma gástrico, linfoma, Chagas, viral, gastroenterite eosinofílica, doença neurodegenerativa.",
          "Disfagia progressiva para líquido e sólido, regurgitação noturna de alimento não digerido, piora com estresse. Não há refluxo.",
          "Nitrato sublingual antes da refeição, nifedipina, toxina botulínica no esfíncter, dilatação com balão, miotomia de Heller. Sem dose.",
        ],
      },
      {
        titulo: "Espasmo e esclerodermia",
        itens: [
          "Espasmo difuso: dor torácica em repouso e disfagia. Diagnóstico é manométrico. Nitrato e nifedipina.",
          "Esclerodermia: atrofia do músculo liso, peristalse cai nos dois terços distais, esfíncter incompetente. Disfagia para sólidos e refluxo.",
        ],
      },
    ],
  },
  {
    id: "gastro-rge",
    area: "gastro",
    nome: "Refluxo e esofagite",
    paginas: "p. 9",
    resumo: "Pirose é comum. Endoscopia não é para todo mundo. Esofagite infecciosa tem agente e fármaco, sem dose.",
    blocos: [
      {
        titulo: "Refluxo",
        itens: [
          "40% têm pirose uma vez por mês, 15% uma vez por semana, 7% todo dia.",
          "Estenose em 10% se não tratados.",
          "Endoscopia se refluxo há 5–10 anos ou mais, idade acima de 45–50, ou uso de anti-inflamatório.",
          "pHmetria se refratário ou atípico. Manometria se atípico ou antes de operar.",
          "Típico e sem fator de risco: empírico. Medida antirrefluxo, antagonista H2 ou inibidor da bomba (mais eficaz).",
          "Dilatar estenose. Fundoplicatura se hérnia e necessidade de tratamento crônico.",
          "Barrett em 4–10% do refluxo importante. Segmento longo acima de 2–3 cm: endoscopia anual e, depois de 2 anos, a cada 2–3 anos. Esofagectomia se displasia de alto grau.",
        ],
      },
      {
        titulo: "Esofagite",
        itens: [
          "Viral: odinofagia, disfagia, dor torácica. HSV e VZV: vesícula; aciclovir ou foscarnete. CMV só no imunocomprometido, úlcera serpiginosa; ganciclovir ou foscarnete. HIV na soroconversão, autolimitado.",
          "Candida no imunocomprometido: placa esbranquiçada. Fluconazol; anfotericina B se precisa de via venosa ou é refratária. Sem dose.",
          "Também cáustico, fármaco (antibiótico, anti-inflamatório, bisfosfonato), radiação, pênfigo, Stevens-Johnson, Behçet, Crohn.",
        ],
      },
    ],
  },
  {
    id: "gastro-ulcera",
    area: "gastro",
    nome: "Úlcera péptica e H. pylori",
    paginas: "p. 10–12",
    resumo: "Dor que alivia com comida puxa para duodenal. Dor depois de comer, náusea e emagrecimento puxam para gástrica. Erradicação é esquema de 14 dias, sem miligrama no resumo.",
    blocos: [
      {
        titulo: "Clínica",
        itens: [
          "Ruptura da mucosa acima de 5 mm. Prevalência 12% em homens e 10% em mulheres.",
          "Duodenal: bulbo, cerca de 90% a menos de 3 cm do piloro. Raramente maligna. Ácido sobe, bicarbonato cai. 70% com H. pylori. Dor 1,5 a 3 h depois de comer, alivia com comida ou antiácido, pode acordar à noite.",
          "Gástrica: mais tarde, sexta década, menos comum. Pode ser maligna. H. pylori em 30–60%. Anti-inflamatório sem gastrite. Dor pós-prandial.",
          "Hemorragia 15%, perfuração 6–7%, obstrução 1–2%.",
        ],
      },
      {
        titulo: "Como confirmar",
        itens: [
          "Contraste simples acerta cerca de 80%; duplo contraste, 90%. Úlcera gástrica «benigna» no raio X ainda pode ser maligna em 8%: biopsiar.",
          "Endoscopia é o mais sensível. Teste respiratório da ureia é o melhor para confirmar erradicação (90/90). Sorologia não serve para controle precoce.",
        ],
      },
      {
        titulo: "Erradicação, como o resumo escreve",
        itens: [
          "Tratar se úlcera ou linfoma MALT. Em dispepsia funcional e refluxo, o resumo marca como controverso.",
          "Combinado por 14 dias. Efeito adverso em 20–30%.",
          "Tripla: BMT, RTC/M ou OCA/M. Quádrupla OBTM/C se a tripla falha.",
          "Letras do rodapé: M metronidazol, T tetraciclina, C claritromicina, A amoxicilina, B bismuto, R ranitidina-bismuto, O omeprazol. Sem dose.",
          "Recorrência cai de 59% para 4% na gástrica e de 67% para 6% na duodenal.",
          "Só o inibidor da bomba cura úlcera de anti-inflamatório mesmo se o anti-inflamatório continua. Prevenção: inibidor da bomba e misoprostol.",
          "Gástrica refratária: ainda lá após 12 semanas. Duodenal: após 8. Aí excluir H. pylori resistente, anti-inflamatório, tabaco e Zollinger-Ellison.",
        ],
      },
    ],
    aviso: "Não complete claritromicina nem amoxicilina com miligrama de outra fonte.",
  },
  {
    id: "gastro-zes",
    area: "gastro",
    nome: "Zollinger-Ellison",
    paginas: "p. 13",
    resumo: "Úlcera que não cede, que volta, ou que aparece sem H. pylori e sem anti-inflamatório.",
    blocos: [
      {
        titulo: "Quando suspeitar",
        itens: [
          "0,1 a 1% das úlceras. Maioria entre 30 e 50 anos. 25% com NEM 1.",
          "Úlcera em 90%. Esofagite em dois terços. Diarreia em até 50%.",
          "60% malignos.",
        ],
      },
      {
        titulo: "Números do resumo",
        itens: [
          "Gastrina de jejum quase sempre acima de 150–200 pg/mL. Hipocloridria é a causa mais comum de gastrina alta, não o gastrinoma.",
          "BAO/MAO acima de 0,6 é muito sugestivo. pH basal de 3 ou mais praticamente exclui.",
          "Subida de 200 pg aos 15 min da secretina: mais de 90% de sensibilidade e especificidade.",
          "Localizar: ecoendoscopia. Metástase: octreoscan.",
          "Inibidor da bomba reduz a necessidade de operar. Sem dose.",
        ],
      },
    ],
  },
  {
    id: "gastro-dii",
    area: "gastro",
    nome: "Doença inflamatória intestinal",
    paginas: "p. 18–21",
    resumo: "Contínua e mucosa puxa para retocolite. Segmentar, transmural e com fístula puxa para Crohn. Fármacos sem dose.",
    blocos: [
      {
        titulo: "Retocolite",
        itens: [
          "Tabaco reduz o risco em cerca de 60%.",
          "40–50% reto e sigmoide, 30–40% passa da sigmoide, 20% pancolite.",
          "Diarreia: menos de 4 vezes leve, 4 a 6 moderada, mais de 6 grave. Sangue, tenesmo, muco.",
          "pANCA em 60–70%.",
          "Megacólon tóxico em 5%: transverso acima de 5–6 cm, perda de haustra, eletrólito ou narcótico.",
          "Hemorragia grave 1%. Obstrução 10%: endoscopia para não perder carcinoma.",
        ],
      },
      {
        titulo: "Crohn",
        itens: [
          "Tabaco dobra o risco.",
          "30–40% só delgado, 40–55% delgado e cólon, 15–25% só cólon. Reto em geral poupado. Metade tem fístula, fissura, abscesso ou estenose anal.",
          "Dois padrões: fibroestenótico ou fistulizante.",
          "ASCA em 60–70%. Perfuração livre é rara (1–2%); oclusão em 40%.",
        ],
      },
      {
        titulo: "O que o resumo usa",
        itens: [
          "5-ASA na doença leve ou moderada. Sulfassalazina só no cólon e baixa o folato: repor. Pentasa desde o estômago; Asacol do íleo distal; tópico na doença distal.",
          "Corticoide na moderada ou grave: 60–70% de remissão. Budesonida entérica na ileocolite. Sem manutenção.",
          "Metronidazol e ciprofloxacino: primeira linha na bolsite e no Crohn perianal fistulizante. Sem dose.",
          "Azatioprina e 6-mercaptopurina se depende de corticoide. Metotrexato induz e mantém. Ciclosporina é tóxica: profilaxia de Pneumocystis.",
          "Infliximabe no Crohn perianal ou refratário. Eficácia na retocolite marcada com dúvida.",
          "Colonoscopia a cada 1–3 anos se pancolite de 8 anos ou colite esquerda de mais de 15 anos.",
        ],
      },
    ],
  },
  {
    id: "gastro-sci",
    area: "gastro",
    nome: "Cólon irritável",
    paginas: "p. 21–22",
    resumo: "Dor que alivia ao evacuar, sem lesão estrutural. Diagnóstico de exclusão.",
    blocos: [
      {
        titulo: "Clínica",
        itens: [
          "Maioria começa antes dos 45 anos. Mulheres 2–3 para 1, e mais grave nelas.",
          "Roma II, como o rodapé escreve: 12 semanas ou mais por ano de dor abdominal, mais dois entre alívio com a evacuação, início com mudança da frequência, início com mudança da consistência.",
          "Dor noturna pode ocorrer. Diarreia noturna, não. Muco pode aparecer. 25–50% têm dispepsia funcional.",
        ],
      },
      {
        titulo: "Conduta, sem dose",
        itens: [
          "Explicar e tranquilizar. Evitar o que precipita. Fibra, sobretudo na obstipação. Psílio ajuda mais na dor, na frequência e na distensão.",
          "Anticolinérgico como preventivo. Diciclomina é a melhor tolerada.",
          "Opiáceo antidiarreico só por tempo curto, melhor como preventivo.",
          "Tricíclico (imipramina) se predomina diarreia, em dose baixa. ISRS (paroxetina) se predomina obstipação.",
          "Antagonista da serotonina na forma diarreica: o resumo cita risco de colite isquêmica.",
        ],
      },
    ],
  },
  {
    id: "gastro-diverticulo",
    area: "gastro",
    nome: "Divertículo e diverticulite",
    paginas: "p. 22–23",
    resumo: "Comum depois dos 60. Sangramento e inflamação são capítulos diferentes.",
    blocos: [
      {
        titulo: "Hemorragia",
        itens: [
          "Metade acima de 60 anos tem divertículo. 20% têm sintoma.",
          "Hemorragia em 20%. Primeira causa de hematoquezia acima dos 60. Maioria no cólon direito e autolimitada. Um quarto volta a sangrar.",
          "Colonoscopia. Angiografia se grave. Vasopressina: o resumo cita risco de isquemia e de recorrência. Sem dose.",
        ],
      },
      {
        titulo: "Diverticulite",
        itens: [
          "TC é o melhor exame: divertículo, parede acima de 4 mm, inflamação pericólica. Contraste baritado e colonoscopia são contraindicados na fase aguda.",
          "Hinchey I: abscesso paracólico contido. II: abscesso à distância. III: peritonite sem comunicação livre com a luz. IV: peritonite fecal.",
          "Médica: fibra se assintomático. Se inflamado, antibiótico 7–10 dias e repouso intestinal. Três quartos evitam cirurgia. Sem nome de antibiótico.",
          "Operar se dois episódios ou mais, se não cede, ou se complica. Abaixo de 40 anos o curso é mais agressivo: o resumo indica cirurgia no primeiro episódio.",
          "Abscesso de 5 cm ou mais: drenar e ressecar depois de 6 semanas. Abaixo de 5 cm: tratamento médico.",
        ],
      },
    ],
  },
  {
    id: "gastro-isquemia",
    area: "gastro",
    nome: "Isquemia mesentérica",
    paginas: "p. 23",
    resumo: "Dor forte com barriga ainda mole é o alerta. O diagnóstico não pode atrasar a laparotomia.",
    blocos: [
      {
        titulo: "Aguda arterial",
        itens: [
          "A mais comum. Êmbolo: fibrilação, infarto recente, valva, cateterismo.",
          "Dor forte, náusea, vômito, diarreia que pode ter sangue. Distensão, ruído hidroaéreo cai, depois peritonite.",
          "Laparotomia precoce é o padrão para diagnóstico e tratamento. Embolectomia ou angioplastia.",
        ],
      },
      {
        titulo: "Outras",
        itens: [
          "Vasoespasmo: quadro parecido. Fluido, antibiótico de largo espectro, transfusão. Colonoscopia vê a mucosa. Laparotomia se necrose.",
          "Trombose venosa: hipercoagulabilidade, início insidioso ou súbito. TC. Fluido, antibiótico venoso e anticoagulação. Sem dose.",
          "Angina mesentérica: aterosclerose, dor depois de comer, diarreia crônica, sopro, e sempre perda de peso. Angiografia é o padrão.",
        ],
      },
    ],
  },
  {
    id: "gastro-biliar",
    area: "gastro",
    nome: "Litíase, colecistite e colangite",
    paginas: "p. 42–44",
    resumo: "Cólica de 30 minutos a 5 horas. Febre e calafrio mudam o capítulo para complicação.",
    blocos: [
      {
        titulo: "Cálculo",
        itens: [
          "Acima de 40 anos: 20% das mulheres e 8% dos homens. 80% de colesterol, 20% pigmentar.",
          "Assintomático vira sintomático em 1–2% ao ano, 10% em 5 anos, 18% em 15. Depois fica raro.",
          "Ultrassom vê mais de 95%, até 2 mm. Bilirrubina e fosfatase altas sugerem cálculo no colédoco.",
          "Operar se sintoma frequente ou grave, complicação, vesícula em porcelana, colecistite prévia, ou cálculo acima de 3 cm.",
          "Dissolução com ácido ursodesoxicólico só se recusa ou não pode operar, vesícula funciona e o cálculo é radiotransparente e menor que 1 cm. Metade dissolve em 6–24 meses.",
        ],
      },
      {
        titulo: "Colecistite",
        itens: [
          "Cólica que piora, náusea, vômito, febre, peritonismo. Icterícia tardia por edema da via.",
          "Leucocitose. Bilirrubina sobe em menos da metade. Transaminase em um quarto. Ultrassom vê cálculo em 90–95%. HIDA não mostra a vesícula.",
          "Tratamento médico resolve três quartos, mas 60% recorrem: cirurgia precoce.",
          "Antes de operar: dieta zero, sonda se preciso, analgesia com meperidina ou anti-inflamatório, antibiótico venoso. Sem dose nem nome do antibiótico.",
          "Alitiásica: 5–10%, doente grave, mais complicação.",
          "Empiema: cirurgia emergente e antibiótico. Perfuração livre: mortalidade 30%. Íleo biliar: cálculo acima de 2,5 cm, em geral na válvula ileocecal. Raio X: obstrução de delgado, ar na via biliar e cálculo fora do lugar.",
        ],
      },
      {
        titulo: "Colédoco",
        itens: [
          "Cálculo passa para a via em 10–15% das litíases.",
          "Colangite não supurativa responde a antibiótico. Supurativa, com pus sob pressão: descompressão endoscópica ou cirúrgica emergente.",
          "Bile com cultura positiva em 75%. Pancreatite em 15% das colecistites agudas e em mais de 30% das coledocolitíases.",
        ],
      },
    ],
  },
  {
    id: "gastro-pancreatite",
    area: "gastro",
    nome: "Pancreatite aguda",
    paginas: "p. 46–47",
    resumo: "Dor, náusea e vômito. Amilase acima de 3 vezes sugere, lipase confirma a origem. Gravidade não segue o valor da amilase.",
    blocos: [
      {
        titulo: "Tipo e causa",
        itens: [
          "Edematosa: autolimitada, morbidade abaixo de 10%. Necrotizante: 20–30%, morbidade acima de 20%.",
          "Cálculo 30–60%, sobretudo menor que 5 mm. Álcool 15–30%. Hipertrigliceridemia 1,3–3,8%. Pós-CPRE 5–20%. Fármaco 2–5%. Desconhecida em 30%, dois terços por microlitíase.",
        ],
      },
      {
        titulo: "Ranson, como o rodapé escreve",
        itens: [
          "Na entrada: idade acima de 55, leucócitos acima de 16.000, glicose acima de 200, LDH acima de 350, AST acima de 250.",
          "Às 48 h: hematócrito cai 10%, cálcio abaixo de 8, ureia sobe mais de 10, PO2 abaixo de 60, déficit de base acima de 4, retenção de fluido acima de 6.",
          "Também pesa: PO2 abaixo de 60, pressão sistólica abaixo de 90 ou frequência acima de 130, oligúria abaixo de 50 mL/h, necrose, IMC de 30 ou mais, idade acima de 70, hematócrito acima de 44%, PCR acima de 15 mg/dL, Ranson acima de 3, APACHE II acima de 8.",
        ],
      },
      {
        titulo: "Conduta",
        itens: [
          "85–90% cedem em 3 a 7 dias de suporte: analgesia, fluido venoso, dieta zero, sonda se íleo.",
          "Antibiótico e antifúngico se necrotizante. Sem nome nem dose.",
          "CPRE com extração só é urgente se litiásica e grave.",
          "Necrose infectada: 1–2 semanas, punção guiada, desbridamento.",
          "Pseudocisto em 15%. Drenar se maior que 5 cm e persistir mais de 6 semanas. Mesmo esses podem resolver sozinhos. Cura espontânea em 25–40%.",
        ],
      },
    ],
  },
  {
    id: "gastro-celiaca",
    area: "gastro",
    nome: "Doença celíaca",
    paginas: "p. 16–17",
    resumo: "Diarreia, esteatorreia e falta de nutriente. A biópsia sozinha não fecha: tem de melhorar sem glúten.",
    blocos: [
      {
        titulo: "Reconhecer",
        itens: [
          "Gliadina no trigo, cevada, centeio e aveia.",
          "IgA antiendomísio é a mais sensível e específica. Também antigliadina e antitransglutaminase. 95% são HLA-DQ2, pouco específico. 10% dos parentes de primeiro grau.",
          "Infância, com remissão frequente na segunda década, ou adulto em qualquer idade.",
          "Biópsia: vilo curto ou ausente, cripta hipertrofiada, infiltrado linfoplasmocitário. Não é diagnóstica sozinha.",
        ],
      },
      {
        titulo: "Conduta e o que não esquecer",
        itens: [
          "Tirar o glúten. Se grave, também lactose e gordura até melhorar. Corticoide se refratária. Sem dose.",
          "Dermatite herpetiforme: a maioria tem histologia intestinal e pouco sintoma intestinal. Dapsona funciona.",
          "Associada a diabetes tipo 1 e déficit de IgA.",
          "Linfoma e câncer se refratária à dieta.",
        ],
      },
    ],
  },
  {
    id: "nefro-defs",
    area: "nefro",
    nome: "Oligúria, proteinúria, nefrótico",
    paginas: "p. 59",
    resumo: "Cortes que o resumo usa para nomear o achado. O de oligúria aparece duas vezes, diferente.",
    blocos: [
      {
        titulo: "Volume e proteína",
        itens: [
          "Poliúria: acima de 3 L/dia. Aquosa se menos de 250 mosm/L (polidipsia primária, diabetes insípido). Osmótica se acima de 300 (soluto, saída de necrose tubular, Bartter).",
          "Proteinúria: acima de 500 mg/dia. Microalbuminúria: 30–300 mg/dia de albumina.",
          "Tubular: em geral abaixo de 1–2 g/dia, proteína pequena.",
          "Nefrótico: proteinúria acima de 3,5 g/dia, albumina baixa, edema, hiperlipidemia, hipercoagulabilidade.",
        ],
      },
      {
        titulo: "Hematúria",
        itens: [
          "2 a 5 hemácias por campo de grande aumento, ou mais de 2 milhões por dia.",
          "Coágulo abundante sugere pós-renal. Microscópica, dismorfismo, cilindro ou proteína sugerem glomérulo.",
        ],
      },
    ],
    aviso: "Oligúria: menos de 500 mL/dia nas definições, e menos de 400 mL/dia no capítulo de IRA. O resumo não escolhe um. Não corrija em silêncio.",
  },
  {
    id: "nefro-ira",
    area: "nefro",
    nome: "Insuficiência renal aguda",
    paginas: "p. 64–65",
    resumo: "Pré-renal é a maioria e ainda é reversível. Necrose tubular já perdeu a concentração da urina.",
    blocos: [
      {
        titulo: "Onde está a lesão",
        itens: [
          "Queda rápida da filtração, em horas ou dias. Oligúria em 50%. Muitas vezes sem sintoma.",
          "Pré-renal: cerca de 55% (faixa 40–80%). Urina acima de 500 mosm, creatinina urina/plasma acima de 40, sódio urinário abaixo de 20 mmol/L, FENa abaixo de 1%. Sedimento limpo ou cilindro hialino.",
          "A compensação falha quando a pressão arterial média cai abaixo de 80 mmHg. Idoso, anti-inflamatório e IECA aguentam menos.",
          "Intrínseca: cerca de 40%. Mais de 90% disso é isquemia ou tóxico, com necrose tubular. Urina abaixo de 350 mosm e FENa acima de 1%. Cilindro pigmentado.",
          "Pós-renal: menos de 5%. Obstrução bilateral, ou unilateral se rim único. Anúria sugere, mas pode ser intermitente ou poliúria se parcial. Ultrassom pode ser normal no começo.",
        ],
      },
      {
        titulo: "O que o resumo faz",
        itens: [
          "Pré-renal: repor fluido, exceto na síndrome hepatorrenal, e tirar a causa.",
          "Necrose tubular: o resumo diz que não há tratamento específico com eficácia demonstrada.",
          "Nefrite alérgica: antibiótico ou anti-inflamatório, febre, artralgia, exantema, eosinofilia. Pode responder a corticoide.",
          "Suporte: restringir sal e água e diurético se hipervolemia. Alcalino se acidose grave. Sem dose.",
          "Diálise se síndrome urêmica, hipervolemia, hipercalemia ou acidose refratárias. Em geral também se ureia acima de 100 mg/dL. Diária foi superior à intermitente neste texto.",
        ],
      },
      {
        titulo: "Curso",
        itens: [
          "Mortalidade cerca de 50%, sobretudo pela doença de origem.",
          "Pior se oligúria ou creatinina acima de 3 mg/dL na chegada.",
          "Quem sobrevive: 90% recuperam, 5% não, 5% perdem filtração depois de uma melhora inicial. Metade fica com alteração subclínica.",
          "Infecção em 50–90% e responde por 75% da mortalidade. Antibiótico profilático é ineficaz.",
        ],
      },
    ],
  },
  {
    id: "nefro-drc",
    area: "nefro",
    nome: "Doença renal crônica",
    paginas: "p. 65–66",
    resumo: "Mais de 3 meses. O estádio é a filtração. Albumina na urina sugere doença mesmo com filtração normal.",
    blocos: [
      {
        titulo: "Estádios",
        itens: [
          "Risco aumentado e estádio 1: filtração 90 ou mais. No estádio 1 já há lesão.",
          "2: 60–89. 3: 30–59, com anemia, anorexia e fosfato alterado. 4: 15–29, com cálcio, água, sódio, potássio e ácido-base. 5: abaixo de 15, diálise independente do número.",
          "Mais de 17 mg de albumina por g de creatinina (25 nas mulheres) sugere doença crônica qualquer que seja a filtração.",
          "Diabetes e hipertensão são as causas principais. A morte principal é cardiovascular.",
        ],
      },
      {
        titulo: "O que descompensa",
        itens: [
          "Potássio sobe com obstipação, ingesta, hemólise, transfusão, acidose, anti-inflamatório, IECA, betabloqueador e anticaliurético.",
          "Osso de alto turnover: fosfato retido, PTH sobe, osteíte fibrosa. Baixo turnover: osteomalácia ou doença adinâmica, esta comum se PTH foi suprimido demais.",
          "Acidose: bicarbonato ou citrato corrigem. Citrato aumenta a absorção de alumínio.",
        ],
      },
    ],
    aviso: "Meta de pressão e dose de quelante não estão neste trecho.",
  },
  {
    id: "cardio-dor",
    area: "cardio",
    nome: "Dor torácica aguda",
    paginas: "p. 93",
    resumo: "Eletrocardiograma em todo mundo, salvo causa não cardíaca óbvia.",
    blocos: [
      {
        titulo: "O que o resumo pede",
        itens: [
          "Raio X de tórax se a hipótese é insuficiência cardíaca, valva, pericárdio ou aorta.",
          "Prova de esforço cedo se dois marcadores normais com 4 h de intervalo, sem dor isquêmica, e se o traçado da entrada e o de antes da prova não mostram isquemia aguda nem bloqueio de ramo esquerdo.",
        ],
      },
    ],
  },
  {
    id: "cardio-sincope",
    area: "cardio",
    nome: "Síncope",
    paginas: "p. 93",
    resumo: "Perda breve da consciência por queda da perfusão cerebral. O mecanismo muda a conduta, e o resumo não traz dose.",
    blocos: [
      {
        titulo: "Reflexa e postural",
        itens: [
          "Neurocardiogênica: metade das síncopes. Calor, multidão, fadiga, dor, fome, ortostatismo longo, estresse. Pródromo comum. Rara deitada. Sem perda de esfíncter. Deitar melhora.",
          "Postural: até 30% das síncopes do idoso, muitas vezes por fármaco.",
          "Seio carotídeo: homem acima de 50 anos. Pausa sinusal, bloqueio ou vasodilatação.",
          "Situacional: tosse, deglutição, micção, defecação.",
        ],
      },
      {
        titulo: "Cardíaca",
        itens: [
          "Queda súbita do débito se a frequência cai abaixo de 30 ou passa de 180.",
          "Bradiarritmia pode ser súbita, sem pródromo, e repetir várias vezes no dia.",
          "Taquiarritmia em geral depois de palpitação.",
          "Não confundir com pânico, hiperventilação, convulsão, hipoglicemia, hemorragia aguda ou desmaio histérico.",
        ],
      },
    ],
  },
  {
    id: "cardio-ecg",
    area: "cardio",
    nome: "ECG: isquemia e potássio",
    paginas: "p. 96",
    resumo: "O traçado muda com a parede e com o potássio. Bloqueio de ramo esquerdo, marcapasso e Wolff-Parkinson-White escondem isquemia.",
    blocos: [
      {
        titulo: "Isquemia",
        itens: [
          "Transmural: supradesnível de ST e T hiperaguda. Inversão de T e onda Q vêm depois.",
          "Subendocárdica: infradesnível e T invertida.",
          "Anterior: ST sobe em V1–V6, aVL e D1. Inferior: D2, D3 e aVF. Posterior: ST desce em espelho em V1–V3. Ventrículo direito: precordiais direitas.",
          "Onda Q patológica: 0,03 s ou mais e 0,2 mV ou mais, em pelo menos duas derivações.",
        ],
      },
      {
        titulo: "Potássio e QT",
        itens: [
          "Potássio alto: T apiculada, depois PR sobe, P cai, QRS alarga, padrão sinusoidal, assistolia.",
          "Potássio baixo: onda U e QT longo.",
          "Cálcio alto encurta o QT. Cálcio baixo alonga.",
          "Classe Ia e III alongam o QT. Digoxina encurta e faz o ST em colher.",
          "Hipotermia: onda de Osborn.",
        ],
      },
    ],
  },
  {
    id: "cardio-bradi",
    area: "cardio",
    nome: "Bradiarritmia",
    paginas: "p. 96 e 98",
    resumo: "Frequência abaixo de 60. Fármaco só na fase aguda, e o resumo não dá dose.",
    blocos: [
      {
        titulo: "Conduta",
        itens: [
          "Atropina ou isoproterenol sobem a frequência se o foco é atrial ou juncional. Não funcionam se o escape é baixo.",
          "Estudo eletrofisiológico se a indicação de marcapasso está em dúvida. Não fazer no bloqueio de 2º ou 3º grau já sintomático.",
          "Fazer o estudo se: síncope com bloqueio de ramo sem bloqueio atrioventricular visível; condução 2:1; Wenckebach com bloqueio de ramo; bloqueio de 3º grau assintomático.",
          "Betabloqueador e disopiramida na síncope neurocardiogênica. Às vezes ISRS.",
        ],
      },
    ],
  },
  {
    id: "cardio-taqui",
    area: "cardio",
    nome: "Taquiarritmia e choque",
    paginas: "p. 98 e 101",
    resumo: "Três ou mais batimentos acima de 100. A energia do choque está no resumo. O fármaco, quase não.",
    blocos: [
      {
        titulo: "O que nomear",
        itens: [
          "Reentrada é o mecanismo mais comum. Extrassístole atrial ou ventricular induz e também termina.",
          "Taquicardia ventricular: três ou mais extrassístoles ventriculares com frequência acima de 100.",
          "Ritmo idioventricular acelerado: 60–120, em geral no infarto reperfundido. Tratar só se há sintoma, com atropina para subir o ritmo sinusal.",
          "Fibrilação ventricular: melhor prognóstico se nas primeiras 48 h do infarto. Sem infarto associado, recorre, e a mortalidade no primeiro ano é 20–30%. CDI supera amiodarona se a fração de ejeção está entre 20 e 35%.",
        ],
      },
      {
        titulo: "Energia, como o resumo escreve",
        itens: [
          "Pás: à direita do esterno na 2ª costela e no 5º espaço intercostal, linha axilar anterior.",
          "Sincronizar se há QRS. Sem sincronismo há risco de fibrilação.",
          "25–50 J nas supraventriculares. 100 J ou mais na fibrilação atrial. 100 J ou mais na taquicardia ventricular. 200 J ou mais na fibrilação ventricular. Choque bifásico é superior.",
          "Ablação é primeira linha em Wolff-Parkinson-White, reentrada nodal, flutter e em algumas fibrilações com resposta rápida.",
        ],
      },
    ],
    aviso: "Não usar estes joules como se fossem a dose do guia de emergência. São o número deste apontamento.",
  },
  {
    id: "cardio-ic",
    area: "cardio",
    nome: "Insuficiência cardíaca",
    paginas: "p. 101–102",
    resumo: "A página lida classifica e diz o que precipita. Não chega ao fármaco de manutenção.",
    blocos: [
      {
        titulo: "Causa",
        itens: [
          "De base: primeiro a isquemia (três quartos), depois miocardiopatia. Congênita, valva e hipertensão são menos frequentes neste texto.",
          "Precipita: infecção, arritmia, excesso de sal, fluido ou esforço, infarto, embolia pulmonar, anemia, tireotoxicose, gravidez, pressão fora de controle, miocardite, endocardite.",
        ],
      },
      {
        titulo: "Como o resumo separa",
        itens: [
          "Sistólica ou diastólica. Diastólica se a fração de ejeção passa de 50%.",
          "Débito baixo ou alto. Aguda com pressão baixa, ou crônica com congestão.",
          "Direita: edema. Esquerda: dispneia.",
          "Fisiologia citada: hipertrofia, vasoconstrição, renina, simpático, endotelina e TNF. ANP e BNP tentam compensar e não dão conta.",
        ],
      },
    ],
    aviso: "IECA, betabloqueador, espironolactona e digoxina não estão neste trecho. Não foram preenchidos.",
  },
  {
    id: "cardio-sca",
    area: "cardio",
    nome: "Angina, NSTEMI e STEMI",
    paginas: "p. 120–121",
    resumo: "Instável é repouso, início recente ou em crescendo. NSTEMI é quando o marcador sobe. STEMI é o trombo que oclui.",
    blocos: [
      {
        titulo: "Angina estável, sem miligrama",
        itens: [
          "Nitrato sublingual para alívio e prevenção, até 3 tomadas a cada 5 minutos. Nitrato longo: tolerância em 12–24 h de uso contínuo, não usar mais de 16 h por dia.",
          "Betabloqueador baixa mortalidade e reinfarto. Contraindicado em asma, DPOC, bloqueio, bradicardia, Raynaud e depressão. Tirar aos poucos.",
          "Bloqueador de cálcio é segunda linha, exceto em Prinzmetal. Não juntar verapamil com betabloqueador. Evitar di-hidropiridina de ação rápida.",
          "AAS reduz evento mesmo na coronariopatia assintomática. Clopidogrel é parecido ou melhor. A associação é superior no primeiro ano depois da síndrome.",
        ],
      },
      {
        titulo: "Instável e NSTEMI",
        itens: [
          "Repouso ou esforço mínimo por mais de 10 minutos, início há menos de 4–6 semanas, ou em crescendo. NSTEMI se o marcador sobe.",
          "Anatomia neste texto: 5% tronco, 15% três vasos, 30% dois, 40% um vaso, 10% sem estenose.",
          "TIMI: 65 anos ou mais, 3 ou mais fatores de risco, coronariografia prévia com lesão, síndrome apesar de AAS, mais de 2 episódios em 24 h, desnível de 0,5 mm ou mais, marcador alto.",
          "Repouso e monitor até 12–24 h sem alteração. Nitrato sublingual até 3 vezes a cada 5 min, depois venoso. Não dar se hipotensão ou sildenafila há menos de 24 h.",
          "Betabloqueador com frequência-alvo de 50–60. Morfina se a dor não cede.",
          "AAS. AAS com clopidogrel até 1 ano reduz evento e aumenta sangramento. Heparina de baixo peso supera a não fracionada neste texto.",
          "Cateterismo em menos de 48 h se o risco é alto. Estratégia precoce se angina refratária, troponina, teste positivo, ST que desce, angina com insuficiência ou regurgitação mitral, fração abaixo de 40%, pressão baixa, taquicardia ventricular, ou intervenção recente.",
        ],
      },
      {
        titulo: "STEMI e Prinzmetal",
        itens: [
          "Dor acima de 30 minutos. Pode faltar no diabetes e no idoso.",
          "Anterior: simpático em cerca de um quarto (frequência e pressão sobem). Inferior: parassimpático em até metade (frequência e pressão caem).",
          "CK sobe em 4–8 h e cai em 48–72 h. Troponina sobe cedo e fica 7–10 dias. Mioglobina sobe cedo e cai em 24 h, pouco específica.",
          "Prinzmetal: dor em repouso e ST que sobe e volta, muitas vezes sem dor. Nitrato e bloqueador de cálcio. Não dar AAS. Sobrevida 90–95% em 5 anos. Infarto em 20% nesse prazo.",
        ],
      },
    ],
    aviso: "Não há dose de AAS, heparina, trombolítico nem intervalo de reperfusão neste trecho.",
  },
  {
    id: "cardio-has",
    area: "cardio",
    nome: "Hipertensão arterial",
    paginas: "p. 124",
    resumo: "A tabela do apontamento mistura cortes. Está copiada como está, sem correção.",
    blocos: [
      {
        titulo: "Tabela do resumo",
        itens: [
          "Ótima: sistólica abaixo de 120 e diastólica abaixo de 80.",
          "Normal: abaixo de 130 e abaixo de 85.",
          "Normal-alta: sistólica 130–139 e diastólica abaixo de 90.",
          "Estádio 1: 140–159 ou 90–99. Estádio 2: 160–179 ou 100–109. Estádio 3: 180 ou mais, ou 110 ou mais.",
          "Sistólica isolada: 140 ou mais com diastólica abaixo de 90.",
          "Até metade da população tem 140/90. Essencial é 90–95% dos casos.",
        ],
      },
      {
        titulo: "Sal e renina",
        itens: [
          "Resposta ao sal em 60%. Renina baixa em 20% da essencial: mais sensível a sal e a diurético.",
          "Não moduladora: 25–30%. IECA corrige, neste texto.",
        ],
      },
    ],
    aviso: "A linha «normal-alta» do resumo traz diastólica abaixo de 90, não 85–89. Não foi reescrita.",
  },
  {
    id: "cardio-disseccao",
    area: "cardio",
    nome: "Dissecção de aorta",
    paginas: "p. 128",
    resumo: "Dor súbita que migra. Tipo A opera. Tipo B não complicada fica em controle de pressão e de contratilidade.",
    blocos: [
      {
        titulo: "Reconhecer",
        itens: [
          "Sexta ou sétima década. Homens 2 para 1.",
          "Associada a hipertensão em 70%. Também necrose cística da média, Marfan, Ehlers-Danlos, aortite, aorta bicúspide, coarctação, terceiro trimestre.",
          "Stanford A: aorta ascendente, com ou sem a descendente. B: só descendente.",
          "Dor súbita migratória, sudorese, síncope, dispneia. Pulso assimétrico. Regurgitação aórtica em mais da metade se proximal. Tamponamento se o tipo A volta para trás.",
          "Estável: TC ou ressonância. Instável: ecocardiograma transesofágico. Aortografia é pouco sensível.",
        ],
      },
      {
        titulo: "Alvo escrito no resumo",
        itens: [
          "Betabloqueador até frequência de 60, mais nitroprussiato, pressão sistólica abaixo de 120. Labetalol é alternativa.",
          "Verapamil ou diltiazem em segunda linha. Diazóxido e hidralazina são contraindicados.",
          "Cirurgia no tipo A e no tipo B complicado (propaga, oclui ramo, ruptura iminente, dor contínua). Mortalidade cirúrgica 15–25%.",
          "Tipo B não complicado: tratamento clínico, mortalidade 10–20%. Controle crônico com betabloqueador mais IECA ou bloqueador de cálcio. Imagem a cada 6–12 meses. Sobrevida de 60% em 10 anos.",
        ],
      },
    ],
    aviso: "Há alvo de frequência e de pressão. Não há dose em miligrama nem velocidade de infusão.",
  },
  {
    id: "pneumo-hipox",
    area: "pneumo",
    nome: "Hipoxemia",
    paginas: "p. 140",
    resumo: "O gradiente alvéolo-arterial separa quem só ventila mal de quem tem shunt ou desequilíbrio.",
    blocos: [
      {
        titulo: "Cinco mecanismos",
        itens: [
          "Gradiente normal é menor que 15 mmHg. Sobe com a idade, até cerca de 30 no idoso.",
          "Ar inspirado pobre: oxigênio alveolar e arterial caem, gradiente normal. Altitude ou fração abaixo de 21%.",
          "Hipoventilação: os dois caem, gradiente normal se for pura, e o CO2 sobe.",
          "Shunt: só o arterial cai, gradiente sobe, e o oxigênio suplementar não corrige.",
          "Desequilíbrio ventilação/perfusão: a causa mais comum. Oxigênio suplementar corrige. Há um desequilíbrio fisiológico do ápice para a base.",
          "Difusão raramente é a causa isolada. Cai na doença intersticial, no enfisema e na doença vascular. Doença de via aérea em geral não baixa a difusão.",
        ],
      },
    ],
  },
  {
    id: "pneumo-asma",
    area: "pneumo",
    nome: "Asma",
    paginas: "p. 140",
    resumo: "Inflamação persistente. Esta página não chega ao degrau de tratamento nem à crise.",
    blocos: [
      {
        titulo: "O que está escrito",
        itens: [
          "Prevalência 4–5%. Metade antes dos 10 anos e metade antes dos 40. Meninos 2 para 1 na infância; empata por volta dos 30.",
          "Alérgica, idiossincrásica ou mista. A alérgica vem com rinite, urticária ou eczema, IgE alta, teste cutâneo ou inalatório positivo, sobretudo na infância.",
          "Mastócito, eosinófilo, linfócito e epitélio.",
        ],
      },
    ],
    aviso: "Sem dose de beta-agonista, corticoide ou teofilina neste trecho. Não foi completado com outro livro.",
  },
  {
    id: "pneumo-pac",
    area: "pneumo",
    nome: "Pneumonia da comunidade",
    paginas: "p. 146",
    resumo: "Frequência respiratória acima de 30 é o maior marcador de gravidade neste texto. O esquema empírico não está nesta página.",
    blocos: [
      {
        titulo: "Quem adoece e com o quê",
        itens: [
          "Cerca de 20% dos internamentos. Sobe com álcool, asma, mais de 70 anos e imunossupressão. Tabaco aumenta pneumococo invasivo.",
          "Pneumococo é metade dos internados. Até 70% ficam sem etiologia.",
          "Ambulatório, nesta ordem: pneumococo, M. pneumoniae, C. pneumoniae, H. influenzae, influenza, Pneumocystis.",
          "Internado: pneumococo, mista, vírus, H. influenzae, C. pneumoniae, Legionella, M. pneumoniae, S. aureus, Moraxella, gram-negativo, tuberculose, Pneumocystis.",
          "UTI: pneumococo, S. aureus, vírus, mista, gram-negativo, Legionella.",
          "Álcool: pneumococo, Klebsiella, S. aureus, anaeróbio oral, Acinetobacter. Aspiração soma enterobactéria. Bronquiectasia: Pseudomonas.",
        ],
      },
      {
        titulo: "Gravidade e cultura",
        itens: [
          "Início súbito ou arrastado. Febre, tosse, dor pleurítica, calafrio, dispneia.",
          "Frequência acima de 30 é o maior indicador de gravidade.",
          "Mortalidade hospitalar cerca de 8%. Acima de 50% se Pseudomonas. Cerca de um quarto se Klebsiella, E. coli, S. aureus ou Acinetobacter.",
          "Metade morre da pneumonia e metade da comorbidade. A maioria na primeira semana. Depois de estabilizar, piora é rara.",
          "Hemocultura em todo internado e no ambulatório se temperatura acima de 38,5 ou abaixo de 36, sem abrigo, ou com alcoolismo. Duas amostras antes do antibiótico. Positiva em 6–20%.",
          "Raio X negativo: repetir em 24–48 h ou fazer TC. Cavidade em lobo superior sugere tuberculose. Pneumatocele sugere S. aureus. Nível líquido sugere abscesso.",
        ],
      },
    ],
    aviso: "Não há nome de antibiótico empírico, janela de 8 horas nem duração nesta página.",
  },
  {
    id: "pneumo-dpoc",
    area: "pneumo",
    nome: "DPOC",
    paginas: "p. 150",
    resumo: "Obstrução que não volta ao normal. O trecho lido para nos fatores de risco.",
    blocos: [
      {
        titulo: "Definição",
        itens: [
          "Inclui enfisema, bronquite crônica e doença de via aérea pequena.",
          "Tabaco baixa o VEF1, com relação dose-resposta e muita variação individual.",
          "Hiper-reatividade brônquica e déficit de alfa-1-antitripsina pesam.",
          "Infecção, trabalho, ambiente e fumo passivo estão marcados como não provados ou pouco significativos neste resumo.",
        ],
      },
    ],
    aviso: "Estádio, oxigênio domiciliar e corticoide da exacerbação não estão nesta página.",
  },
  {
    id: "pneumo-tep",
    area: "pneumo",
    nome: "Tromboembolismo pulmonar",
    paginas: "p. 155–156",
    resumo: "D-dímero negativo exclui. Instabilidade, ventrículo direito ou troponina mudam para trombólise ou embolectomia.",
    blocos: [
      {
        titulo: "Clínica e exame",
        itens: [
          "Embolia em metade das tromboses venosas, a maioria sem sintoma.",
          "Dispneia e taquipneia são muito comuns. Dispneia, síncope e pressão baixa sugerem êmbolo grande. Dor pleurítica, tosse e hemoptise sugerem êmbolo distal.",
          "D-dímero sobe em mais de 90%, mas é inespecífico. Negativo exclui.",
          "Gasometria não diagnostica. ECG: sinusal, fibrilação ou flutter, S1Q3T3, eixo à direita, T invertida em V1–V4.",
          "Raio X pode ser normal, oligoemia (Westermark) ou cunha (Hampton).",
          "Sinal de McConnell: parede livre do ventrículo direito hipocinética com a ponta normal.",
          "Angiografia é a mais específica, reservada a embolectomia, trombólise ou TC inadequada.",
        ],
      },
      {
        titulo: "Conduta escrita",
        itens: [
          "Alto risco se instável, se o ventrículo direito falha, ou se a troponina sobe por infarto direito: trombólise ou embolectomia.",
          "Suporte: analgesia, oxigênio, dobutamina se falência direita ou choque, repor volume.",
          "Heparina por 5 dias ou mais. 10 dias se maciça. Sobrepor varfarina por 4–5 dias. INR 2–3. Pode começar junto.",
          "3 a 6 meses se o precipitante é reversível. Sempre, se não é. Depois de 6 meses o resumo cita INR 1,5–2.",
          "Filtro de cava se não pode anticoagular ou se embolia recorre apesar da anticoagulação.",
          "Trombólise: contraindicada em doença intracraniana, cirurgia recente ou trauma. Hemorragia intracraniana em 1–2%.",
        ],
      },
    ],
    aviso: "Há duração e INR. Não há dose de heparina, enoxaparina nem alteplase.",
  },
  {
    id: "pneumo-derrame",
    area: "pneumo",
    nome: "Derrame pleural",
    paginas: "p. 156–157",
    resumo: "Critério de Light para chamar de exsudato. Um transudado ainda pode ser mal classificado.",
    blocos: [
      {
        titulo: "Separar",
        itens: [
          "Transudado: insuficiência cardíaca, nefrose, cirrose, às vezes embolia.",
          "Exsudato se qualquer um: proteína pleura/soro 0,5 ou mais, LDH pleura/soro acima de 0,6, ou LDH pleural acima de dois terços do limite sérico.",
          "25% dos transudados são chamados de exsudato por esse critério. Se a clínica é de transudado, albumina do soro menos a do derrame acima de 1,2 g/dL confirma transudado.",
        ],
      },
      {
        titulo: "Parapneumônico e outros",
        itens: [
          "Puncionar se a lâmina passa de 1 cm.",
          "Mau prognóstico: septado, pH abaixo de 7,2, glicose pleural abaixo de 60 mg/dL, bacterioscopia positiva, empiema.",
          "Repetir a punção na primeira recorrência. Dreno na segunda ou se há fator de mau prognóstico.",
          "Neoplasia: pulmão, mama e linfoma são três quartos. Glicose pode ficar abaixo de 60. Citologia; se negativa e a suspeita é forte, toracoscopia.",
          "Tuberculose: linfócito, ADA acima de 45 U/L, interferon gama acima de 140 pg/mL ou PCR do DNA.",
          "Quilotórax: triglicerídeo acima de 110 mg/dL.",
          "Hemotórax: hematócrito do derrame acima de 50% do sérico. Se drena mais de 200 mL/h, toracotomia.",
        ],
      },
    ],
  },
  {
    id: "pneumo-pnx",
    area: "pneumo",
    nome: "Pneumotórax",
    paginas: "p. 157",
    resumo: "Primário quase só em quem fuma. Tensão não espera exame.",
    blocos: [
      {
        titulo: "Tipo",
        itens: [
          "Espontâneo primário: bolha apical. Metade recorre. Aspirar. Se não cede, toracoscopia com abrasão.",
          "Secundário: várias doenças, a maioria DPOC. Mais grave pela doença de base. Dreno e esclerosante.",
          "Traumático: dreno, exceto o muito pequeno.",
          "Tensão: pressão positiva o ciclo inteiro. Maioria em ventilação mecânica ou reanimação. Mediastino desvia. Esvaziar na hora.",
        ],
      },
    ],
    aviso: "Sem calibre de dreno nem dose de analgésico.",
  },
  {
    id: "hemato-anemia",
    area: "hemato",
    nome: "Anemia",
    paginas: "p. 174",
    resumo: "Crônica pode não dar sintoma até a hemoglobina cair abaixo de 7–8 g/dL. O índice de reticulócito diz se a medula responde.",
    blocos: [
      {
        titulo: "Números",
        itens: [
          "O glóbulo vive 100–120 dias. Repõe 0,8–1% ao dia.",
          "Eritropoetina normal: 10–25 U/L. Pode multiplicar a produção por 4 ou 5 se há ferro.",
          "Aguda: hemorragia ou hemólise. Hemólise intravascular: dor lombar, hemoglobinúria, rim.",
          "Microcitose se VGM abaixo de 80. Macrocitose se acima de 100.",
          "Reticulócito normal: 1–2%. Índice abaixo de 2 significa produção ou maturação baixa.",
          "Índice: percentual de reticulócitos × Hb/15 (ou Ht/45), e dividir por 2 se há policromasia.",
          "Relação mieloide/eritroide 2–3 para 1 se hipoproliferativa, e 1 para 1 se o defeito é de maturação.",
        ],
      },
    ],
    aviso: "Sem dose de ferro, B12 ou folato nesta página.",
  },
  {
    id: "hemato-hemostase",
    area: "hemato",
    nome: "Hemostase e plaquetas",
    paginas: "p. 175",
    resumo: "Petéquia e mucosa são plaqueta. Hematoma e hemartrose são coagulação.",
    blocos: [
      {
        titulo: "Clínica",
        itens: [
          "Primária: sangramento imediato, superficial, petéquia e equimose. História autossômica dominante. Medida local funciona.",
          "Secundária: horas ou dias depois, profundo, hematoma e hemartrose. Recessiva ou ligada ao X. Precisa de tratamento sistêmico mantido.",
          "AAS inibe a plaqueta ao baixar o tromboxano.",
        ],
      },
      {
        titulo: "Plaqueta",
        itens: [
          "Normal: 150–450 mil.",
          "Acima de 100 mil: em geral sem sintoma e tempo de sangramento normal.",
          "50 a 100 mil: tempo de sangramento sobe.",
          "Abaixo de 50 mil: púrpura depois de trauma.",
          "Abaixo de 20 mil: petéquia e hemorragia espontânea.",
          "Tempo de sangramento: risco se passa de 10 minutos, e só importa de verdade acima de 15–20.",
        ],
      },
    ],
  },
  {
    id: "hemato-neutro",
    area: "hemato",
    nome: "Neutropenia",
    paginas: "p. 177",
    resumo: "O risco muda em três cortes. A causa adquirida mais comum é o fármaco.",
    blocos: [
      {
        titulo: "Cortes",
        itens: [
          "Abaixo de 1.000: risco de infecção claramente maior. A aguda pesa mais que a crônica.",
          "Abaixo de 500: perde o controle da flora endógena.",
          "Abaixo de 200: pode não haver inflamação no foco.",
        ],
      },
      {
        titulo: "Causa",
        itens: [
          "Iatrogênica é a mais comum: citotóxico, imunossupressor, alguns antibióticos dose-dependentes.",
          "Por hapteno: cerca de 7 dias depois da primeira exposição, e em horas se já houve exposição. Para ao suspender.",
          "Autoimune. Felty: artrite reumatoide, baço grande e neutropenia.",
          "Infecção: viral (HIV, EBV), tuberculose, brucelose, febre tifoide, malária, leishmaniose.",
        ],
      },
    ],
    aviso: "Sem esquema de neutropenia febril nesta página.",
  },
  {
    id: "hemato-policitemia",
    area: "hemato",
    nome: "Policitemia",
    paginas: "p. 175",
    resumo: "Hemoglobina alta não é diagnóstico. Pode ser volume baixo, produção primária ou eritropoetina.",
    blocos: [
      {
        titulo: "Quando investigar",
        itens: [
          "Maioria com hemoglobina acima de 17 g/dL no homem ou 15 na mulher, ou hematócrito acima de 50% e 45%.",
          "Tabaco, altitude, cardiopatia, úlcera, apneia, DPOC, doença renal.",
          "Sintoma de hiperviscosidade e trombose: isquemia de dedo, Budd-Chiari, vertigem, zumbido, cefaleia, alteração visual. Pressão alta é comum.",
          "Prurido ao contato com água e baço grande sugerem policitemia vera.",
          "Falsa: volume baixo, síndrome de Geisböck. Primária ou secundária por eritropoetina.",
        ],
      },
    ],
  },
];

export function topicoById(id: string) {
  return topicos.find((t) => t.id === id);
}
