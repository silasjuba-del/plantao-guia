import type { Ficha } from "./types";

export const lote18: Ficha[] = [
  {
    id: "pcr",
    especialidade: "emergencia",
    nome: "Parada cardiorrespiratória",
    cid: "I46.9",
    sinonimos: ["PCR", "ACLS", "FV", "AESP", "assistolia"],
    revisado: "2026-12-27",
    definicao:
      "Parada da circulação: inconsciência com ausência de pulso central e de respiração normal. O ritmo é chocável (fibrilação ou taquicardia ventricular sem pulso) ou não chocável (assistolia ou atividade elétrica sem pulso).",
    epidemiologia:
      "A sobrevida cai a cada minuto sem compressão e sem choque no ritmo chocável. No extra-hospitalar predomina a fibrilação; no intra-hospitalar, a assistolia e a atividade elétrica sem pulso.",
    fisiopatologia:
      "Sem fluxo coronário o miocárdio não responde ao choque. A compressão gera o pouco débito que existe. A epinefrina aperta o vaso; não substitui a compressão. A causa reversível, se não for tratada, recoloca a parada.",
    sintomas: [
      "Inconsciência com ausência de pulso central.",
      "Sem respiração ou só gasping.",
      "Queda súbita, em geral sem aviso longo.",
      "No monitor: FV, TV sem pulso, AESP ou assistolia.",
    ],
    diagnostico:
      "Sem pulso e sem respiração eficaz. Não esperar o monitor para comprimir. Com o desfibrilador, separar ritmo chocável (FV/TV sem pulso) de não chocável (AESP/assistolia).",
    foco: "Comprimir 100 a 120/min, chocar cedo se chocável, epinefrina 1 mg a cada 3 a 5 minutos.",
    alarmes: [
      "Causa reversível desde o primeiro ciclo: volume, oxigênio, acidose, potássio, hipotermia, coronária, embolia, pneumotórax, tamponamento, toxina",
      "Salto do ETCO2 sugere retorno da circulação",
    ],
    nao_fazer: [
      "Não interromper a compressão para olhar o ritmo antes de 2 min, salvo para desfibrilar.",
      "Não dar droga pelo tubo. Sem veia, o acesso é intraósseo.",
      "Não usar vasopressina, atropina na assistolia/AESP, nem epinefrina em dose alta.",
      "Não dar cálcio, bicarbonato ou magnésio por rotina.",
      "Não somar amiodarona e lidocaína.",
      "Não tratar desfibrilação sequencial dupla como rotina: em 2025 a utilidade não está estabelecida.",
    ],
    fontes: [
      "Folha da Ala Vermelha, revisada em 27/12/2026.",
      "AHA 2025, suporte avançado de vida no adulto.",
      "UK Kidney Association 2026, cálcio na parada por hipercalemia.",
      "Doses de amiodarona, lidocaína e magnésio: da folha, não confirmadas na página da diretriz.",
    ],
    confianca: "media",
    receitas: [
      {
        id: "pcr.base",
        porta: "PS",
        imprimivel: true,
        cenario: "Todo ritmo. RCP e epinefrina.",
        linhas: [
          "Compressão 100 a 120/min, 5 a 6 cm, recuo completo, pausa mínima.",
          "30:2 até a via aérea avançada; depois, 1 ventilação a cada 6 segundos sem parar o tórax. FiO2 100%.",
          "Epinefrina 1 mg IV ou IO a cada 3 a 5 minutos. Não chocável: assim que houver acesso. Chocável: após o 2º choque.",
          "Flush de 20 mL e elevar o membro. Checar o ritmo a cada 2 minutos.",
        ],
        duracao: "Até o retorno da circulação ou o fim do esforço.",
        quantidade: "Epinefrina: 1 ampola de 1 mg/mL por dose.",
        ajustes: "Sem ajuste renal ou hepático na parada.",
        alternativa: "Sem veia: intraósseo. Não usar o tubo.",
        farmacos: ["epinefrina"],
        confianca: "media",
      },
      {
        id: "pcr.chocavel",
        porta: "PS",
        imprimivel: true,
        cenario: "FV ou TV sem pulso.",
        linhas: [
          "Choque único bifásico, na dose do aparelho (120 a 200 J). Sem essa informação, o máximo. Monofásico: 360 J.",
          "Voltar à compressão logo depois do choque.",
          "Após o 3º choque: amiodarona 300 mg IV ou IO; segunda dose 150 mg.",
          "Ou lidocaína 1 a 1,5 mg/kg; segunda dose 0,5 a 0,75 mg/kg. Uma das duas, nunca as duas.",
        ],
        duracao: "Ciclos de 2 minutos.",
        quantidade: "Amiodarona 150 mg/3 mL: 2 ampolas na primeira dose.",
        ajustes: "Doses do antiarrítmico vêm da folha; conferir no protocolo da unidade.",
        alternativa: "Lidocaína se não houver amiodarona.",
        farmacos: ["amiodarona", "lidocaína"],
        confianca: "media",
      },
      {
        id: "pcr.causa",
        porta: "PS",
        imprimivel: true,
        cenario: "Só se a causa pedir. Não é rotina.",
        linhas: [
          "Hipercalemia: cloreto de cálcio 10%, 10 mL IV. Sem ele, gluconato de cálcio 10%, 30 mL.",
          "Hipercalemia, tricíclico ou acidose grave já conhecida: bicarbonato 8,4%, 1 mEq/kg IV.",
          "Torsades ou hipomagnesemia: sulfato de magnésio 2 g IV. A 50%, são 4 mL. A 10%, são 20 mL.",
        ],
        duracao: "Dose única, repetir pela causa.",
        quantidade:
          "Conferir a concentração do magnésio: trocar 50% por 10% é erro de cinco vezes.",
        ajustes: "Cloreto de cálcio em acesso calibroso, central ou IO: extravasamento lesa.",
        alternativa: "",
        farmacos: [
          "cloreto de cálcio",
          "gluconato de cálcio",
          "bicarbonato de sódio",
          "sulfato de magnésio",
        ],
        confianca: "media",
      },
    ],
  },
  {
    id: "estado-de-mal",
    especialidade: "neurologia",
    nome: "Estado de mal epiléptico",
    cid: "G41",
    sinonimos: ["crise convulsiva prolongada", "status epilepticus"],
    revisado: "2026-12-27",
    definicao:
      "Crise epiléptica que não para sozinha em poucos minutos, ou crises que se repetem sem recuperar a consciência. Depois de cinco minutos já se trata como estado de mal.",
    epidemiologia:
      "Ocorre em quem já tem epilepsia e abandona a droga, e também como primeira crise por lesão aguda, metabólica, infecção ou abstinência.",
    fisiopatologia:
      "A descarga sustentada esgota a inibição e lesa neurônio. A partir de meados da primeira hora a resposta ao benzodiazepínico cai. Hipóxia, acidose e aspiração acompanham a crise longa.",
    sintomas: [
      "Crise convulsiva que não para em 5 minutos, ou crises que se repetem sem recuperar a consciência.",
      "Forma não convulsiva: fluctuation de consciência depois de uma crise, em geral na UTI ou após tratamento parcial — pensa nela se 'não acorda'.",
      "Gestante ou puérpera com crise é eclâmpsia até o sulfato de magnésio entrar. Não comece por fenitoína.",
    ],
    diagnostico:
      "Crise que passa de 5 minutos, ou crises repetidas sem recuperar a consciência. Glicemia na hora. Não esperar EEG para a primeira dose.",
    foco: "Benzodiazepínico já. Se não parar, uma segunda droga em dose cheia.",
    alarmes: [
      "Gestante ou puérpera: tratar como eclâmpsia, com sulfato de magnésio",
      "Não acordou depois da crise: EEG",
      "Apneia depois do benzodiazepínico",
    ],
    nao_fazer: [
      "Não colocar objeto na boca.",
      "Não fracionar a segunda droga 'para ver'.",
      "Não tratar eclâmpsia como epilepsia comum.",
    ],
    fontes: [
      "Revisão brasileira de estado de mal epiléptico (Thieme): informa que valproato e lorazepam IV não estão disponíveis no Brasil.",
      "Folha da Ala Vermelha, revisada em 27/12/2026.",
      "Bulas de levetiracetam, valproato e fenitoína injetáveis (FDA).",
      "Fenitoína: a folha usa 20 mg/kg; a bula, 10 a 15 mg/kg. Decidir pelo protocolo da unidade.",
    ],
    confianca: "media",
    receitas: [
      {
        id: "mal.benzo",
        porta: "PS",
        imprimivel: true,
        cenario: "Primeira linha.",
        linhas: [
          "Diazepam 10 mg IV lento. Pode repetir 1 vez.",
          "Sem acesso: midazolam 10 mg IM.",
          "Glicose se a glicemia estiver baixa. Etilista ou desnutrido: tiamina 100 a 200 mg IV antes ou junto.",
        ],
        duracao: "Imediato.",
        quantidade: "Diazepam 1 ampola de 10 mg/2 mL.",
        ajustes: "Hepatopata, idoso e DPOC: maior risco de apneia. Ter ventilação à mão.",
        alternativa: "Midazolam IM.",
        farmacos: ["diazepam", "midazolam", "glicose", "tiamina"],
        confianca: "media",
      },
      {
        id: "mal.segunda",
        porta: "HOSPITAL",
        imprimivel: true,
        cenario: "A crise continua depois do benzodiazepínico. Escolher uma.",
        linhas: [
          "Levetiracetam 60 mg/kg IV, máximo 4.500 mg, em 15 minutos.",
          "Ou valproato 40 mg/kg IV, máximo 3.000 mg, só se o hospital tiver a ampola. Não usar em gestante.",
          "Ou fenitoína 20 mg/kg IV, no máximo 50 mg/min, com ECG e pressão.",
          "Não parou: via aérea, UTI, midazolam ou propofol contínuo e EEG.",
        ],
        duracao: "Uma dose de ataque.",
        quantidade: "Pelo peso.",
        ajustes:
          "Rim: levetiracetam de manutenção 250 a 750 mg de 12/12 h se ClCr 30 a 50, e 250 a 500 mg se < 30. Sem ajuste hepático. Fígado: valproato é contraindicado. Albumina baixa, rim ou fígado doente: fenitoína livre sobe. Contraindicações: valproato na gestação e na doença mitocondrial; fenitoína na bradicardia sinusal e no BAV de 2º ou 3º grau. Efeitos: sonolência; plaquetopenia e amônia alta; hipotensão e arritmia.",
        alternativa: "",
        farmacos: ["levetiracetam", "valproato", "fenitoína"],
        confianca: "media",
      },
    ],
  },
  {
    id: "meningite",
    especialidade: "infeccao",
    nome: "Meningite bacteriana",
    cid: "G00",
    sinonimos: ["meningococo", "rigidez de nuca"],
    revisado: "2026-12-27",
    definicao:
      "Inflamação das meninges. A forma bacteriana aguda é emergência: febre, cefaleia e rigidez, com ou sem rebaixamento.",
    epidemiologia:
      "Pneumococo predomina no adulto. Meningococo aparece em surto e no jovem. Imunossupressão, otite, sinusite e fístula liquórica mudam o germe provável.",
    fisiopatologia:
      "A bactéria atravessa a barreira, o líquor inflama e a pressão intracraniana sobe. O atraso do antibiótico deixa a carga crescer; a punção não pode segurar a primeira dose quando a suspeita é alta.",
    sintomas: [
      "Febre, cefaleia, rigidez de nuca, vômito, fotofobia.",
      "Piora rápida: confusão, petéquias (pense em meningococo), convulsão, déficit, rebaixamento.",
      "Idoso e imunossuprimido podem vir sem rigidez clássica — a confusão febril basta para não descartar.",
    ],
    diagnostico:
      "A suspeita já manda tratar. Líquor confirma. Hemocultura antes se não atrasar. TC antes da punção se déficit focal, convulsão nova, papiledema, imunossupressão ou rebaixamento; o antibiótico não espera.",
    foco: "Dexametasona e ceftriaxona na primeira hora. Ampicilina acima de 50 anos.",
    alarmes: [
      "Petéquias que se espalham: meningococo",
      "Choque: volume e UTI",
      "Isolamento por gotículas e notificação imediata",
    ],
    nao_fazer: [
      "Não segurar antibiótico até o liquor sair.",
      "Não esquecer ampicilina no maior de 50 anos.",
      "Não puncionar quem está herniando sem imagem e sem antibiótico já correndo.",
    ],
    fontes: [
      "Folha da Ala Vermelha, revisada em 27/12/2026.",
      "MSF, meningite bacteriana.",
      "Manual Merck, doses venosas na meningite.",
      "Prefeitura de São Paulo 2026, quimioprofilaxia.",
      "Bula do aciclovir (FDA).",
    ],
    confianca: "media",
    receitas: [
      {
        id: "meningite.empirico",
        porta: "HOSPITAL",
        imprimivel: true,
        cenario: "Adulto, tratamento empírico.",
        linhas: [
          "Dexametasona 10 mg IV antes ou junto da primeira dose de antibiótico, e depois de 6/6 h por 2 a 4 dias.",
          "Ceftriaxona 2 g IV de 12/12 h.",
          "Mais de 50 anos, gestante, etilista ou imunossuprimido: ampicilina 2 g IV de 4/4 h, pela Listeria.",
          "Pneumococo resistente plausível: vancomicina 10 a 15 mg/kg IV de 8/8 h.",
          "Encefalite não afastada: aciclovir 10 mg/kg IV de 8/8 h, em 1 hora, com hidratação.",
        ],
        duracao: "Pneumococo 10 a 14 dias. Listeria 14 a 21 dias. Sem germe: 10 dias.",
        quantidade: "Pelo peso no aciclovir e na vancomicina.",
        ajustes:
          "Aciclovir no rim: ClCr 25 a 50, de 12/12 h; 10 a 25, de 24/24 h; abaixo de 10, metade da dose de 24/24 h. Vancomicina: ajustar pelo rim e pelo nível. Ampicilina: eliminação renal, conferir o intervalo. Efeitos: aciclovir pode lesar o rim e confundir; ampicilina e ceftriaxona, alergia.",
        alternativa: "Alergia grave a betalactâmico: definir com a infectologia.",
        farmacos: ["dexametasona", "ceftriaxona", "ampicilina", "vancomicina", "aciclovir"],
        confianca: "media",
      },
      {
        id: "meningite.contato",
        porta: "PS",
        imprimivel: true,
        cenario: "Contato próximo de doença meningocócica.",
        linhas: [
          "Rifampicina: adulto 600 mg VO de 12/12 h por 2 dias. A partir de 1 mês, 10 mg/kg por dose, máximo 600 mg. Menor de 1 mês, 5 mg/kg.",
          "Gestante: ceftriaxona 250 mg IM, dose única. Menor de 12 anos: 125 mg.",
          "Ou ciprofloxacino 500 mg VO, dose única, a partir de 18 anos.",
        ],
        duracao: "2 dias na rifampicina. Dose única nas outras.",
        quantidade: "",
        ajustes: "Rifampicina: não usar na gestante.",
        alternativa: "Ceftriaxona IM.",
        farmacos: ["rifampicina", "ceftriaxona", "ciprofloxacino"],
        confianca: "media",
      },
    ],
  },
  {
    id: "eclampsia",
    especialidade: "obstetricia",
    nome: "Eclâmpsia",
    cid: "O15",
    sinonimos: ["pré-eclâmpsia grave", "sulfato de magnésio"],
    revisado: "2026-12-27",
    definicao:
      "Crise convulsiva nova na gestação ou no puerpério, no contexto de pré-eclâmpsia, depois de afastar outras causas evidentes.",
    epidemiologia:
      "Complicação da doença hipertensiva da gestação. Pode ocorrer antes, durante ou depois do parto, inclusive com pressão que não parece extrema.",
    fisiopatologia:
      "Disfunção endotelial e edema cerebral baixam o limiar convulsivo. O sulfato de magnésio reduz a crise; benzodiazepínico não é a droga de primeira linha aqui. O parto trata a causa, depois de a mãe estar estável.",
    sintomas: [
      "Crise convulsiva em gestante ou puérpera com pré-eclâmpsia, ou sem diagnóstico prévio se o contexto fecha: hipertensão, edema, cefaleia, escotomas, dor epigástrica em barra.",
      "Pode ser a primeira manifestação. Pode ocorrer depois do parto.",
      "Diagnóstico diferencial que não pode perder: hipoglicemia, AVC, epilepsia prévia. Mesmo assim, na dúvida obstétrica, o sulfato não espera o exame longo.",
    ],
    diagnostico:
      "Convulsão em gestante ou puérpera. Glicemia para não perder hipoglicemia. PA de 160/110 mmHg ou mais é grave e se trata. O sulfato não espera exame.",
    foco: "Sulfato de magnésio já. Parto só depois de estabilizar a mãe.",
    alarmes: [
      "Parar ou reduzir o magnésio se FR menor que 16, reflexo patelar abolido ou diurese menor que 25 mL/h",
      "Gluconato de cálcio 10%, 10 mL, à beira do leito",
    ],
    nao_fazer: [
      "Não trocar sulfato por fenitoína como primeira escolha.",
      "Não fazer nifedipina sublingual.",
      "Não indicar cesárea no meio da convulsão, sem estabilizar.",
    ],
    fontes: [
      "Folha da Ala Vermelha, revisada em 27/12/2026.",
      "FEBRASGO 2020, pré-eclâmpsia.",
      "Fiocruz 2023, prevenção da eclâmpsia.",
    ],
    confianca: "media",
    receitas: [
      {
        id: "eclampsia.zuspan",
        porta: "HOSPITAL",
        imprimivel: true,
        cenario: "Com bomba de infusão (Zuspan).",
        linhas: [
          "Ataque: sulfato de magnésio 4 g IV em 15 a 20 minutos. A 50%: 8 mL em 12 mL de água destilada.",
          "Manutenção: 1 g/h IV. A 50%: 10 mL em 490 mL de SF 0,9%, a 100 mL/h.",
          "Nova crise: mais 2 g IV.",
          "Intoxicação: parar e dar gluconato de cálcio 10%, 10 mL IV lento.",
        ],
        duracao: "24 horas depois do parto ou da última crise.",
        quantidade: "Ampola de 10 mL a 50% = 5 g.",
        ajustes:
          "Creatinina de 1,2 mg/dL ou mais: manutenção pela metade (0,5 g/h) e dosar o magnésio. Efeitos: calor, fraqueza, depressão respiratória.",
        alternativa: "Sem bomba ou em transferência: Pritchard.",
        farmacos: ["sulfato de magnésio", "gluconato de cálcio"],
        confianca: "media",
      },
      {
        id: "eclampsia.pritchard",
        porta: "PS",
        imprimivel: true,
        cenario: "Sem bomba ou para transferir (Pritchard).",
        linhas: [
          "Ataque: 4 g IV em 15 a 20 minutos, mais 10 g IM, 5 g em cada nádega.",
          "Manutenção: 5 g IM profundo de 4/4 h.",
          "Antes de cada dose: FR de 16 ou mais, reflexo presente e diurese de 25 mL/h ou mais.",
        ],
        duracao: "24 horas depois do parto ou da última crise.",
        quantidade: "2 ampolas de 5 g no ataque IM, uma por nádega.",
        ajustes: "Creatinina de 1,2 mg/dL ou mais: manutenção pela metade.",
        alternativa: "",
        farmacos: ["sulfato de magnésio"],
        confianca: "media",
      },
      {
        id: "eclampsia.pa",
        porta: "PS",
        imprimivel: true,
        cenario: "PA de 160/110 mmHg ou mais.",
        linhas: [
          "Hidralazina 5 mg IV. Repetir a cada 20 minutos. Máximo 45 mg.",
          "Ou nifedipina 10 mg VO, engolida. Repetir a cada 20 a 30 minutos. Máximo 30 mg.",
        ],
        duracao: "Até sair da faixa grave, sem queda abrupta.",
        quantidade: "Hidralazina 20 mg/mL: 1 ampola em 19 mL de água = 1 mg/mL.",
        ajustes:
          "Efeitos: taquicardia, cefaleia, hipotensão. IECA e BRA são contraindicados na gestação.",
        alternativa: "",
        farmacos: ["hidralazina", "nifedipina"],
        confianca: "media",
      },
    ],
  },
  {
    id: "hpp",
    especialidade: "obstetricia",
    nome: "Hemorragia pós-parto",
    cid: "O72",
    sinonimos: ["atonia uterina", "HPP"],
    revisado: "2026-12-27",
    definicao:
      "Perda excessiva de sangue após o parto: 500 mL no vaginal ou 1000 mL na cesárea. Já é hora de agir com 300 mL se houver sinal vital alterado (OMS 2025), ou com qualquer volume que desestabilize a mulher.",
    epidemiologia:
      "É das principais causas de morte materna. Atonia uterina lidera. Trauma de via, resto placentário e coagulopatia completam o raciocínio.",
    fisiopatologia:
      "O útero vazio deveria contrair e comprimir os vasos da placenta. Se não contrai, o sangramento é contínuo. Acidose e hipotermia pioram a coagulação e a atonia.",
    sintomas: [
      "Sangramento que encharca após o parto, ou instabilidade mesmo com sangramento 'estimado' modesto — a estimativa erra para menos.",
      "Útero amolecido e alto: atonia. Útero contraído e sangrando: pense em laceração, colo, vagina.",
      "Placenta incompleta, coagulopatia, descolamento prévio, gemelar, trabalho prolongado, infecção.",
    ],
    diagnostico:
      "Clínico, junto do tratamento. Agir com 300 mL se houver sinal vital alterado. Procurar as quatro causas: tônus, trauma, tecido e trombina.",
    foco: "Massagem, ocitocina e ácido tranexâmico cedo. Escalar sem repetir a mesma ampola.",
    alarmes: [
      "Útero contraído e sangrando: laceração",
      "Não repetir a mesma ampola pela terceira vez: chamar balão ou cirurgia",
      "Instabilidade com perda aparentemente pequena",
    ],
    nao_fazer: [
      "Não dar ergometrina na hipertensa.",
      "Não bolus rápido de ocitocina.",
      "Não estimar perda só pelo chão e subtransfundir.",
    ],
    fontes: [
      "Folha da Ala Vermelha, revisada em 27/12/2026.",
      "OMS, FIGO e ICM 2025, hemorragia pós-parto.",
      "Bula do ácido tranexâmico (FDA).",
    ],
    confianca: "media",
    receitas: [
      {
        id: "hpp.conduta",
        porta: "HOSPITAL",
        imprimivel: true,
        cenario: "Atonia uterina, em sequência.",
        linhas: [
          "Massagem bimanual, dois acessos calibrosos, aquecer, tipagem e sangue a caminho.",
          "Ocitocina 10 UI IM, ou 5 UI IV lenta. Depois 20 a 40 UI em 500 mL de SF 0,9%.",
          "Ácido tranexâmico 1 g IV em 10 minutos, até 3 horas do parto. Repetir 1 g uma vez se ainda sangra após 30 minutos.",
          "Persistiu: misoprostol 800 mcg sublingual ou retal.",
          "Ou metilergometrina 0,2 mg IM, só com PA normal e sem pré-eclâmpsia.",
          "Não parou: balão, compressão, cirurgia e protocolo de transfusão.",
        ],
        duracao: "Até controlar o sangramento.",
        quantidade: "",
        ajustes:
          "Ácido tranexâmico: eliminação renal; na bula, doses repetidas caem com creatinina acima de 1,36 mg/dL. Contraindicado na hemorragia subaracnóidea e na trombose ativa; pode convulsionar. Ocitocina rápida causa hipotensão. Misoprostol: febre e tremor.",
        alternativa: "Metilergometrina é contraindicada na hipertensão.",
        farmacos: ["ocitocina", "ácido tranexâmico", "misoprostol", "metilergometrina"],
        confianca: "media",
      },
    ],
  },
  {
    id: "politrauma",
    especialidade: "emergencia",
    nome: "Politrauma, xABCDE",
    cid: "T07",
    sinonimos: ["trauma", "ABCDE", "ATLS"],
    revisado: "2026-12-27",
    definicao:
      "Lesão de mais de um sistema, ou uma lesão grave, em que a ordem do exame é a ordem do que mata: via aérea, respiração, circulação, neurologia e exposição.",
    epidemiologia:
      "No Brasil, trânsito e queda concentram os casos. A morte na primeira hora é por obstrução de via, pneumotórax hipertensivo e hemorragia.",
    fisiopatologia:
      "Hipóxia e hemorragia derrubam a perfusão. Hipotermia, acidose e coagulopatia se reforçam. Imobilizar osso antes de abrir a via aérea inverte a prioridade.",
    sintomas: [
      "Mecanismo: capotamento, ejeção, atropelamento, queda de altura, ferimento penetrante.",
      "A: não fala, estridor, sangue na via, queimadura de face.",
      "B: desvio de traqueia, murmúrio abolido, turgência, enfisema — pneumotórax hipertensivo é clínico.",
      "C: palidez, enchimento lento, pelve instável, sangramento externo, abdome tenso.",
      "D: anisocoria, déficit lateralizado, glicemia. E: hipotermia escondida no lençol.",
    ],
    diagnostico:
      "Sequência, não lista de exames. Primeiro o sangramento externo exsanguinante (x), depois via aérea, respiração, circulação, neurológico e exposição. FAST e raio-x de tórax e pelve são parte do C.",
    foco: "Parar o sangramento externo que mata, depois ABCDE.",
    alarmes: [
      "Pneumotórax hipertensivo é clínico: descomprimir sem raio-x",
      "Hipotensão no trauma é hemorragia até prova em contrário",
      "TCE não tolera hipotensão nem hipóxia",
    ],
    nao_fazer: [
      "Não mandar para a tomografia quem está instável sem fonte de sangramento controlada.",
      "Não afogar em cristalóide.",
      "Não esquecer as costas e o períneo.",
    ],
    fontes: [
      "Folha da Ala Vermelha, revisada em 27/12/2026.",
      "American College of Surgeons, ATLS 11ª edição (2025).",
      "CRASH-2 e CRASH-3, ácido tranexâmico.",
    ],
    confianca: "media",
    receitas: [
      {
        id: "trauma.conduta",
        porta: "PS",
        imprimivel: true,
        cenario: "Atendimento inicial.",
        linhas: [
          "x: compressão direta, torniquete no membro ou preenchimento da ferida.",
          "A: colo protegido, oxigênio. Intubar se não protege ou não ventila.",
          "B: descomprimir o hipertensivo na hora. Ferida soprante: curativo que deixe o ar sair.",
          "C: dois acessos calibrosos, faixa pélvica se o mecanismo sugerir, sangue cedo em vez de litros de soro.",
          "D: pupilas, Glasgow e glicemia. E: despir, ver as costas e aquecer.",
          "Ácido tranexâmico 1 g IV em 10 minutos e depois 1 g em 8 horas, se houver sangramento importante e menos de 3 horas do trauma.",
        ],
        duracao: "Reavaliar o ABC a cada mudança.",
        quantidade: "Ácido tranexâmico 2 g no total.",
        ajustes:
          "Ácido tranexâmico: não iniciar depois de 3 horas. Contraindicado na hemorragia subaracnóidea e na trombose ativa.",
        alternativa: "",
        farmacos: ["ácido tranexâmico"],
        confianca: "media",
      },
    ],
  },
  {
    id: "choque-hemorragico",
    especialidade: "emergencia",
    nome: "Choque hemorrágico",
    cid: "R57.1",
    sinonimos: ["choque hipovolêmico", "transfusão maciça"],
    revisado: "2026-12-27",
    definicao:
      "Choque por perda aguda de sangue, com perfusão inadequada. A pressão pode ainda estar normal no jovem que já perdeu volume.",
    epidemiologia:
      "Trauma é a causa clássica. Fora dele, digestivo, rotura de aneurisma, gestação ectópica e hemorragia pós-parto repetem o mesmo mecanismo.",
    fisiopatologia:
      "Cai o retorno venoso e o débito. A vasoconstrição segura a pressão por um tempo e esconde a perda. Cristaloide em excesso dilui o coágulo; sangue e controle do sangramento repõem o que saiu.",
    sintomas: [
      "Taquicardia, palidez, extremidade fria, enchimento lento, agitação, depois hipotensão. Hipotensão é tardia.",
      "Fontes: externo, tórax, abdome, pelve, coxa, e o sangue que ficou na cena.",
      "TCE associado muda a meta de pressão: cérebro não aceita hipotensão permissiva.",
    ],
    diagnostico:
      "Clínico. A hemoglobina da chegada pode estar normal e a hipotensão é tardia. Tipagem e reserva agora. Gasometria e cálcio se a transfusão for grande.",
    foco: "Estancar, transfundir cedo e aquecer.",
    alarmes: ["TCE junto: sem hipotensão permissiva", "Cálcio ionizado baixo na transfusão maciça"],
    nao_fazer: [
      "Não tratar com cristalóide infinito.",
      "Não usar hipotensão permissiva no TCE.",
      "Não iniciar tranexâmico depois de 3 h.",
    ],
    fontes: [
      "Folha da Ala Vermelha, revisada em 27/12/2026.",
      "CRASH-2, ácido tranexâmico.",
      "Metas de PAS: da folha, não confirmadas em diretriz nesta revisão.",
    ],
    confianca: "media",
    receitas: [
      {
        id: "choquehem.conduta",
        porta: "HOSPITAL",
        imprimivel: true,
        cenario: "Controle e reposição.",
        linhas: [
          "Compressão, torniquete, faixa pélvica ou tamponamento. O resto é cirurgia ou angiografia.",
          "Ácido tranexâmico 1 g IV em 10 minutos e depois 1 g em 8 horas, até 3 horas do trauma.",
          "Hemácias, plasma e plaquetas em 1:1:1, ou o protocolo da agência, aquecidos.",
          "Gluconato de cálcio 10%, 10 mL IV, na transfusão maciça, pelo cálcio ionizado.",
          "PAS 80 a 90 mmHg sem TCE, e 100 a 110 mmHg com TCE, até estancar.",
          "Reverter o anticoagulante conforme a droga.",
        ],
        duracao: "Até o controle definitivo.",
        quantidade: "",
        ajustes:
          "Ácido tranexâmico: contraindicado na hemorragia subaracnóidea e na trombose ativa.",
        alternativa: "",
        farmacos: ["ácido tranexâmico", "hemocomponentes", "gluconato de cálcio"],
        confianca: "media",
      },
    ],
  },
  {
    id: "sca-sem-supra",
    especialidade: "cardiologia",
    nome: "Síndrome coronariana aguda sem supra de ST",
    cid: "I20.0",
    sinonimos: ["SCA", "síndrome coronariana aguda", "IAM sem supra", "NSTEMI", "angina instável"],
    definicao:
      "Síndrome coronariana aguda sem supra de ST: placa instável com trombo que em geral não fecha a artéria por completo. Inclui angina instável e infarto sem supra.",
    epidemiologia:
      "É a apresentação mais comum da síndrome coronariana que chega ao serviço. O risco nas horas seguintes sobe com idade, troponina, alteração do ECG e instabilidade.",
    fisiopatologia:
      "Ruptura de placa, trombo suboclusivo, embolização distal e vasoconstrição. A isquemia é sobretudo subendocárdica: o ST desce, inverte a T, ou o ECG chega normal.",
    sintomas: [
      "Dor anginosa em repouso, prolongada, ou em crescendo em quem já tinha angina.",
      "Equivalentes: dispneia, epigastralgia, sudorese, náusea — sobretudo idoso, mulher e diabético.",
      "Instabilidade: edema, hipotensão, arritmia, dor que não cede.",
    ],
    diagnostico:
      "ECG em 10 minutos e de novo se a dor mudar: infra de ST, T invertida ou normal. Troponina seriada, nunca uma só. Dissecção se afasta antes de anticoagular.",
    foco: "AAS, anticoagulante e a hora do cateterismo. Nunca fibrinolítico.",
    alarmes: [
      "Cateterismo imediato: dor que não cede, choque, arritmia grave, insuficiência cardíaca ou ST que muda",
      "Dor migratória, pulso ou PA assimétricos: dissecção",
    ],
    nao_fazer: [
      "Não dar fibrinolítico sem supra (ou equivalente verdadeiro).",
      "Não anticoagular dissecção de aorta.",
      "Não empilhar ticagrelor e clopidogrel.",
    ],
    fontes: [
      "Folha da Ala Vermelha, conferida em 27/12/2026. Rascunho: falta a aprovação do médico.",
      "AAS, ticagrelor, prasugrel e clopidogrel: ACC/AHA 2025.",
      "Heparina 60 a 70 U/kg, fondaparinux, nitroglicerina e morfina: Manual Merck.",
      "Enoxaparina e ticagrelor, rim e fígado: bulas (FDA).",
    ],
    confianca: "media",
    receitas: [
      {
        id: "sca.base",
        porta: "HOSPITAL",
        imprimivel: true,
        cenario: "Na chegada.",
        linhas: [
          "AAS 200 a 300 mg VO, mastigado. Depois 75 a 100 mg/dia.",
          "Enoxaparina 1 mg/kg SC de 12/12 h.",
          "Ou heparina 60 a 70 U/kg IV (máximo 5.000 U) e 12 a 15 U/kg/h (máximo 1.000 U/h), se o cateterismo for imediato.",
          "Ou fondaparinux 2,5 mg SC por dia, se não vai para cateterismo.",
          "Dor ou PA alta: nitroglicerina IV a partir de 5 mcg/min.",
          "Estatina de alta intensidade. Betabloqueador VO se não houver contraindicação.",
        ],
        duracao: "Anticoagulante até a revascularização ou a estabilização, no mínimo 2 dias.",
        quantidade: "",
        ajustes:
          "Rim, ClCr abaixo de 30: enoxaparina 1 mg/kg SC de 24/24 h. Anticoagulante contraindicado com sangramento ativo ou plaquetopenia por heparina. Nitrato: não usar com PAS abaixo de 90, infarto de VD, sildenafila há menos de 24 h ou tadalafila há menos de 48 h.",
        alternativa: "",
        farmacos: [
          "ácido acetilsalicílico",
          "enoxaparina",
          "heparina",
          "fondaparinux",
          "nitroglicerina",
        ],
        confianca: "media",
      },
      {
        id: "sca.p2y12",
        porta: "HOSPITAL",
        imprimivel: true,
        cenario: "Segundo antiagregante: escolher um só.",
        linhas: [
          "Estratégia invasiva: ticagrelor 180 mg VO, depois 90 mg de 12/12 h.",
          "Prasugrel 60 mg VO só com a anatomia conhecida, depois 10 mg/dia.",
          "Conservadora ou sem ticagrelor: clopidogrel 300 a 600 mg VO, depois 75 mg/dia. 600 mg se há ICP prevista.",
        ],
        duracao: "Em geral 12 meses.",
        quantidade: "",
        ajustes:
          "Ticagrelor: sem ajuste renal; evitar na insuficiência hepática grave; contraindicado com hemorragia intracraniana prévia ou sangramento ativo; causa dispneia e bradicardia. Prasugrel: contraindicado com AVC ou AIT prévio; evitar com 75 anos ou mais ou menos de 60 kg.",
        alternativa: "",
        farmacos: ["ticagrelor", "prasugrel", "clopidogrel"],
        confianca: "media",
      },
    ],
  },
];
