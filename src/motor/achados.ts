// Dicionário de achados do motor: [id, rótulo na tela, termos que o médico escreve, achado mais geral].
// Termo sem acento e sem preposição. "*" aceita qualquer final de palavra.
// Termo que começa com "nao" vale como achado presente ("não consegue respirar" = dispneia).

export type LinhaAchado = [id: string, rotulo: string, termos: string, gerais?: string];

export const ACHADOS: LinhaAchado[] = [
  // Dor torácica e dorso
  [
    "dor_toracica",
    "Dor no peito",
    "agonia peito|gastura peito|dor boca peito|dor nos peitos|vexame peito|dor caixa peito|dor tetas|dor coracao|dor mama esquerda|incomodo peito|desconforto torac*|desconforto peito|desconforto retroesternal|peito doi|aperreio peito|dor peitoral|dor torac*|dor peito|dor precord*|precordialgia|toracalgia|dor retroestern*|peito doendo|peito dolorido|dor torax|angina|dt tipica|dor anginosa",
  ],
  [
    "dor_opressiva",
    "Dor em aperto ou opressão no peito",
    "agonia peito esforco|mao fechada peito|bigorna peito|apertando peito|esmaga* peito|elefante peito|sufoco peito|dor pesada peito|peito pesado|pressionando peito|aperto peito|peito apertado|opress* peito|dor opressiva|dor aperto|dor constritiva|peso peito|queimacao peito|dor retroestern* queimacao|dor queimacao retroestern*|dor tipica|dor anginosa|angina|pressao peito",
    "dor_toracica",
  ],
  [
    "dor_pleuritica",
    "Dor que piora ao respirar",
    "dor puxa ar|dor quando puxa|pontada puxa ar|doi respirar|doi puxar ar|dor puxar ar|pontada costela|piora puxar ar|doi inspirar|dor pontada torac*|pontada peito|doi tossir|dor pleurit*|dor ventilatorio dependente|ventilatorio dependente|dor piora respir*|dor piora inspir*|dor respirar|dor inspirar|dor respirar fundo|pontada respirar|dor piora tosse|pleurodinia",
    "dor_toracica",
  ],
  [
    "dor_rasgando",
    "Dor lancinante, que rasga",
    "rasgou|rasgao|punhalada|como facada|lancinante peito|lancinante costas|dor rasgando|rasgando|dor lacerante|dor lancinante torac*|dor torac* lancinante|dor dilacerante|dor transfixante|dor facada peito|dor facada costas",
  ],
  [
    "dor_irradia_braco",
    "Dor que irradia para braço, mandíbula ou pescoço",
    "vai braco|pega braco|desce braco|corre braco|vai mandibula|pega queixo|braco esquerdo dormente|braco e doendo|sobe pescoco|desce braco esquerdo|irradia* braco*|irradia* mandibula|irradia* pescoco|irradia* mse|irradia* msd|irradia* membro superior|irradia* ombro esquerdo|dor braco esquerdo|dor peito braco|dor mandibula|irradia* queixo",
  ],
  [
    "dor_dorsal",
    "Dor nas costas (dorsal)",
    "vai costas|pega costas|passa costas|dor meio costas|varando costas|vara costas|dor costas|dor dorsal|dorsalgia|dor interescapular|irradia* dorso|irradia* costas|dor dorso|dor escapul*|costas doendo",
  ],
  [
    "dor_esforco",
    "Dor no peito ao esforço que alivia no repouso",
    "dor esforco*|dor caminhar peito|dor alivia repouso|melhora repouso|dor peito subir escada*|dor torac* esforco*",
  ],
  [
    "melhora_inclinado",
    "Piora deitado e melhora inclinado para a frente",
    "melhora inclina*|alivia inclina*|piora deita*|piora decubito|melhora sentad*|posicao antalgica sentad*",
  ],
  // Respiratório
  [
    "dispneia",
    "Falta de ar",
    "puxa ar|puxando respiracao|cansaco peito|farta de ar|falta folego|para de respirar|cansad* respirar|puxando ar|puxando folego|ar nao entra|nao puxa ar|ta cansad*|afogando|dificuldade puxar ar|respiracao dificil|respiracao curta|canseir*|falta folego|faltando ar|respirando ruim|ofegante|dispnei*|dispneic*|falta ar|sem ar|cansaco respirar|dificuldade respirar|dificuldade respiratoria|desconforto respiratorio|insuficiencia respiratoria|respirando mal|sufoca*|nao consegue respirar|nao respira bem|cansada respirar|canseira|folego curto|ar curto",
  ],
  [
    "dispneia_subita",
    "Falta de ar de início súbito",
    "falta ar do nada|falta ar de repente|faltou ar repente|falta ar nada|dispnei* subit*|falta ar subit*|falta ar repente|dispnei* repente|subit* falta ar|subit* dispnei*|repente falta ar",
    "dispneia",
  ],
  [
    "dispneia_esforco",
    "Falta de ar aos esforços",
    "cansa facil|cansa quarteirao|cansa andar|cansando poucos passos|falta ar subir|cansa pequenos esforcos|satura* anda|dispnei* esforco*|falta ar esforco*|dispnei* aos esforco*|cansaco esforco*|cansa subir|cansa andar|falta ar andar|falta ar caminhar|falta ar escada*|nyha",
    "dispneia",
  ],
  [
    "ortopneia",
    "Falta de ar ao deitar",
    "piora deitar ar|dorme sentad*|dormir sentad*|dorme cadeira|acorda sufocad*|sufoca deitar|nao aguenta deitar|3 travesseiros|2 travesseiros|ortopne*|dpn|dispnei* paroxistic*|falta ar deita*|dorme sentad*|nao consegue deitar|nao dorme deitad*|travesseiros|acorda falta ar",
    "dispneia",
  ],
  ["tosse", "Tosse", "toss*"],
  [
    "tosse_cronica",
    "Tosse há mais de 3 semanas",
    "tosse ha mes*|tosse ha semanas|tosse tempo|tosse cronica|tosse meses|tosse persistente|tossindo meses|tosse semanas",
    "tosse",
  ],
  [
    "escarro_purulento",
    "Escarro purulento",
    "catarro verde|catarro ficou verde|gosma verde|cataro*|catarro amarel*|puxando catarro|secrecao amarelada pulmao|catarro grosso|encatarrad*|escarro purulent*|escarro amarel*|escarro esverdead*|catarro amarel*|catarro verde|catarro esverdead*|expectoracao purulent*|secrecao purulenta respiratoria|tosse produtiva|catarro|expectoracao|escarro",
    "tosse",
  ],
  [
    "escarro_rosado",
    "Escarro rosado, espumoso",
    "escarro rosad*|secrecao rosad*|espuma rosad*|secrecao espumosa|escarro espumos*",
  ],
  [
    "hemoptise",
    "Sangue na tosse",
    "escarrando sangue|escarro raia*|raia* sangue|escarro risco* sangue|catarro sanguinolento|golfada sangue tosse|hemopt*|escarro sangue|tosse sangue|tossindo sangue|catarro sangue|escarro hemoptoic*|cuspindo sangue|cuspiu sangue",
  ],
  [
    "sibilos",
    "Chiado, sibilos",
    "piando|pio peito|gato peito|miado peito|sibilancia|roncos sibilos|chieira|sibil*|chiad*|chiando|broncoespasmo|peito chiando|chiado peito",
  ],
  [
    "estridor",
    "Estridor, rouquidão ou via aérea ameaçada",
    "som agudo inspirar|barulho garganta respirar|voz sumindo|estridor|estridulos*|rouquidao|rouco|rouca|voz abafada|edema glote|edema laringe|garganta fechando|fechamento garganta|voz batata quente",
  ],
  [
    "estertores",
    "Crepitações, estertores",
    "crepito*|creptacao|estertoracao|bolhas pulmao|pulmao cheio agua|agua pulmao|roncos bases|crepitacoes bibasais|estertor*|crepit* pulm*|crepitacoes|crepitantes|creptacoes|creptos|creptantes|crepito* base*|crepitacao base*|congestao pulmonar|edema pulmao|edema agudo pulmao|eap",
  ],
  [
    "mv_abolido",
    "Murmúrio abolido de um lado",
    "nao ouve pulmao|pulmao mudo|mv ausente|ausculta abolida|reducao murmurio|mv reduzido|sem murmurio|sem mv|murmurio abolid*|mv abolid*|murmurio diminuid*|mv diminuid*|murmurio reduzid*|mv reduzid*|murmurio ausente|mv ausente|ausencia murmurio|abolicao murmurio|nao ausculta pulmao",
  ],
  ["hipertimpanismo", "Hipertimpanismo no tórax", "hipertimpan*|timpanismo torax|hipersonoridade"],
  ["macicez_torax", "Macicez à percussão do tórax", "macicez|submacicez|macico percussao|egofonia"],
  ["desvio_traqueia", "Traqueia desviada", "desvio traqueia|traqueia desviada"],
  ["enfisema_subcutaneo", "Ar embaixo da pele", "enfisema subcutaneo|crepitacao subcutanea torac*"],
  [
    "esforco_respiratorio",
    "Tiragem, uso de musculatura acessória",
    "puxando costela*|costela puxando|puxando barriga respirar|afundando costela*|costela afundando|batendo asa nariz|nao fala frase*|fala picada|cansaco intenso respirar|barriga afundando respirar|retracao*|gemencia|gemendo respirar|tiragem|musculatura acessoria|esforco respiratorio|batimento asa nasal|batimento asas nariz|nao completa frase*|fala entrecortada|retracao intercostal|respiracao agonica",
  ],
  [
    "hipoxemia",
    "Saturação baixa",
    "sat caindo|sat ruim|sat baixa|dessaturou|precisando o2|dependente oxigenio|hipoxem*|dessatura*|saturando mal|saturacao baixa|saturacao caindo|queda saturacao|spo2 baixa|sato2 baixa",
  ],
  [
    "taquipneia",
    "Respiração rápida",
    "taquipne*|taquidispne*|respiracao rapida|respirando rapido|fr alta|eupneica nao",
  ],
  [
    "bradipneia",
    "Respiração lenta",
    "bradipne*|respiracao lenta|respirando devagar|depressao respiratoria|respira pouco|apneia*|hipoventila*",
  ],
  [
    "cianose",
    "Cianose",
    "boca roxa|roxo boca|labio roxo|ficou roxo|ficou roxa|unhas roxas|cianose|cianotic*|labios roxos|boca roxa|roxinho|dedos roxos",
  ],
  [
    "kussmaul",
    "Respiração de Kussmaul",
    "kussmaul|respiracao profunda rapida|respiracao acidotica",
  ],
  [
    "halito_cetonico",
    "Hálito cetônico",
    "halito cetonico|cheiro acetona|halito acetona|halito fruta",
  ],
  [
    "coriza",
    "Coriza, sintomas gripais",
    "defluxo|difluxo|difruco|nariz correndo|constipacao nariz|nariz pingando|gripou|resfriou|constipado nariz|gripad*|coriza|congestao nasal|nariz escorrendo|nariz entupido|sintomas gripais|gripe|gripad*|resfriad*|espirro*|sindrome gripal|quadro viral|obstrucao nasal",
  ],
  [
    "perda_olfato",
    "Perda de olfato ou paladar",
    "anosmia|ageusia|perda olfato|perda paladar|sem olfato|sem paladar|nao sente cheiro|nao sente gosto",
  ],
  [
    "roncos",
    "Roncos e sonolência diurna",
    "ronca alto|para respirar dormindo|cochila volante|cochila|cochilando dirigindo|ronca|roncando|roncos noturnos|roncos noite|apneia sono|sonolencia diurna",
  ],
  // Cardiovascular
  [
    "palpitacao",
    "Palpitação",
    "coracao saindo boca|batendo forte coracao|peito disparado|coracao galope|coracao batendo rapido|disparo coracao|baticum|palpita*|coracao acelerado|coracao disparado|batedeira|coracao pulando|coracao acelerou|coracao disparou",
  ],
  [
    "taquicardia",
    "Taquicardia",
    "taquicard*|taquidispne*|pulso rapido|fc alta|coracao acelerado|coracao disparado",
  ],
  [
    "bradicardia",
    "Bradicardia",
    "bradicard*|pulso lento|fc baixa|coracao lento|bavt|bloqueio atrioventricular",
  ],
  [
    "ritmo_irregular",
    "Pulso irregular",
    "batimento falhando|coracao falhando|pulso falho|descompassad*|ritmo cardiaco irregular|arritmic*|ritmo irregular|pulso irregular|irregularmente irregular|arritmi*|batimento irregular|coracao descompassado",
  ],
  [
    "hipotensao",
    "Pressão baixa ou choque",
    "pressao caiu|pressao la embaixo|pressao no chao|sem pressao|pressao despencou|hipotens*|choque circulatorio|hipotens*|pressao baixa|pa baixa|choque|chocad*|pressao inaudivel|pa inaudivel|noradrenalina|instabilidade hemodinamica|instavel hemodinamic*|hemodinamicamente instavel",
  ],
  [
    "hipertensao_grave",
    "Pressão muito alta",
    "pressao nas alturas|pressao disparou|pressao subiu muito|pressao la cima|pico hipertens*|crise hipertens*|pressao muito alta|pressao altissima|pa muito alta|emergencia hipertens*|hipertens* grave|pressao elevada|pressao alta agora|hipertenso na admissao",
  ],
  [
    "ma_perfusao",
    "Pele fria, enchimento lento",
    "suor frio|frio suado|gelad*|mao gelada|pe gelado|todo gelado|toda gelada|frio pegajoso|suado frio|suada frio|pele fria pegajosa|enchimento 4|enchimento 5|tec 4|tec 5|lentificada|rendilhad*|extremidade* fria*|pele fria|perfusao lentificad*|enchimento lento|enchimento capilar lento|tec lentificad*|tec maior|ma perfusao|mal perfundid*|pegajos*|pulso fino|pulsos finos|filiform*|maos frias|pes frios|frio sudoreico",
  ],
  [
    "sudorese",
    "Sudorese",
    "suand*|molhad* suor|ensopad*|pingando suor|suou frio|suando frio|suador*|suadeira|bicas|sudore*|suor*|suando|suado|suada|diaforese|diaforetic*",
  ],
  [
    "sincope",
    "Desmaio, síncope",
    "passamento|teve passamento|deu passamento|desfalecimento|vertigem caiu|apagou|apagao|desfaleceu|caiu duro|caiu dura|perdeu sentido|desacordou|teve desmaio|perda consciencia|sincop*|desmai*|perda subita consciencia|perda transitoria consciencia|apagou|perdeu consciencia|perdeu sentidos|caiu desacordad*",
  ],
  [
    "tontura",
    "Tontura, quase desmaio",
    "cabeca rodando leve|zonz*|tontice|vista escura|vista escurecendo|cambaleando|zoeira|avoad*|tontur*|tonto|tonta|pre sincope|presincope|lipotimia|escurecimento visual|vista escurece*|quase desmai*|cabeca leve",
  ],
  [
    "prodromo_vagal",
    "Pródromo de calor, náusea e visão turva antes do desmaio",
    "antes desmaiar calor|gatilho emocional|viu sangue|coleta sangue desmai*|depois muito tempo em pe|local quente desmai*|prodromo vagal",
  ],
  [
    "ortostase",
    "Piora ao levantar",
    "levantar cama tontura|tontura levantar|desmaio levantar|quando levantou|hipotensao ortostatica|hipotensao postural|ortostase|ortostatic*|quando levanta",
  ],
  [
    "turgencia_jugular",
    "Jugular túrgida",
    "turgencia jugular|estase jugular|jugular* turgida*|jugular* distendida*|tj|jugulares ingurgitadas",
  ],
  [
    "bulhas_abafadas",
    "Bulhas abafadas",
    "bulhas abafad*|bulhas hipofonetic*|bulhas hipofoneticas|hipofonese",
  ],
  ["pulso_paradoxal", "Pulso paradoxal", "pulso paradoxal"],
  ["atrito_pericardico", "Atrito pericárdico", "atrito pericardico|atrito"],
  ["sopro", "Sopro cardíaco", "sopro*"],
  [
    "edema_mmii",
    "Inchaço nas duas pernas",
    "perna* inchada*|canela* inchada*|pes inchando|inchando perna*|pernas inchando|inchaco dos pes|edema membros|edema 2 mmii|cacifo|edema mmii|edema membros inferiores|pernas inchadas|inchaco pernas|edema pernas|edema bilateral|pes inchados|inchaco pes|edema periferico",
  ],
  [
    "edema_unilateral",
    "Uma perna inchada ou panturrilha dolorosa",
    "batata perna|panturrilha dura|perna so inchada|perna e inchada|perna d inchada|inchou perna direita|inchou perna esquerda|perna esq inchada|perna dir inchada|perna inchou|perna mais grossa|assimetria panturrilha*|edema unilateral|edema assimetric*|perna inchada|perna direita inchada|perna esquerda inchada|panturrilha*|edema mie|edema mid|homans|empastamento|edema perna direita|edema perna esquerda|inchaco perna",
  ],
  [
    "assimetria_pulso",
    "Pulso ou pressão diferente entre os braços",
    "assimetria puls*|pulso* assimetric*|diferenca pressao bracos|diferenca pa bracos|diferenca puls*|pressao diferente bracos|pa diferente bracos|deficit pulso|assimetria pressao",
  ],
  [
    "sem_pulso",
    "Sem pulso central, parada",
    "sem pulso|ausencia pulso central|pcr|parada cardi*|parada cardiorrespiratoria|assistolia|aesp|fibrilacao ventricular|gasping|nao tem pulso|pulso ausente central",
  ],
  [
    "membro_isquemico",
    "Membro frio, pálido e sem pulso",
    "perna gelada|pe gelado sem pulso|pe branco frio|perna branca|perna palida|pe palido|perna fria palida|pe frio palido|membro frio|perna fria|pulso ausente perna|pulso ausente pe|sem pulso pedioso|pulsos pediosos ausentes|membro palido|isquemia membro|pulso pedioso ausente",
  ],
  [
    "claudicacao",
    "Dor na perna ao caminhar que alivia parado",
    "claudica*|dor perna* caminhar|dor perna* andar|dor panturrilha* caminhar|dor panturrilha* andar",
  ],
  [
    "supra_st",
    "Supra de ST no eletro",
    "ecg supra|supra anterior|supra inferior|supra st|iam supra|supra st|supradesnivel*|supra d2|supra d3|supra v1|supra v2|supra v3|supra parede|supra difuso|iamcsst|com supra|supra",
  ],
  [
    "infra_st",
    "Infra de ST ou T invertida",
    "infra st|infradesnivel*|infra v*|onda t invertida|t invertida|inversao onda t",
  ],
  [
    "supra_difuso",
    "Supra difuso com PR deprimido",
    "supra difuso|supradesnivelamento difuso|infra pr|pr deprimido",
  ],
  ["qrs_largo", "QRS largo no eletro", "qrs largo|qrs alargado|complexo largo|taqui* larga"],
  [
    "qrs_estreito_regular",
    "Taquicardia regular de QRS estreito",
    "qrs estreito|taquicardia supraventricular|tsv|taqui* regular",
  ],
  [
    "t_apiculada",
    "T apiculada no eletro",
    "t pontuda|t pontudas|t alta tenda|t gigante|t apiculad*|onda t tenda|t em tenda|ondas t apiculadas|t pontiaguda",
  ],
  [
    "bav",
    "Bloqueio atrioventricular no eletro",
    "bav|bavt|bloqueio atrioventricular|bloqueio av|mobitz",
  ],
  ["dente_de_serra", "Ondas em dente de serra", "dente serra|ondas f|flutter"],
  [
    "troponina_alta",
    "Troponina alta",
    "troponina alta|troponina elevad*|troponina positiv*|troponina aumentad*|curva troponina|tropo positiva|tropo alta",
  ],
  ["mediastino_alargado", "Mediastino alargado", "mediastino alargad*|alargamento mediastino"],
  // Geral
  [
    "febre",
    "Febre",
    "febril|febrinha|febrao|corpo pegando fogo|calafrio febre|temperatura 38|temperatura 39|tax 38|tax 39|escaldando|febr*|temperatura alta|quentura|hipertermi*|pirexia|corpo quente",
  ],
  [
    "febre_prolongada",
    "Febre há mais de 2 semanas",
    "febre semanas|febre prolongada|febre meses|febre persistente|febre origem indeterminada",
    "febre",
  ],
  [
    "febre_vespertina",
    "Febre no fim da tarde",
    "febre vespertina|febre fim tarde|febre tarde|febre noturna",
    "febre",
  ],
  [
    "calafrio",
    "Calafrio, bacteremia",
    "batendo queixo|tremend* frio|tremedeira frio|calafrios|calafrio*|tremor frio|tremedeira|bacteremia|rigor",
  ],
  ["hipotermia", "Temperatura baixa", "hipotermi*|temperatura baixa|corpo frio"],
  [
    "fadiga",
    "Cansaço, fraqueza geral",
    "morrinha|leseira|quebrantado|quebrada corpo|batendo pino|desanimad*|sem forca corpo|sem energia|derrubad*|arriad*|acabad*|cansad*|canseira|largad*|molinho|molinha|caidinho|caidinha|esmorecid*|fadiga|astenia|adinamia|cansaco|mal estar|prostra*|fraqueza|indisposicao|moleza|desanimo|corpo mole|abatid*",
  ],
  [
    "perda_peso",
    "Emagrecimento",
    "perdeu 5|perdeu 6|perdeu 7|perdeu 8|perdeu 9|perdeu 10|perdeu 12|perdeu 15|secando|emagreceu|definhando|roupa folgada|perdeu peso|perda peso|emagrec*|perda ponderal|perdeu kg|perdeu quilos|perdendo peso|caquexia|caquetic*",
  ],
  [
    "ganho_peso",
    "Ganho de peso",
    "ganhou kg|ganhou 5|ganhou 8|ganhou 10|ganhou quilos|engordando|ganho peso|ganhou peso|engordou|aumento peso",
  ],
  [
    "sudorese_noturna",
    "Suor noturno",
    "suor noite|molha lencol|molhando lencol|molha cama|acorda molhad*|suando noite|sudorese noturna|suor noturno|suores noturnos|sua noite",
  ],
  [
    "inapetencia",
    "Falta de apetite",
    "fastio|mamando pouco|sem gosto comida|perdeu apetite|sem querer comer|nao aceita comida|recusa alimentar|recusando comida|pouco apetite|nao ta comendo|mama pouco|nao mama|recusa mamar|inapeten*|anorexia|hiporexia|falta apetite|sem fome|sem apetite|nao come|nao quer comer",
  ],
  [
    "palidez",
    "Palidez",
    "branquel*|branquinh*|amarelo descorado|sem cor|descorou|pele palida|mucosas descoradas|branco cera|muito branco|muito branca|palid*|descorad*|hipocorad*|ficou branc*|branc* papel",
  ],
  [
    "ictericia",
    "Icterícia",
    "tirica|trica olho|amarelidao|amarelao|amarelon*|amarelinh*|ficou amarel*|esta amarel*|ta amarel*|pele amarel*|olho amarel*|zoio amarelo|esclera amarelada|escleras ictericas|todo amarelo|toda amarela|icteric*|ictericia|amarelad*|olhos amarelos|olho amarelo|pele amarela|amarelao",
  ],
  [
    "coluria",
    "Urina escura, cor de coca-cola",
    "xixi cor coca|cor coca|xixi cor refrigerante|xixi escuro|urina coca cola|xixi coca cola|xixi preto|xixi marrom|urina cha|xixi cor cha|mijo escuro|urina vinho|coluria|urina escura|urina coca|urina cor coca|urina marrom|urina preta|urina avermelhada escura|urina cor cha|mioglobinuria|hemoglobinuria",
  ],
  [
    "acolia",
    "Fezes claras",
    "acolia|hipocolia|fezes claras|fezes esbranquicadas|fezes massa vidraceiro",
  ],
  [
    "desidratacao",
    "Desidratação",
    "boca seca|olho fundo|sem lagrima|sem saliva|seca lingua|mucosa seca|desidrat*|mucosas secas|boca seca|turgor diminuido|olhos fundos|lingua seca",
  ],
  [
    "adenomegalia",
    "Gânglio aumentado, íngua",
    "adenomegalia*|adenopatia*|linfonodo*|linfonodomegalia*|ingua*|ganglio*|linfadenopatia",
  ],
  // Abdome
  [
    "dor_abdominal",
    "Dor na barriga",
    "dor bucho|dor pe barriga|barriga doi|incomodo barriga|dor barriga|dor abdome|dor tripa*|dor ventre|dor intestino|dor abdomen|dor abdom*|dor barriga|barriga doendo|epigastralgia|dor epigast*|dor hipocondrio*|dor estomago|dor boca estomago|dor fossa iliaca|dor mesogastr*|dor hipogastr*|dor pe barriga|dor flanco*|dor difusa abdom*|abdome agudo|abdome doloroso|dor barriga toda|dor periumbilical",
  ],
  [
    "dor_epigastrica",
    "Dor na boca do estômago",
    "dor pe peito|dor boca estomago|dor alto barriga|dor estomago|queimacao estomago|estomago queimando|estomago doi|bolo estomago|incomodo epigastr*|desconforto epigastr*|epigastralgia|dor epigast*|dor boca estomago|dor estomago|queimacao epigastr*|queimacao estomago|dor andar superior abdom*",
    "dor_abdominal",
  ],
  [
    "dor_hcd",
    "Dor no hipocôndrio direito",
    "debaixo costela direit*|dor costela direit*|dor flanco direit*|embaixo costela direita|embaixo costela direito|abaixo costela direita|dor costela direito|dor lado direito costela*|dor debaixo costela|dor hipoc direito|dor flanco direito superior|dor hipocondrio direito|dor hcd|dor qsd|dor quadrante superior direito|dor costela direita|dor figado|dor vesicula|dor lado direito superior",
    "dor_abdominal",
  ],
  [
    "dor_fid",
    "Dor na fossa ilíaca direita",
    "dor direita embaixo|dor lado direito embaixo|dor embaixo direita|dor barriga direito|dor fossa direita|dor virilha direito|pe barriga lado direito|embaixo lado direito barriga|dor fossa iliaca direita|dor fid|dor qid|dor quadrante inferior direito|dor pe barriga direita|dor lado direito barriga|dor barriga lado direito|mcburney|dor barriga direita|dor virilha direita",
    "dor_abdominal",
  ],
  [
    "dor_fie",
    "Dor na fossa ilíaca esquerda",
    "dor esquerda embaixo|dor lado esquerdo embaixo|dor embaixo esquerda|dor barriga esquerdo|embaixo lado esquerdo barriga|pe barriga lado esquerdo|dor fossa esquerda|dor fossa iliaca esquerda|dor fie|dor qie|dor quadrante inferior esquerdo|dor barriga lado esquerdo|dor lado esquerdo barriga|dor barriga esquerda",
    "dor_abdominal",
  ],
  [
    "dor_migratoria",
    "Dor que começou no umbigo e desceu para a direita",
    "migrou fossa iliaca|migrou fid|migra* fid|migra* fossa iliaca|comecou umbigo|comecou periumbilical|comecou epigastrio desceu|desceu direita|migrou lado direito|passou lado direito|desceu lado direito|umbigo lado direito|desceu fid|dor migratoria",
  ],
  [
    "dor_em_faixa",
    "Dor em faixa para as costas",
    "dor faixa|dor barra|irradia* faixa|cinturao|irradia* dorso faixa|dor epigastr* irradia* costas|dor epigastr* irradia* dorso|dor abdom* irradia* dorso|dor abdom* irradia* costas|dor barriga costas",
  ],
  [
    "dor_desproporcional",
    "Dor na barriga maior que o exame",
    "barriga mole exame|abdome mole dor|dor terrivel barriga mole|barriga mole dor|dor horrivel barriga mole|abdome flacido|desproporcional exame|dor desproporcional|desproporcional ao exame|exame pobre|abdome flacido dor intensa|dor barriga muito forte abdome flacido",
  ],
  [
    "peritonite",
    "Barriga rígida, descompressão dolorosa",
    "barriga dura|barriga pedra|barriga tabua|defesa|dor soltar|dor tirar mao|igual tabua|abdome duro|doi soltar|em tabua|db positivo|peritonit*|irritacao peritoneal|defesa abdom*|defesa involuntaria|abdome tabua|barriga dura|descompressao dolorosa|descompressao brusca|blumberg|abdome rigido|abdome em tabua|rigidez abdom*|barriga rigida|jobert",
  ],
  ["murphy", "Sinal de Murphy", "murphy"],
  [
    "pos_gordura",
    "Dor depois de comida gordurosa",
    "comida gordurosa|alimento* gorduroso*|depois fritura|apos fritura|apos gordura|comer gordura|fritura|feijoada|churrasco",
  ],
  [
    "nausea_vomito",
    "Náusea ou vômito",
    "gastura|entojo|entojad*|vomitar|botou fora|vomitando|baldeando|bota fora|embrulhad*|estomago embrulhado|golfando|enjoo|enjoad*|vomitou|gofando|nause*|vomit*|enjo*|ansia vomito|emese|nao para vomitar|nao segura nada|vomitando tudo|botando tudo fora",
  ],
  [
    "vomito_fecaloide",
    "Vômito fecaloide ou bilioso",
    "vomito* fecal*|vomito* bilios*|vomito* verde*|vomito* escuro fetido",
    "nausea_vomito",
  ],
  [
    "hematemese",
    "Vômito com sangue",
    "botou sangue boca|vomitou sangue|sangue boca vomito|vomito preto|vomito cafe|botando sangue boca|vomitando sangue|hematemes*|vomit* sangue|vomito* borra cafe|vomit* borra|borra cafe|sangue vomito|vomito* sanguinolent*|vomito* hematic*",
  ],
  [
    "melena",
    "Fezes pretas",
    "obrando preto|obrou preto|obra preto|fezes piche|coco piche|coco escuro|cagando preto|fezes graxa|fezes cor cafe|fezes preta|fezes pretas fetidas|fedorenta preta|evacuacao preta|evacuacoes escuras|melena|fezes pretas|fezes escuras|fezes negras|fezes borra cafe|coco preto|evacua* preto|fezes piche",
  ],
  [
    "hematoquezia",
    "Sangue vivo nas fezes",
    "obrando sangue|obrou sangue|obra sangue|fezes com sangue|sangue coco|coco sangue|sangue vivo reto|sangue vivo anus|sangrando anus|cagando sangue|evacuou sangue|sangue vivo evacuac*|sangue vivo|coagulos fezes|hematoquezia|enterorragia|sangue fezes|sangue vivo fezes|sangramento retal|sangramento anal|evacua* sangue|sangue vaso|sangue papel higienico|sangue evacuar|fezes sangue|sangra* reto",
  ],
  [
    "diarreia",
    "Diarreia",
    "obrando agua|obrando mole|obra mole|obrando toda hora|caganeira|desarranjo|barriga solta|piriri|dejecoes liquidas|coco mole|coco liquido|fezes agua|evacuando agua|indo banheiro toda hora agua|evacuac* aquosa*|diarre*|fezes liquidas|evacuacoes liquidas|disenteria|intestino solto|fezes amolecidas|caganeira|soltura",
  ],
  [
    "diarreia_sangue",
    "Diarreia com sangue ou muco",
    "diarre* sangue|diarre* sanguinolent*|disenteria|diarre* muco|fezes muco sangue",
    "diarreia",
  ],
  [
    "constipacao",
    "Constipação",
    "sem obrar|nao obra|obrar duro|obra duro|nao faz coco|coco duro|coco ressecado|dificuldade evacuar|dias sem evacuar|sem evacuar|faz forca evacuar|bolinha fezes|constipa*|obstipa*|intestino preso|prisao ventre|fezes duras|fezes endurecidas|ressecad*|nao evacua dias",
  ],
  [
    "parada_eliminacao",
    "Parou de eliminar gases e fezes",
    "no nas tripas|sem obrar nem peidar|nao obra nem|nao obra gases|nao solta gas|nao peida|sem peidar|nao solta vento|nem gases|sem soltar gases|sem gases|nao passa gas|parada eliminacao|parou eliminar|nao elimina gases|nao elimina flatos|nao solta pum|parada flatos|nao evacua nem elimina|sem eliminar gases|sem eliminar flatos|sem evacuar eliminar|parada evacuacao|sem flatos|nao evacua gases|nao evacua|nao solta gases",
  ],
  [
    "distensao",
    "Barriga estufada",
    "barriga alta|barriga cheia gases|barriga tambor|estufad*|inchando barriga|barriga crescida|barriga enorme|distens* abdom*|abdome distendido|barriga inchada|barriga estufada|abdome globoso|estufamento|distendid*|distensao|barriga crescendo",
  ],
  [
    "ascite",
    "Água na barriga, ascite",
    "barriga crescendo cirro*|barriga cheia liquido|barriga agua|liquido barriga|semicirculo skoda|ascit*|barriga dagua|barriga d agua|aumento volume abdom*|piparote|macicez movel|liquido livre abdome",
  ],
  [
    "hepatomegalia",
    "Fígado aumentado",
    "hepatomegalia|figado aumentado|hepatoesplenomegalia|hepatimetria aumentada|figado palpavel",
  ],
  [
    "esplenomegalia",
    "Baço aumentado",
    "esplenomegalia|baco aumentado|baco palpavel|hepatoesplenomegalia|traube ocupado",
  ],
  [
    "massa_abdominal",
    "Massa na barriga",
    "massa abdom*|massa palpavel|plastrao|massa pulsatil|tumoracao abdom*",
  ],
  [
    "massa_pulsatil",
    "Massa abdominal pulsátil",
    "massa pulsatil|aneurisma aorta abdominal|aaa roto",
    "massa_abdominal",
  ],
  [
    "disfagia",
    "Dificuldade de engolir",
    "engasga|engasga sopa|engasga agua|engasga comida|nao engole|comida para peito|entala|entalo|engasgando|dificuldade engolir|comida nao desce|disfagia|dificuldade engolir|dificuldade deglut*|engasg*|nao consegue engolir|entalad*|sialorreia dificuldade",
  ],
  [
    "pirose",
    "Azia, refluxo",
    "gastura estomago|quentura estomago|queimor peito|queimacao sobe|sobe garganta|gosto azedo|azedo boca|volta comida|queima peito comer|golfa acido|acido garganta|piora deitado comer|gosto amargo|queimor|pirose|azia|refluxo|regurgita*|queimacao subindo|queimacao retroestern*",
  ],
  ["tenesmo", "Tenesmo", "tenesmo|vontade evacuar toda hora"],
  [
    "prurido_anal",
    "Coceira ou dor anal",
    "prurido anal|coceira anus|coceira anal|dor anal|hemorroid*|caroco anus|nodulo anal|mamilo hemorroid*",
  ],
  [
    "niveis_hidroaereos",
    "Níveis hidroaéreos no raio X",
    "niveis hidroaereos|nivel hidroaereo|empilhamento moedas|distensao alcas|alcas distendidas",
  ],
  [
    "pneumoperitonio",
    "Ar livre no abdome",
    "ar embaixo diafragma|ar abaixo diafragma|ar sob diafragma|ar cupula|pneumoperitonio|ar livre|ar subdiafragmatico",
  ],
  // Neurológico
  [
    "cefaleia",
    "Dor de cabeça",
    "cabeca doi|dor cachola|dor testa|dor cabeca|cabeca explodindo|dor na cabeca|cefale*|dor cabeca|cabeca doendo|enxaqueca|migranea|dor nuca|dor holocraniana",
  ],
  [
    "cefaleia_subita",
    "Pior dor de cabeça da vida, súbita",
    "pior vida dor|pior dor vida|dor cabeca pior vida|cefale* pior vida|nunca teve igual|nunca senti igual|dor cabeca absurda|pancada cabeca repente|estourou cabeca|estalo cabeca|dor cabeca maxima|pior dor|martelada cabeca|cefale* subit*|pior dor cabeca|pior cefale*|pior dor vida|cefale* trovoada|thunderclap|dor cabeca subit*|dor cabeca explosiva|cefale* explosiva|subit* cefale*|dor cabeca repente|subit* dor cabeca",
    "cefaleia",
  ],
  [
    "cefaleia_pulsatil",
    "Dor de cabeça pulsátil, de um lado",
    "cabeca latejando|latejando|meia cabeca|dor lado cabeca|pulsa cabeca|cefale* pulsatil|dor cabeca latej*|dor cabeca pulsatil|cefale* unilateral|dor cabeca lado|hemicrania|cefale* latej*|enxaqueca|migranea|latejante",
    "cefaleia",
  ],
  [
    "cefaleia_orbitaria",
    "Dor em volta de um olho com lacrimejamento",
    "dor periorbit*|dor orbit*|dor olho lacrimej*|cefale* salvas|lacrimejamento unilateral|dor atras olho lacrimej*|dor retroorbit* unilateral",
    "cefaleia",
  ],
  [
    "cefaleia_temporal",
    "Dor na têmpora ou claudicação de mandíbula",
    "dor fronte|cefale* temporal|dor tempora*|claudicacao mandibula|dor mastigar|arteria temporal|dor couro cabeludo",
    "cefaleia",
  ],
  [
    "cefaleia_tensional",
    "Dor de cabeça em aperto, dos dois lados",
    "cefale* aperto|cefale* faixa|dor cabeca aperto|cefale* tensional|dor cabeca pressao|cefale* bilateral|dor cabeca faixa|cefale* pressao",
    "cefaleia",
  ],
  [
    "dor_retroorbitaria",
    "Dor atrás dos olhos",
    "dor retro orbit*|dor retroorbit*|dor atras olho*|dor retroocular|dor fundo olho*",
  ],
  [
    "rebaixamento",
    "Rebaixamento de consciência",
    "dorme de dia|dormindo direto|sonolent*|dormindo muito|so dorme|dificil acordar|nao abre olho*|molinho nao responde|apagad*|desmaiado nao acorda|nao interage|pouco responsivo|gemente so|ecg 8|sem responder|so abre olhos|chamado abre|inconscient*|mole nao responde|rebaixa*|coma|comatos*|sonolen*|torpor*|inconsciente|irresponsiv*|desacordad*|nao responde|nao acorda|letarg*|rnc|obnubila*|dificil acordar|arresponsiv*|glasgow baixo|hipoativ*|nao desperta",
  ],
  [
    "confusao",
    "Confusão mental",
    "abestalhad*|aluad*|abirobad*|leso|lesa|lele|abilolad*|xinga familia|troca dia noite|trocando dia noite|falando bobagem|falando besteira|trocando palavras|caducando|nao diz coisa coisa|nao sabe onde esta|atordoad*|troca nome*|nao conhece filh*|falando nada ver|delirando|abobalhad*|esquisito|confus*|desorienta*|delirium|falando coisas sem sentido|fala desconexa|nao fala coisa coisa|alteracao mental|alteracao estado mental|alteracao comportamento|desconexo|nao reconhece familia*|encefalopat*|fala nada nada|esquisit*",
  ],
  [
    "agitacao",
    "Agitação",
    "avexad*|farnesim|xinga|tirando roupa|arrancando acesso|nao para quieto|quebrando tudo|xingando|gritando|batendo todos|precisou conter|agitad*|agita*|agressiv*|inquiet*|combativ*|violent*|irritad*",
  ],
  [
    "convulsao",
    "Convulsão",
    "se batendo todo|batendo todo|deu ataque epileptico|agonia espumando|batendo ha|ataque epilepsia|deu ataque|teve ataque|se debateu|se bateu todo|se tremeu toda|se tremeu todo|virou olho tremendo|mordeu lingua|babou espumou|espuma boca|crise tonico|tremores corpo todo inconsciente|convulsionou|abalos corpo|convuls*|crise epilep*|crise tonico*|tonico clonic*|ctcg|abalos|se debatendo|debateu|crise convulsiva|crise ausencia",
  ],
  [
    "convulsao_prolongada",
    "Convulsão que não para ou sem recobrar a consciência",
    "batendo sem parar|nao voltou crise|nao recuperou crises|batendo ha min*|nao voltou entre uma outra|ainda convulsionando|sem parar convuls*|segue convulsionando|convulsionando agora|crise 2 ampolas|crise nao cede|3 crises seguidas|varias crises seguidas|crises seguidas nao acorda|convulsionando desde|convuls* nao para|convulsionando ainda|crise mais 5 minutos|crise 10 minutos|crises repetidas sem recuperar|crises subentrantes|estado mal|status epilepticus|convulsionando ha|convuls* sem recuperar|convuls* sem recobrar|varias convuls*|convuls* seguidas",
    "convulsao",
  ],
  [
    "deficit_focal",
    "Fraqueza ou dormência de um lado do corpo",
    "braco esquecido|perna esquecida|braco esquerdo esquecido|braco direito esquecido|lado esquecido|estupor lado|deu estupor|deu ramo|esquecimento braco|lado esquerdo fraco|lado direito fraco|direito nao mexe|esquerdo nao mexe|lado morto|braco morto|braco mole|perna mole|lado mole|lado paralisado|braco paralisado|puxando perna|arrastando perna|braco e fraco|braco d fraco|braco esquerdo fraco|braco direito fraco|perna e fraca|perna d fraca|esqueceu braco|lado dormente|fraqueza mao|braco sem forca|perna sem forca|deixou cair xicara|caindo lado|bracos nao levanta|metade corpo|lado corpo|hemipares*|hemipleg*|deficit focal|deficit motor|deficit neurologico|deficit neurologico focal|fraqueza lado|braco fraco|fraqueza braco|fraqueza perna direita|fraqueza perna esquerda|perdeu forca|perda forca|nao mexe braco|nao mexe perna|nao mexe lado|lado esquerdo parado|lado direito parado|lado direito fraco|lado esquerdo fraco|dimidio|paralisia lado|paralisou lado|sinal localizatorio|dormencia lado|braco caido|monoparesia|perda forca braco|hemicorpo",
  ],
  [
    "fala_alterada",
    "Fala enrolada ou não fala",
    "fala embolada|fala mole|fala pastosa|falando enrolado|voz pastosa|nao sai palavra|fala engrolada|falando embolado|nao fala mais|sem falar|perdeu fala|fala lenta|afasi*|disartri*|fala enrolada|fala arrastada|fala embolada|dificuldade falar|nao consegue falar|parou falar|boca mole|disfasi*|lingua enrolada",
  ],
  [
    "desvio_rima",
    "Boca torta",
    "boca troncha|cara troncha|troncha|rosto troncho|boca torto|boca puxada|boca repuxada|boca caida|rosto caido|metade rosto|metade rosto parado|rosto puxado|canto boca caido|sorriso torto|boca entortou|entortou boca|desvio rima|boca torta|rima desviada|desvio comissura|paralisia facial|assimetria face|rosto torto|face torta|assimetria facial",
  ],
  [
    "facial_periferica",
    "Não fecha o olho nem franze a testa do mesmo lado",
    "nao fecha olho|nao enruga testa|nao levanta sobrancelha|testa parada|olho nao fecha|olho aberto dorme|nem enruga testa|nao fecha olho|nao franze testa|paralisia facial periferica|lagoftalmo|bell|nao consegue fechar olho|olho nao fecha",
    "desvio_rima",
  ],
  [
    "deficit_transitorio",
    "Déficit que passou sozinho",
    "voltou normal|depois normal|passou tudo|ficou normal|agora normal|voltou falar|melhorou sozinh*|resolucao completa|recuperou forca|passou completamente|resolveu sozinh*|ja recuperad*|passou sozinh*|deficit transitorio|recuperacao completa|durou 10 minutos|durou 15 minutos|durou 20 minutos|durou 30 minutos|durou minutos|reverteu",
  ],
  [
    "vertigem",
    "Vertigem, tudo rodando",
    "tudo roda|roda quando vira|roda virar|virando cama roda|cama roda|mundo roda|mundo rodando|quarto rodando|casa rodando|tudo girando|cabeca girando|teto girando|girando|roda tudo|vertig*|tudo rodando|tontura rotatoria|labirintite",
  ],
  [
    "ataxia",
    "Desequilíbrio, marcha alterada",
    "nao para em pe sozinho|nao fica pe sozinho|nem sentado|nem pe nem sentad*|nao para pe nem|cambalea*|nao fica pe|andando torto|caindo andar|parece bebado|anda base alargada|sem equilibrio|perde equilibrio|nao senta sozinho|ataxi*|desequilibri*|marcha instavel|nao consegue andar|marcha alterada|incoordenacao|dismetria|andar bebado|marcha ebriosa",
  ],
  ["nistagmo", "Nistagmo", "nistagmo"],
  [
    "diplopia",
    "Visão dupla ou olho que não mexe",
    "ve dois|vendo duplo|duas imagens|olho torto|olhos desalinhados|olho nao acompanha|olho parado|diplopi*|visao dupla|vendo dobrado|oftalmopleg*|oftalmopares*|estrabismo|olho nao mexe|paralisia olhar|oftalmoparesia",
  ],
  [
    "ptose",
    "Pálpebra caída",
    "olho fechando|palpebra pesada|olhos caidos|cara sono cobra|olho nao abre|palpebra baixando|palpebras pesadas|ptose|palpebra* caida*|olho caido|palpebra* caindo|semiptose|fascies miastenica|facies miastenica|facies neurotoxica",
  ],
  [
    "perda_visual",
    "Perda de visão",
    "vista sumiu|vista apagou|vista escureceu olho|perdeu vista|perdeu visao|nao ta enxergando|enxergando nada|perda visao|perda visual|cego|cegueira|amaurose|parou enxergar|nao enxerga|baixa acuidade visual",
    "alteracao_visual",
  ],
  [
    "visao_turva",
    "Visão turva, escotomas",
    "vista nublada|vista ruim|vista embaralhada|vendo estrelinh*|estrelinh*|vendo pontinhos|vista escura brilhos|moscas brilhantes|visao turva|visao borrada|vista embacada|visao embacada|escotoma*|turvacao visual|vista turva|pontos brilhantes|pontinhos brilhantes|enxergando estrelas",
    "alteracao_visual",
  ],
  [
    "fotofobia",
    "Incômodo com luz",
    "claridade incomoda|nao suporta luz|quarto escuro|incomoda luz|claridade|barulho incomoda|piora claridade|fotofob*|incomodo luz|luz incomoda|fonofob*|piora luz",
  ],
  [
    "rigidez_nuca",
    "Rigidez de nuca",
    "pescoco duro|nuca dura|nao dobra pescoco|pescoco travado|nao encosta queixo peito|nuca travada|dor dobrar pescoco|rigidez nuca|nuca rigida|sinais meningeos|sinal meningeo|kernig|brudzinski|pescoco duro|irritacao meningea|meningismo|nao encosta queixo",
  ],
  ["papiledema", "Papiledema", "papiledema|edema papila"],
  ["aura", "Aura", "aura"],
  [
    "fraqueza_ascendente",
    "Fraqueza que sobe das pernas",
    "comecou pes subiu|fraqueza subiu|subindo pernas|pernas depois bracos|vem subindo|comecou perna subiu|fraqueza ascendente|paralisia ascendente|fraqueza pernas subindo|fraqueza comecou pernas|fraqueza comecou pes|fraqueza subindo|perda forca pernas subindo|formigamento pes subindo|dormencia pes subindo|fraqueza progressiva pernas",
  ],
  [
    "fraqueza_pernas",
    "Fraqueza nas duas pernas",
    "pernas bambas|perna* bamba*|pernas nao sustentam|nao levanta cama pernas|nao fica pe pernas|pernas falhando|pernas pesadas|pernas moles|parapares*|parapleg*|fraqueza pernas|pernas fracas|fraqueza mmii|fraqueza membros inferiores|perda forca pernas|nao mexe pernas|tetrapares*|perda forca mmii|pernas nao obedecem|parou andar",
  ],
  [
    "fraqueza_flutuante",
    "Fraqueza que piora no fim do dia ou com esforço",
    "piora tarde|fim tarde piora|cansa falar|melhora descansar|piora decorrer dia|pior noite melhora manha|fraqueza flutuante|piora fim dia|fadigabilidade|fraqueza piora noite|melhora repouso fraqueza|piora final dia|cansa mastigar",
  ],
  [
    "fraqueza_proximal",
    "Dificuldade de levantar os braços ou da cadeira",
    "nao levanta braco pentear|nao penteia cabelo|nao sobe degrau|nao levanta vaso|levanta braco pentear|fraqueza proximal|dificuldade levantar cadeira|dificuldade pentear|fraqueza cintura|nao levanta cadeira",
  ],
  [
    "fraqueza_muscular",
    "Fraqueza muscular difusa",
    "fraqueza muscular|fraqueza generalizada|fraqueza difusa|musculos fracos|paralisia flacida",
  ],
  [
    "nivel_sensitivo",
    "Nível sensitivo",
    "nao sente pernas|nao sente cintura baixo|dormente cintura baixo|dormencia genital|dormencia sela|insensivel baixo|dormencia perineo|nao sente umbigo baixo|nivel sensitivo|anestesia sela|dormencia barriga baixo|perda sensibilidade abaixo|sem sensibilidade pernas",
  ],
  [
    "arreflexia",
    "Reflexos abolidos",
    "reflexo sumiu|reflexos sumiram|reflexo ausente|sem reflexo*|reflexo nao sai|reflexos nao obtidos|arreflex*|reflexos abolidos|hiporreflex*|reflexos ausentes|reflexos diminuidos",
  ],
  [
    "hiperreflexia",
    "Hiperreflexia, clônus",
    "hiperreflex*|clonus|reflexos exaltados|reflexos vivos|mioclon*|babinski",
  ],
  [
    "parestesia",
    "Formigamento",
    "formiga*|formigando|dormente*|agulhadas|choquinhos|adormecid*|parestesi*|formigamento|dormencia|formigando|hipoestesia",
  ],
  [
    "tetania",
    "Cãibras, tetania, espasmo de mãos",
    "maos travadas|dedos travados|mao fechada travada|mao entortou|dedos encurvados|boca formigando|labios dormentes|dormencia labios|repuxando mao*|tetania|caibra*|espasmo* carpo*|chvostek|trousseau|mao parteiro|parestesia perioral|formigamento boca|formigamento labios|formigamento perioral",
  ],
  [
    "tremor",
    "Tremor",
    "tremendo|treme|tremendo maos|tremedeira maos|tremor fino|maos tremulas|tremor*|tremend*|tremul*",
  ],
  ["asterixis", "Flapping", "asterix*|flapping"],
  [
    "rigidez_muscular",
    "Rigidez muscular",
    "corpo rigido|membros rigidos|muito rigido|muito rigida|esta rigido|rigidez|duro feito pau|corpo duro|corpo travado|enrijecid*|todo travado|endurecid* corpo|rigidez muscular|rigidez generalizada|cano chumbo|roda denteada|hipertonia|corpo rigido|todo duro|toda dura|rigidez membros",
  ],
  [
    "trismo",
    "Trismo",
    "queixo travado|queixo duro|nao abre boca|sorriso estranho travado|maxilar travado|trismo|boca travada|nao abre boca|mandibula travada|dificuldade abrir boca|riso sardonico|nao consegue abrir boca",
  ],
  [
    "espasmos",
    "Espasmos, opistótono",
    "contracoes corpo barulho|repuxando corpo|corpo arqueando|arqueando costas|costas arqueadas|contratura barulho|espasmo toque|espasmo* muscular*|opistotono|contratura* generalizada*|contratura* muscular*|espasmo* dorso|espasmo* barulho|espasmos",
  ],
  [
    "distonia",
    "Pescoço ou olhos virados, contratura após remédio",
    "pescoco virou lado|olho virando cima|olhos virados cima|lingua torta fora|repuxo pescoco|distonia|torcicolo|crise oculogira|olhos virados|pescoco torto|lingua para fora|protrusao lingua",
  ],
  [
    "miose",
    "Pupila em ponta de alfinete",
    "pupila fechadinha|pupila ponta alfinete|pupila pontinha|pupilas miudas|pupila miotica|pupila contraida|pupila minuscula|miose|mioticas|miotica|pupila* puntiforme*|pupila* pequena*|cabeca alfinete|pupila* fechada*",
  ],
  [
    "midriase",
    "Pupilas dilatadas",
    "pupila aberta|pupilao|pupila grande|pupilas enormes|pupilas dilat*|pupila dilatad*|midriase|midriatic*|pupila* dilatada*|pupilas grandes",
  ],
  ["anisocoria", "Pupilas diferentes", "anisocor*|pupila* diferente*|pupila* assimetrica*"],
  [
    "alucinacao",
    "Alucinação ou delírio",
    "vendo gente|vendo aranha|vendo insetos|escutando vozes|ve bicho|ouve voz|vozes cabeca|acha perseguido|perseguid*|estao perseguindo|querem matar|chip cabeca|conversa sozinh*|alucina*|ouvindo vozes|ouve vozes|vendo bichos|vendo coisas|delirio|delirante|persecutori*|escuta vozes|mania perseguicao|fala sozinh*|vendo bicho",
  ],
  [
    "incontinencia",
    "Perdeu o controle da urina ou das fezes",
    "incontinencia|liberacao esfincter*|urinou roupa|perda controle esfincter*|disfuncao esfincteriana|perdeu urina|fez xixi roupa|perda controle urina",
  ],
  [
    "amnesia",
    "Esquecimento, perda de memória",
    "amnesia|esquecimento|perda memoria|memoria ruim|esquecid*",
  ],
  // Pele e mucosa
  [
    "urticaria",
    "Urticária, placas que coçam",
    "polaca*|empolad*|calombo* pele|calombos|inchacos cocam|placas alergicas|vergoes|manchas alto relevo|grosseirao|caroco* pele coca*|urticari*|placas pruriginosas|vergoes|vergao|empolad*|placas vermelhas cocam|placas cocando|empolou|vermelhao corpo coceira",
  ],
  [
    "angioedema",
    "Inchaço de lábio, língua ou pálpebra",
    "beico inchado|beicao|labio inchou|olho inchou|cara inchada|boca inchou|lingua grossa|boca inchando|olhos inchados|lingua crescendo|angioedema|edema labi*|labio* inchado*|lingua inchada|edema lingua|edema palpebra*|olho* inchado*|inchaco boca|inchaco labio*|edema bipalpebral|rosto inchado|inchaco rosto|edema face|boca inchada",
  ],
  [
    "prurido",
    "Coceira",
    "cocando|comichao|coca tudo|cocando corpo|prurid*|coceira|cocar|coca muito|cocam",
  ],
  [
    "prurido_noturno",
    "Coceira pior à noite, com outros da casa",
    "curuba|sarna|coca noite familia|bolinhas dedos|carocos dedos|lesoes dedos|tuneis dedos|prurido noturno|coceira noite|coca noite|piora noite coceira|familia cocando|casa cocando|contactantes prurido|coceira noturna|coca madrugada",
    "prurido",
  ],
  [
    "exantema",
    "Manchas vermelhas no corpo",
    "ficou empolado|corpo todo vermelho|pintadinho|pintinhas|pintas|corpo pintado|carocinhos|bolinhas corpo|corpo empolado vermelho|manchinhas|vermelhidao pele|manchas avermelhadas|grosseiro|pele vermelha corpo|exantema*|rash|manchas vermelhas|manchas corpo|manchas pele|eritema difuso|erupcao*|vermelhidao corpo|pintas vermelhas|bolinhas vermelhas",
  ],
  [
    "petequias",
    "Petéquias ou púrpura",
    "pintinhas roxas|pontinhos vermelhos|pontinhos roxos|bolinhas roxas|manchas roxas nao somem|manchas roxas|pintas roxas|vitropressao|petequi*|purpur*|pontos vermelhos nao somem|manchas roxas perna*|sufusoes",
  ],
  [
    "equimoses",
    "Manchas roxas, hematoma fácil",
    "roxo* corpo|roxos perna*|mancha roxa|cheio roxos|fica roxo toa|roxos aparecendo|roxo sem bater|equimose*|hematoma*|roxos corpo|roxo corpo",
  ],
  [
    "sangramento_mucosa",
    "Sangramento de gengiva ou nariz",
    "gengiva sangra*|sangue gengiva|sangue escovar|boca sangrando|sangra escovar|gengivorragia|sangramento gengiv*|sangra* gengiv*|sangramento mucos*|sangramento nasal|epistax*|sangra* nariz|gengiva sangrando",
  ],
  [
    "epistaxe",
    "Sangramento pelo nariz",
    "nariz sangra*|sangue escorrendo nariz|sangue narina*|hemorragia nasal|epistax*|sangramento nasal|sangra* nariz|nariz sangrando|sangue nariz",
    "sangramento_mucosa",
  ],
  [
    "sangramento_difuso",
    "Sangramento em vários lugares",
    "sangrando tudo|sangra todo lugar|sangrando acesso|sangue nao coagula|sangrando todos lugares|sangra furo agulha|sangramento difuso|sangra* varios lugares|sangramento sitios puncao|sangramento puncao|sangra* acesso|discrasia|coagulopatia|sangramento multiplos",
  ],
  [
    "eritema_local",
    "Pele vermelha, quente e dolorosa",
    "vermelh* inchad*|perna vermelha|perna quente|area vermelha quente|vermelhidao subindo|vermelhidao quente|pele quente vermelha|vermelhao perna|pe vermelho|braco vermelho quente|eritema local*|vermelhidao perna|hiperemia perna|perna vermelha|placa vermelha quente|vermelh* quente|calor rubor|sinais flogisticos|celulite|erisipela|pele vermelha quente|eritema quente|placa eritematosa|hiperemia calor|pe vermelho inchado|perna vermelha quente",
  ],
  [
    "borda_nitida",
    "Placa vermelha de borda nítida",
    "borda* nitida*|borda* elevada*|bem delimitad*",
  ],
  [
    "bolhas_necrose",
    "Bolhas, necrose ou pele roxa",
    "pele roxa bolha*|pele descolando|pele soltando|pele morrendo|pele arroxeada|area roxa|roxo escuro pele|mancha escura crescendo|bolha*|necros*|pele roxa|pele escura|flictena*|gangrena|area enegrecida|pele preta|bolhas hemorragicas",
  ],
  [
    "dor_pele_desproporcional",
    "Dor na pele muito maior que a lesão",
    "dor absurda perna|doi demais mal encosta|nao deixa encostar perna|grita dor perna|dor maior que lesao|dor muito maior que|dor desproporcional lesao|dor desproporcional pele|dor desproporcional ferida|dor insuportavel perna vermelha|dor intensa desproporcional|dor muito maior lesao|dor desproporcional",
  ],
  [
    "crepitacao_pele",
    "Crepitação na pele",
    "crepitacao pele|crepitacao subcutanea|gas subcutaneo|crepitacao local|gas partes moles",
  ],
  [
    "pus",
    "Pus, caroço com flutuação",
    "purulent*|saindo pus|carocao pus|tumor pus|bola pus|cabeca prego|materia saindo|abscesso*|pus|flutuacao|furuncul*|secrecao purulenta|carnegao|ponto flutuacao|supurac*",
  ],
  [
    "vesiculas_dermatomo",
    "Bolhinhas em faixa, de um lado",
    "bolhinhas costela|bolinhas agua lado|cobrero|faixa costas peito bolh*|bolhas lado tronco|bolinhas faixa|vesicula* dermatomo|dermatomo|vesicula* faixa|bolhinhas faixa|cobreiro|zoster|vesicula* unilateral*|bolhinhas lado|vesicula* torax lado",
    "vesiculas",
  ],
  [
    "vesiculas",
    "Bolhinhas agrupadas",
    "bolinhas agua|bolhinhas|empolinhas agua|bolinha* liquido|vesicula*|bolhinha*|bolinhas agua|herpes",
  ],
  [
    "crosta_melicerica",
    "Crosta cor de mel",
    "crosta* melicerica*|crosta* mel|crosta* amarelada*|crostas",
  ],
  [
    "lesao_anular",
    "Mancha em anel que descama",
    "impinge|lesao anular|borda descamativa|circinada|impingem|lesao arredondada descama*|descamativ*",
  ],
  [
    "mancha_clara",
    "Manchas claras na pele",
    "mancha* clara*|hipocromic*|pano branco|manchas brancas",
  ],
  [
    "pele_seca_dobras",
    "Pele seca com coceira nas dobras",
    "dobras|flexuras|pele seca coceira|eczema|xerose|fossa cubital|fossa poplitea",
  ],
  ["hiperpigmentacao", "Pele escurecida", "hiperpigment*|pele escurecida|escurecimento pele"],
  ["livedo", "Livedo, moteado", "livedo|moteado|moteamento|marmorea|rendilhado"],
  ["rash_malar", "Mancha em asa de borboleta", "rash malar|asa borboleta|fotossensib*"],
  [
    "ulcera_oral",
    "Ferida ou placa na boca",
    "ulcera* ora*|afta*|ferida boca|placa* branca* boca|monilia|candidiase oral|lesao boca|sapinho",
  ],
  [
    "ulcera_pe",
    "Ferida no pé",
    "ferida pe|ulcera pe|lesao pe|ulcera plantar|pe diabetico|ulcera halux|ferida dedo pe|ulcera dedo|ferida halux",
  ],
  [
    "ferida_operatoria",
    "Ferida operatória com secreção",
    "ferida operatoria|incisao|cicatriz cirurgica|sitio cirurgico",
  ],
  [
    "conjuntivite",
    "Olho vermelho",
    "conjuntiv*|olho vermelho|olhos vermelhos|secrecao ocular|sufusao conjuntival|hiperemia conjuntival|hiperemia ocular|olho grudado",
  ],
  // Urinário e genital
  [
    "disuria",
    "Ardência para urinar",
    "queimando urina|queimor urina|agonia urinar|dor verter agua|arde mijar|ardor xixi|queima xixi|dor mijar|ardencia xixi|xixi arde|xixi queima|ardencia|doi xixi|xixi doendo|mijo ardendo|disurica|disuri*|ardencia urinar|ardor urinar|dor urinar|ardencia miccional|queima urinar|arde urinar|queimacao urinar|ardencia fazer xixi|sintomas urinarios",
  ],
  [
    "polaciuria",
    "Vai ao banheiro toda hora",
    "verter agua toda hora|toda hora urina|mija toda hora|banheiro toda hora|vontade urinar toda hora|pinga xixi|urina gotinhas|pouquinho xixi|xixi pouquinho|urinando pouquinho|polaciuri*|urgencia miccional|urina toda hora|urinando toda hora|xixi toda hora|urgencia urinaria|urina pouco varias vezes",
  ],
  [
    "hematuria",
    "Sangue na urina",
    "xixi vermelho|xixi sangue|mijo sangue|mijando sangue|urina rosada|urina cor carne|hematuri*|sangue urina|urina sangue|urina vermelha|urinando sangue|urina avermelhada",
  ],
  [
    "oliguria",
    "Urina pouco ou parou de urinar",
    "nao verte agua|nao faz xixi|sem fazer xixi|xixi pouco|sem mijar|mija pouco|urina quase nada|fralda seca|quase nao urina|nao mija|sem xixi|diurese ruim|oliguri*|anuri*|diurese diminuida|diurese baixa|parou urinar|urina pouco|urinando pouco|sem urinar|sem diurese|nao urina|queda diurese|debito urinario baixo|pouca urina",
  ],
  [
    "retencao_urinaria",
    "Não consegue urinar, bexiga cheia",
    "nao consegue mijar|xixi nao sai|urina presa|bexiga estourando|travou urina|nao consegue fazer xixi|retencao urinaria|bexigoma|nao consegue urinar|bexiga cheia|jato fraco|bexiga palpavel|globo vesical",
  ],
  [
    "poliuria",
    "Urina demais",
    "mija muito|xixi muito|urina litros|urina demais|mijando demais|urinando demais|urinando bastante|xixi demais|poliuri*|urina muito|urinando muito|muita urina|diurese aumentada",
  ],
  [
    "polidipsia",
    "Muita sede",
    "bebe agua demais|agua toda hora|seca boca sede|sedent*|muita sede|bebendo agua demais|polidips*|muita sede|sede intensa|sede excessiva|bebendo muita agua|sede",
  ],
  ["urina_espumosa", "Urina espumosa", "urina espum*|proteinuria|espuma urina"],
  [
    "anasarca",
    "Inchaço no corpo todo",
    "todo inchado|toda inchada|inchou toda|inchou todo|corpo todo inchado|cara inchada manha|inchada inteira|anasarca|edema generalizado|inchaco corpo|edema periorbit*|inchad* todo|corpo inchado",
  ],
  [
    "dor_lombar",
    "Dor lombar",
    "dor nos quartos|dor vazio|dor pa costela baixo|dor quartos|dor espinhaco baixo|dor cadeira|dor descadeirado|travou coluna|travou costas|travou lombar|dor nas cadeiras|dor pe costas|dor lombar|lombalgia|dor rim|dor rins|dor flanco*|dor cadeiras|lombociatalgia|dor lumbar",
  ],
  [
    "colica_flanco",
    "Cólica no flanco que desce para a virilha",
    "desce testiculo|desce saco|desce pro testiculo|costas desce testiculo|dor rim desce|dor lado desce virilha|se contorcendo dor lado|dor flanco virilha|nao acha posicao|nao fica quieto dor|rolando dor|dor vai saco|dor lombar vai virilha|dor vai virilha|dor costas desce virilha|cadeira desce virilha|colica rim|colica nefretica|colica renal|colica flanco|dor flanco irradia*|dor lombar irradia* virilha|irradia* virilha|desce virilha|dor desce virilha|irradia* testiculo|irradia* fossa iliaca|dor lombar colica|colica lombar|dor lombar irradia* fossa|irradia* bolsa escrotal|irradia* pelve|irradia* regiao inguinal|nao acha posicao",
    "dor_lombar",
  ],
  [
    "giordano",
    "Giordano positivo",
    "giordano|punho percussao|dor angulo costovertebral|ppl positiva",
  ],
  [
    "dor_perna_ciatica",
    "Dor que desce pela perna",
    "desce bunda|desce coxa|dor bunda perna|choqueeletrico perna|desce pe dor costas|vai ate pe|ciatic*|irradia* perna|dor desce perna|lasegue|irradia* membro inferior",
  ],
  [
    "dor_testicular",
    "Dor no testículo",
    "dor subita ovo|dor num ovo|ovo alto|ovo duro|testiculo subido|testiculo alto|testiculo duro|dor ovo|ovo inchado|saco inchado|dor grao|grao inchado|dor no saco|testiculo dolorido|bago|dor testic*|dor escrot*|testiculo inchado|dor saco|escroto agudo|dor bolsa escrotal|testiculo doendo|edema escrotal",
  ],
  [
    "dor_perineal",
    "Dor no períneo",
    "dor perine*|dor perineo|prostata dolorosa|toque retal doloroso",
  ],
  [
    "dor_pelvica",
    "Dor no pé da barriga (pélvica)",
    "dor pelvica|dor pe barriga|dor baixo ventre|dor hipogastr*|dor suprapub*|colica menstrual",
    "dor_abdominal",
  ],
  [
    "secrecao_uretral",
    "Secreção pelo pênis",
    "pus pinto|pinto pingando|canal pingando|corrimento pinto|pingando pus|secrecao pinto|pus canal|esquentamento|secrecao uretral|corrimento uretral|secrecao penis|corrimento penis|pus penis|gotejamento|secrecao peniana",
  ],
  [
    "ulcera_genital",
    "Ferida ou bolhinhas genitais",
    "ferida pinto|bolinhas pinto|ferida partes intimas|feridinha genital|bolinhas vagina|bolhas genita*|ferida partes|ulcera genital|ferida penis|ferida vagina|lesao genital|cancro|vesicula* genita*|ferida genital|lesao penis|bolhinhas genita*|ferida vulva",
  ],
  ["corrimento", "Corrimento vaginal", "corrimento|leucorre*|secrecao vaginal"],
  [
    "corrimento_grumoso",
    "Corrimento branco, em grumos, com coceira",
    "nata|coalhad*|requeijao|coceira partes intimas|branco grosso|grumos|coca embaixo|corrimento grumoso|leite coalhado|corrimento branco|prurido vulvar|coceira vagina*|prurido vaginal|coceira vulv*|nata coalhada",
    "corrimento",
  ],
  [
    "corrimento_fetido",
    "Corrimento com cheiro de peixe",
    "cheiro forte vaginal|peixe podre|fedor vaginal|odor desagradavel vaginal|cheiro ruim embaixo|cheiro ruim relacao|corrimento fetido|odor peixe|cheiro peixe|mau cheiro vaginal|odor fetido vaginal|corrimento mau cheiro|corrimento acinzentado|cheiro ruim vagina*",
    "corrimento",
  ],
  [
    "corrimento_verde",
    "Corrimento amarelo-esverdeado, bolhoso",
    "corrimento esverdeado|corrimento amarel*|corrimento bolhoso|corrimento verde|corrimento espumoso|colo framboesa",
    "corrimento",
  ],
  [
    "sangramento_vaginal",
    "Sangramento vaginal",
    "sangrando embaixo|sangra* baixo|regra nao para|menstruada dias|perdendo sangue vagina|sangue vagina|hemorragia menstrual|coagulos vagina*|absorvente hora|troca absorvente|sangrando muito menstrua*|fluxo intenso|menstruacao direto|sangrou vagina*|sangramento vagin*|sangra* vagin*|menorragia|metrorragia|hipermenorreia|menstrua* excessiva|menstruacao intensa|sangramento uterino|menstruacao nao para|sangramento genital",
  ],
  [
    "sangramento_pos_parto",
    "Sangramento depois do parto",
    "pariu sangrando|sangrando muito parto|encharcando lencol parto|encharca lencol|utero mole|utero nao contrai|utero acima umbigo|sangrando apos parto|placenta saiu sangr*|sangramento pos parto|hemorragia pos parto|sangra* apos parto|atonia uterina|utero amolecido|sangra* depois parto|sangramento apos parto|sangramento apos cesarea|sangramento puerperal",
  ],
  [
    "atraso_menstrual",
    "Atraso menstrual",
    "menstruacao nao veio|regra atrasada|nao menstrua|menstruacao atrasou|regra nao veio|atraso regra|teste gravidez positivo|teste positivo gravidez|dum ha|atraso menstrual|amenorre*|menstruacao atrasada|dum atrasada|beta positivo|bhcg positivo|sem menstruar",
  ],
  // Articular e muscular
  [
    "dor_articular",
    "Dor nas juntas",
    "artralgia*|dor articula*|dor juntas|dor junta|artrite|juntas doendo|dor joelho|dor tornozelo|dor punho|poliartralgia",
  ],
  [
    "monoartrite",
    "Uma articulação quente e inchada",
    "joelho inchou|joelho pegando fogo|joelho cheio agua|joelho duro inchado|articulacao inchou|joelho nao dobra|punho inchado quente|tornozelo quente inchado|monoartrite|joelho inchado|joelho quente|articulacao quente|artrite joelho|joelho vermelho|joelho edemaciado|derrame articular|tornozelo inchado quente|junta inchada quente|edema joelho|articulacao inchada",
    "dor_articular",
  ],
  [
    "podagra",
    "Dor e vermelhidão no dedão do pé",
    "dedao inchado|dedao vermelho|dedao latejando|joanete inflamado|dedao|hallux|podagra|dedao pe|halux|dedo grande pe|primeiro metatarso|dor dedao",
  ],
  [
    "poliartrite",
    "Várias articulações inflamadas",
    "junta* inchada*|juntas tudo inchada*|nao fecha mao|nao consigo fechar mao|nao consegue fechar mao|dedos nao fecham|juntas todas|maos inchadas juntas|juntas inchando|dedos inchados|articulacoes doendo|pequenas articulacoes|poliartrite|varias articulacoes|varias juntas|articulacoes inchadas|juntas inchadas|artrite migratoria|artrite simetrica",
    "dor_articular",
  ],
  [
    "mialgia",
    "Dor no corpo",
    "corpo moido|corpo doendo|dor corpo todo|corpo dolorido|juntas musculos doendo|moleza dor corpo|mialgi*|dor corpo|dores corpo|dor muscular|corpo doido|corpo quebrado|dor musculos",
  ],
  [
    "dor_panturrilha",
    "Dor nas panturrilhas (duas)",
    "batata perna doendo|dor batata perna*|panturrilha doendo febre|dor panturrilhas|mialgia panturrilha*|batata* perna*|panturrilhas dolorosas",
  ],
  ["dor_ossea", "Dor nos ossos", "dor ossea|dor ossos|dores osseas|dor osso"],
  [
    "rigidez_matinal",
    "Rigidez de manhã",
    "acorda travad*|travados manha|endurecid* manha|trava manha|demora soltar manha|juntas duras manha|rigidez matinal|rigidez manha|acorda dura|acorda duro|acorda travad*",
  ],
  ["dor_cervical", "Dor no pescoço", "dor cervical|cervicalgia|dor pescoco|torcicolo"],
  // Cabeça e pescoço
  [
    "odinofagia",
    "Dor de garganta",
    "garganta ruim|garganta fechada dor|goela doendo|dor goela|garganta pus|doi engolir|pus garganta|placa garganta|placas pus|garganta arranhando|garganta vermelha|odinofagia|dor garganta|garganta inflamada|dor engolir|garganta doendo|amigdal*|placas garganta|exsudato amigdal*",
  ],
  [
    "otalgia",
    "Dor de ouvido",
    "dor zuvido|ouvido vazando|puxando orelha|mexe orelha chora|leva mao ouvido|ouvido purgando|otalgia|dor ouvido|ouvido doendo|dor orelha|otorre*|secrecao ouvido",
  ],
  [
    "retroauricular",
    "Inchaço atrás da orelha",
    "retroauricular|atras orelha|mastoid*|orelha deslocada|orelha abano",
  ],
  [
    "dor_facial",
    "Dor na face, secreção nasal purulenta",
    "cara doendo|dor maca rosto|cara pesada|catarro verde nariz|nariz entupido dor rosto|pressao rosto|abaixa cabeca doi|dor facial|dor face|dor seios face|secrecao nasal purulenta|rinorreia purulenta|peso face|dor maxilar|sinusite|secrecao nasal amarel*",
  ],
  [
    "bocio",
    "Tireoide aumentada ou dolorosa",
    "pescoco grosso|pescoco crescido|papada dura|gogo inchado|bocio|tireoide aumentada|papo|dor tireoide",
  ],
  [
    "exoftalmia",
    "Olhos saltados",
    "olho saltad*|olho arregalado|olhos arregalados|olho pra fora|olhos esbugalhados|esbugalhad*|exoftalm*|proptose|olhos saltados|olho saltado",
  ],
  // Endócrino e psíquico
  [
    "intolerancia_calor",
    "Intolerância ao calor",
    "sente calor|calorao|muito calor|so sente calor|nao aguenta calor|intolerancia calor|calor excessivo|nao suporta calor",
  ],
  [
    "intolerancia_frio",
    "Intolerância ao frio",
    "sente frio|frio direto|frio toda hora|casaco calor|agasalhada calor|intolerancia frio|sente muito frio|friorent*",
  ],
  [
    "mixedema",
    "Rosto inchado, pele seca e grossa",
    "mixedema|mixedematos*|macroglossia|madarose|pele seca grossa",
  ],
  [
    "ansiedade",
    "Medo intenso, ansiedade",
    "acha que vai morrer|vai morrer|sensacao vai morrer|medo infartar|crise panico|nervosa|nervoso|desespero|chorando tremendo|ansios*|ansiedade|panico|medo morrer|sensacao morte|nervos*|crise ansiedade|crise nervosa|angustia",
  ],
  [
    "humor_deprimido",
    "Tristeza, desânimo",
    "chora facil|chorando muito|sem vontade nada|vontade nada|nao tem prazer|inutil|sem animo vida|nao sai cama|desanimo vida|so chora|perdeu gosto|deprimid*|depressao|triste*|anedonia|choro facil|sem vontade viver|chorando",
  ],
  [
    "ideacao_suicida",
    "Pensamento de morte ou tentativa",
    "matar tentou|tentou jogar|tentou enforcar|tirar vida|acabar vida|sumir vida|quer sumir|nao quer viver|se enforcar|dar fim|querendo morrer|ideacao suicida|quer morrer|tentativa suicidio|autoexterminio|tentou matar|tentativa autoexterminio|pensa morte|autolesao",
  ],
  [
    "insonia",
    "Insônia",
    "acorda madrugada|acorda 4h|acorda 3h|sem sono|noites clar*|noites sem dormir|atrapalha dormir|sono ruim|insonia|nao dorme|dificuldade dormir|sem dormir|dorme pouco",
  ],
  // Trauma e exposição
  [
    "trauma",
    "Trauma",
    "caiu cavalo|levou coice|bateu carro|moto bateu|capotou|caiu laje|caiu arvore|caiu andaime|moto x carro|acidente transito|atropelad*|levou pancada|pisoteado|espancad*|chute|trauma*|acidente moto|acidente carro|acidente automobilistico|atropel*|queda altura|capot*|colisao|politrauma*|tce|moto x|carro x|moto carro|colidiu|bateu carro|bateu moto|caiu moto|caiu escada|caiu altura|caiu telhado|queda moto|ferimento arma|facada|paf|fab|faf|baleado|tiro|esfaquead*|ejetad*|queda propria altura|bateu cabeca|pancada",
  ],
  [
    "ferimento_penetrante",
    "Ferimento por faca ou bala",
    "levou facada|levou tiro|furad* faca|perfuracao faca|esfaque*|alvejad*|pab|ferimento arma|facada|paf|fab|faf|baleado|tiro|esfaquead*|ferimento penetrante|arma branca|arma fogo",
    "trauma",
  ],
  ["fratura_exposta", "Osso exposto", "fratura exposta|osso exposto|exposicao ossea|osso fora"],
  [
    "ferimento_sujo",
    "Ferimento sujo, prego, sem vacina em dia",
    "pisou prego|furou pe|furou pe prego|espinho|enferrujad*|vacina atrasada|nunca vacinou|sem antitetanica|ferida terra|farpa|ferimento contaminado|prego|ferimento sujo|ferida suja|sem vacina|vacina atrasada|pisou prego|ferro enferrujado|espinho",
  ],
  [
    "mordida_animal",
    "Mordida de animal",
    "cachorro pegou|mordeu|morcego|cao mordeu|gato unhou|cachorro avancou|mordida*|mordedura|cachorro mordeu|gato mordeu|mordido|arranhadura|mordeu",
  ],
  [
    "picada_cobra",
    "Picada de cobra",
    "cobra picou|cobra mordeu|mordida cobra|bote cobra|picado cobra|picada cobra|bicho picou mato|pisou cobra|cobra|serpente|ofidic*|jararaca|cascavel|coral|surucucu|picado cobra|acidente ofidico|botropic*|crotalic*|elapidic*|laquetic*",
  ],
  ["jararaca", "Cobra jararaca", "jararaca|botropic*|jararacucu|urutu", "picada_cobra"],
  ["cascavel", "Cobra cascavel", "cascavel|crotalic*|chocalho|maraca", "picada_cobra"],
  ["coral", "Cobra coral", "coral|elapidic*|cobra colorida|aneis vermelhos", "picada_cobra"],
  ["surucucu", "Cobra surucucu", "surucucu|laquetic*|pico jaca", "picada_cobra"],
  [
    "edema_local_picada",
    "Inchaço e dor no lugar da picada",
    "edema local|inchaco local|edema picada|dor local picada|dor local intensa|edema progressivo|inchaco picada|edema membro|inchaco mao|inchaco pe picada|mao inchada|pe inchado",
  ],
  [
    "alergeno",
    "Começou depois de comida, remédio ou inseto",
    "picada formiga|dipirona minutos|depois dipirona|depois camarao|comeu camarao|tomou benzetacil|comeu camarao|comeu amendoim|ferroada|picado abelha|picada abelha|abelhas|marimbondo*|logo depois tomar|minutos depois comer|minutos depois tomar|depois injecao|depois remedio|contraste|depois tomar|maribondo*|apos comer|depois comer|camarao|amendoim|abelha|marimbondo|vespa|picada inseto|apos dipirona|apos medicacao|apos antibiotico|apos contraste|apos penicilina|apos aine|apos ibuprofeno|crustaceo|frutos mar|alergi*|apos injecao|apos benzetacil",
  ],
  [
    "agrotoxico",
    "Contato com veneno de lavoura ou chumbinho",
    "bateu veneno|passou veneno|veneno capim|veneno roca|roca|passando veneno|aplicou veneno|tomou chumbinho|tomou veneno|bomba costal|veneno barata|mata mato|agrotoxico|organofosforad*|carbamat*|chumbinho|veneno rato|inseticida|pesticida|veneno lavoura|defensivo agricola|veneno plantacao|lavoura|pulveriza*|veneno",
  ],
  [
    "paracetamol",
    "Tomou muito paracetamol",
    "remedio febre 30|remedio pra febre|remedio febre|paracetamol|tylenol|acetaminofeno",
  ],
  [
    "cocaina",
    "Usou cocaína ou estimulante",
    "cheirou|farinha nariz|po branco|usou crack|pedra crack|bala festa|usou bala|usuario crack|fumou pedra|usou droga|cheirad*|noiad*|cocaina|crack|cheirou po|anfetamina|ecstasy|mdma|metanfetamina|estimulante|usou po",
  ],
  [
    "opioide",
    "Usou opioide",
    "injetou|seringa|marca* agulha|usuario heroina|dimorf|adesivo fentanil|ampola morfina|dolantina|petidina|opioide*|morfina|heroina|fentanil|metadona|tramadol|codeina|oxicodona",
  ],
  [
    "benzodiazepinico",
    "Usou benzodiazepínico",
    "benzodiazep*|clonazepam|rivotril|diazepam|alprazolam|lorazepam|midazolam|bromazepam|lexotan|valium",
  ],
  [
    "ingestao_remedio",
    "Tomou muitos comprimidos",
    "engoliu comp*|engoliu comprimidos|engoliu remedio|tomou comp|comp de|engoliu cartela|tomou todos|tomou caixa|caixa remedio|cartelas vazias|cartela vazia|tomou monte remedio|remedios todos|tomou comprimidos|vidro remedio|tomou todos remedios|frasco vazio|blister*|tomou comprimidos|ingestao medicament*|cartelas|cartela|intoxicacao exogena|tomou remedios|overdose|superdosagem|ingeriu comprimidos|varios comprimidos|tomou varios",
  ],
  [
    "alcool",
    "Bebida alcoólica (uso agora ou crônico)",
    "cachaceiro|tomou todas|beb* muito|halito etilico|halito alcoolico|cheirando cachaca|cerveja|alcoolatra|bebe diariamente|beb* pinga|etilico|bebedeira|farra|whisky|etilis*|alcool*|bebeu|bebida|bebado|bebada|alcoolizad*|cachaca|embriagad*|libacao|bebe todo dia|pinga",
  ],
  [
    "parou_beber",
    "Parou de beber há 1 a 5 dias",
    "nao bebe ha|parou cachaca|largou bebida|internado sem beber|sem alcool ha|ultima bebida|2 dias sem beber|3 dias sem beber|parou de beber|deixou bebida|parou beber|sem beber|abstinencia alcool*|suspendeu alcool|deixou beber|parou alcool|ultima dose alcool|abstinencia etilica|parou bebida",
  ],
  [
    "enchente",
    "Contato com enchente, esgoto ou rato",
    "agua suja|limpou caixa dagua|limpou fossa|enxurrada|alagou|mexeu entulho rato|xixi rato|agua chuva parada|corrego|valeta|rede esgoto|gari|coletor lixo|enchente|esgoto|rato|ratos|urina rato|alagamento|lama|bueiro|acude|roedor*",
  ],
  [
    "area_malaria",
    "Esteve na região amazônica ou em área de malária",
    "amazonia|amazonas|malaria|garimpo|rondonia|roraima|acre|amapa|africa|area endemica malaria|viagem amazonia|maraba|manaus|porto velho",
  ],
  [
    "area_mata",
    "Esteve em mata, sem vacina de febre amarela",
    "entrou mata|area mata|trabalha mata|dentro mata|silvestre|area rural mata|macaco*|ecoturismo|sem vacina febre amarela|trilha|cachoeira|nao vacinado febre amarela",
  ],
  [
    "surto_dengue",
    "Casos de dengue ou mosquito por perto",
    "vizinho igual|vizinho ta igual|vizinha igual|rua toda|dengue|vizinha dengue|rua dengue|bairro dengue|mosquito dengue|aedes|surto dengue|vizinho* dengue|epidemia dengue|mosquito*|casos dengue|dengue familia|prova laco",
  ],
  // Antecedentes
  [
    "ant_has",
    "Hipertenso",
    "hipertens*|has|pressao alta|toma losartana|anlodipino|toma remedio pressao|remedio pressao|hipertens* cronic*|has|hipertenso|hipertensa|historia hipertens*|portador hipertens*|losartana|pressao alta",
  ],
  [
    "ant_dm",
    "Diabético",
    "glicemia controlada|insulina nph|diabetic*|acucar alto cronico|diabetes|dm2|dm1|dm|diabet*|dm|dm1|dm2|dm tipo|metformina|glibenclamida|gliclazida",
  ],
  [
    "insulina_su",
    "Usa insulina ou sulfonilureia",
    "insulina*|glibenclamida|gliclazida|glimepirida|insulinodependente|nph|lantus|sulfonilureia",
    "ant_dm",
  ],
  [
    "ant_ic",
    "Insuficiência cardíaca",
    "e cardiaco|e cardiaca|doente coracao|paciente cardiaco|coracao fraco|coracao inchado|carvedilol|agua no pulmao previa|chagasic*|insuficiencia cardiaca|icc|icfer|icfep|ic descompensada|cardiopat*|miocardiopat*|fe reduzida|portador ic|coracao grande|furosemida|coracao crescido",
  ],
  [
    "ant_dac",
    "Infarto ou stent prévio",
    "ja teve infarto|teve infarto|2 stents|pos iam|mola coracao|infartou|infarto previo|iam previo|stent|revasculariza*|dac|coronariopat*|cateterismo previo|angioplastia|ja infartou|ponte safena",
  ],
  [
    "ant_fa",
    "Fibrilação atrial",
    "arritmia coracao cronica|arritmia coracao|fibrilacao atrial|fa cronica|fa permanente|portador fa|fa",
  ],
  ["ant_asma", "Asmático", "asma*|bronquite asmatica|bombinha|usa bombinha"],
  ["ant_dpoc", "DPOC", "dpoc|enfisema pulmonar|enfisematoso|bronquite cronica"],
  [
    "ant_drc",
    "Doença renal crônica ou diálise",
    "maquina dialise|sessoes maquina|faltou sessoes|faltou maquina|faz maquina|sessao maquina|faz dialise|dialitic*|perdeu sessao|faltou sessao|faltou hemodialise|renal cronico|faltou dialise|rim parado|hemodialise|perdeu dialise|drc|dialise|renal cronic*|insuficiencia renal cronica|fistula arteriovenosa|doenca renal",
  ],
  [
    "ant_cirrose",
    "Cirrose",
    "cirrose|cirrotic*|barriga dagua etilista|figado ruim|hepatopata|figado cirrotico|doente figado|varizes|cirro*|hepatopat*|varizes esofag*|hepatite cronica|varizes esofago",
  ],
  [
    "ant_cancer",
    "Câncer",
    "ca mama|ca pulmao|ca prostata|ca colon|ca utero|ca colo|ca estomago|ca ovario|ca rim|ca figado|ca pancreas|ca reto|tumor|cancer|quimio|radioterapia|metastase*|oncologic*|cancer*|neoplasi*|tumor*|metastas*|linfoma|leucemia|ca mama|ca pulmao|ca prostata|carcinoma|mieloma",
  ],
  [
    "qt_recente",
    "Quimioterapia recente",
    "fez quimio|quimio ha|quimio semana|ultima quimio|sessao quimio|ciclo 1|ciclo 2|ciclo 3|onco quimio|d7 quimio|d10 quimio|folfox|ac t|quimioterapia|quimio|qt recente|ciclo qt|pos qt|apos qt|ultimo ciclo",
    "ant_cancer",
  ],
  [
    "imunossupressao",
    "Imunossuprimido",
    "soropositiv*|transplantad*|imunobiologico|corticoide meses|lupic*|lupus|prednisona|quimioterapia|micofenolato|tacrolimus|imunossupr*|transplant*|hiv|aids|corticoide cronico|corticoterapia|imunobiologico|imunodeprimid*|metotrexato|azatioprina|prednisona ha",
  ],
  [
    "hiv",
    "HIV",
    "sem tarv|tarv|abandonou tarv|cd4|pvhiv|virus hiv|soro positivo|hiv|aids|soropositiv*|cd4",
    "imunossupressao",
  ],
  [
    "corticoide",
    "Usa ou parou corticoide",
    "parou prednisona|parou predsim|usa predsim|meticorten|uso cronico corticoide|corticoide parou|largou corticoide|corticoide*|corticoterapia|prednisona|dexametasona|parou corticoide|suspendeu corticoide|suspendeu prednisona|addison|insuficiencia adrenal",
  ],
  [
    "tireoide_previa",
    "Doença da tireoide",
    "hipertireoid*|hipotireoid*|graves|levotiroxina|puran|tapazol|metimazol|tireoidectom*|tireoidopat*",
  ],
  [
    "epilepsia_previa",
    "Epiléptico",
    "toma gardenal|toma depakene|parou gardenal|depakene|parou remedio convuls*|parou remedio epilepsia|esqueceu remedio convuls*|convulsao antiga|crises desde crianca|tegretol|hidantal|epilep*|epileptic*|fenitoina|carbamazepina|fenobarbital|gardenal|parou anticonvulsivante|valproato",
  ],
  ["falciforme", "Doença falciforme", "falciforme|anemia falciforme|falcemic*|falcemia"],
  [
    "tabagismo",
    "Fumante",
    "fumou|carteiras dia|macos dia|tabagis*|fuma*|fumante|macos ano|cigarro*|carga tabagica",
  ],
  [
    "trombose_previa",
    "Trombose prévia ou trombofilia",
    "trombose previa|tvp previa|tep previo|embolia previa|trombofilia|ja teve trombose|tromboembolismo previo",
  ],
  [
    "imobilizacao",
    "Acamado, viagem longa ou gesso",
    "acamada|nao levanta cama|perna gesso|perna engessada|viajou onibus|viagem 10h|viagem horas|horas aviao|muito tempo sentado|cama ha|acamad*|imobiliza*|viagem longa|voo longo|gesso|restrit* leito|viagem aviao|internacao recente",
  ],
  [
    "cirurgia_recente",
    "Cirurgia recente",
    "pos op*|operou|operad*|cirurgia semana passada|dias cirurgia|colocou protese|cirurgia quadril|cirurgia joelho|dpo|histerectomia ha|bariatrica ha|cesarea ha|pos op*|po dia|cirurgia recente|operad*|po recente|laparotomia recente|artroplastia|pos cirurg*|apos cirurgia|fez cirurgia|cirurgia ha",
  ],
  [
    "cirurgia_abdominal_previa",
    "Cirurgia abdominal antiga, hérnia",
    "ja operou barriga|ja operou abdome|cicatriz barriga|cicatriz mediana|varias cirurgias barriga|operou barriga|operou apendice|hernia|cirurgia barriga anos|3 cesareas|cesareas previas|laparotomia previa|cirurgia abdominal previa|cirurgias previas|brida*|aderencia*|hernia*|cirurgia previa abdome|cirurgia abdominal ha",
  ],
  [
    "anticoagulante",
    "Usa anticoagulante",
    "marevan|remedio afinar sangue|afina sangue|varfarina|xarelto|eliquis|anticoagul*|varfarina|marevan|rivaroxabana|apixabana|xarelto|dabigatrana|edoxabana",
  ],
  [
    "anticoncepcional",
    "Usa anticoncepcional",
    "toma pilula|usa pilula|injecao anticoncepcional|yasmin|diane|aco|anticoncepcional|aco|contraceptivo*|estrogenio|reposicao hormonal|pilula",
  ],
  [
    "aine",
    "Usou anti-inflamatório ou AAS",
    "toma nimesulida|toma diclofenaco|dor coluna toma|anti inflamatorio|dorflex|profenid|toragesic|cetorolaco|diclofenaco|ibuprofeno|naproxeno|torsilax|aine*|anti inflamatorio*|ibuprofeno|diclofenaco|nimesulida|cetoprofeno|naproxeno|aas|voltaren|meloxicam",
  ],
  ["heparina", "Usou heparina", "heparina|enoxaparina|clexane"],
  [
    "antibiotico_recente",
    "Antibiótico recente",
    "uso antibiotico|antibiotico recente|apos antibiotico|usou antibiotico|tomou amoxicilina|clindamicina|usou amoxicilina|uso recente antibiotico",
  ],
  [
    "antipsicotico",
    "Usou haloperidol ou antipsicótico",
    "tomou plasil|tomou haldol|injecao haldol|haldol decanoato|remedio enjoo injecao|psiquiatrico remedio|remedio cabeca|haloperidol|haldol|antipsicotico*|clorpromazina|risperidona|neuroleptico*|olanzapina|quetiapina|metoclopramida|plasil|bromoprida",
  ],
  [
    "serotoninergico",
    "Usa antidepressivo ou tramadol",
    "aumentou dose sertralina|antidepressivo|fluoxetina|escitalopram|sertralina|tramal|antidepressivo*|fluoxetina|sertralina|paroxetina|venlafaxina|escitalopram|citalopram|linezolida|isrs|duloxetina|imao|tramadol|serotoninergico*",
  ],
  [
    "droga_injetavel",
    "Usa droga injetável",
    "droga* injetave*|droga* endovenosa*|usuario drogas ev|usa droga veia|drogas ev",
  ],
  [
    "protese_valvar",
    "Prótese ou doença de valva",
    "protese valvar|valva mecanica|valvopat*|troca valvar|febre reumatica previa|protese metalica|valvulopat*",
  ],
  ["cateter", "Cateter ou sonda", "cateter*|sonda vesical|permcath|port|sonda|svd|cvc"],
  [
    "transfusao",
    "Durante ou depois de transfusão",
    "transfus*|concentrado hemacias|bolsa sangue|hemotransfus*",
  ],
  [
    "infeccao_recente",
    "Infecção ou diarreia nas últimas semanas",
    "infeccao recente|diarreia semana passada|gripe semana passada|apos diarreia|virose recente|infeccao viral recente|apos virose|pos infeccios*|quadro gripal previo|virose|gripe semanas|diarreia semanas",
  ],
  [
    "faringite_recente",
    "Dor de garganta semanas antes",
    "ferida pele passado|ferida pele semanas|impetigo semanas|piodermite recente|faringite recente|amigdalite semanas|dor garganta semanas|apos faringite|faringoamigdalite previa|garganta semanas",
  ],
  [
    "imobil_chao",
    "Ficou caído muito tempo, esmagamento ou exercício extremo",
    "achado caido|horas caido|caido desde|soterrado|prensado|musculacao pesada|spinning|treino pesado|correu maratona|prova exercito|caiu nao levantou|encontrado no chao|chao ha|encontrado caido|caido chao|esmagamento|soterrad*|crossfit|exercicio extenuante|maratona|exercicio intenso|academia pesado|treino pesado|horas chao|caido horas",
  ],
  [
    "contato_tb",
    "Contato com tuberculose",
    "esteve preso|ex presidiario|cadeia|presidiario|morador rua|irmao tuberculose|marido tuberculose|contato tuberculose|tuberculose|contato tb|bk positivo|baar positivo|presidio|privado liberdade",
  ],
  [
    "calculo_biliar",
    "Pedra na vesícula",
    "tem pedra vesicula|pedras vesicula|usg calculo vesicula|calculo coledoco|coledoco dilatado|coledoco|pedra vesicula|calculo vesicula|colelitiase|calculo biliar|colecistopat*|litiase biliar|calculos vesicula",
  ],
  [
    "calculo_renal",
    "Pedra nos rins",
    "pedra rim|pedra rins|calculo renal|nefrolitiase|litiase renal|calculo ureter*",
  ],
  [
    "desnutricao",
    "Desnutrido, bariátrica ou vômitos longos",
    "nao come direito so bebe|muito magro|so pele osso|desnutrid*|pos bariatrica|desnutri*|bariatrica|hiperemese|jejum prolongado|gastroplastia",
  ],
  ["diuretico", "Usa diurético", "diuretico*|hidroclorotiazida|furosemida|clortalidona|indapamida"],
  [
    "poupador_k",
    "Usa espironolactona, IECA ou BRA",
    "espironolactona|enalapril|captopril|losartana|valsartana|amilorida|lisinopril|ramipril",
  ],
  [
    "relacao_desprotegida",
    "Relação sem preservativo",
    "relacao desprotegida|sexo sem camisinha|sem preservativo|relacao sexual desprotegida|parceiro novo|parceira nova|multiplos parceiros",
  ],
  [
    "evento_estressor",
    "Evento difícil recente",
    "apos briga|brigou|briga|luto|separacao|perdeu emprego|discussao familiar|estresse|morte mae|morte pai|termino",
  ],
  // Exames
  [
    "hiperglicemia",
    "Glicemia alta",
    "dextro hi|hgt hi|glicemia 300|glicemia 400|glicemia 500|diabetes descompensad*|acucar disparado|hi aparelho|glicosimetro hi|hiperglicem*|glicemia alta|glicose alta|hgt alto|dextro alto|hgt hi|glicemia hi|acucar alto",
  ],
  [
    "hipoglicemia",
    "Glicemia baixa",
    "hgt lo|dextro lo|acucar caiu|glicemia lo|aparelho lo|hipoglicem*|glicemia baixa|dextro baixo|hgt baixo|acucar baixo|lo glicosimetro",
  ],
  [
    "hipercalemia",
    "Potássio alto",
    "hipercalem*|hiperpotassem*|potassio alto|k alto|potassio elevado",
  ],
  ["hipocalemia", "Potássio baixo", "hipocalem*|hipopotassem*|potassio baixo|k baixo"],
  ["hiponatremia", "Sódio baixo", "hiponatrem*|sodio baixo"],
  ["hipernatremia", "Sódio alto", "hipernatrem*|sodio alto"],
  ["hipercalcemia", "Cálcio alto", "hipercalcem*|calcio alto|ca alto"],
  ["hipocalcemia", "Cálcio baixo", "hipocalcem*|calcio baixo|qt longo"],
  ["acidose", "Acidose na gasometria", "acidose|acidotic*|ph baixo|bicarbonato baixo|bic baixo"],
  [
    "cetonemia",
    "Cetona no sangue ou na urina",
    "cetonuria|cetonemia|cetona*|cetoacidose|corpos cetonicos",
  ],
  [
    "lactato_alto",
    "Lactato alto",
    "lactato alto|lactato elevado|hiperlactatemia|acidose latica|lactato aumentado",
  ],
  [
    "lipase_alta",
    "Lipase ou amilase alta",
    "lipase 1000|amilase 1000|lipase 3x|amilase 3x|lipase alta|amilase alta|lipase elevada|amilase elevada|lipase aumentada|amilase aumentada|lipase|amilase",
  ],
  [
    "transaminases_altas",
    "Transaminases altas",
    "transaminases|tgo alta|tgp alta|ast alta|alt alta|enzimas hepaticas",
  ],
  [
    "inr_alto",
    "INR alargado",
    "inr alto|inr alargado|tap alargado|coagulopatia|inr elevado|tp alargado",
  ],
  [
    "creatinina_alta",
    "Creatinina alta",
    "cr 3|cr 4|cr 5|cr subiu|aumento creatinina|rim piorou|creat 3|creat 4|lesao renal|creatinina alta|creatinina elevada|ureia alta|escorias|uremi*|creatinina aumentada|ureia elevada|piora funcao renal|lesao renal aguda|insuficiencia renal aguda",
  ],
  ["ck_alta", "CPK alta", "ck alta|cpk alta|cpk elevada|ck elevada|cpk aumentada|rabdomiolise"],
  [
    "plaquetopenia",
    "Plaquetas baixas",
    "plaquetopeni*|trombocitopeni*|plaquetas baixas|plaqueta baixa",
  ],
  ["anemia", "Anemia", "anemia*|anemic*|hb baixa|hemoglobina baixa"],
  [
    "hemolise",
    "Esquizócitos, hemólise",
    "esquizocit*|hemolis*|dhl alta|ldh alta|haptoglobina baixa|microangiopat*|hemolitic*",
  ],
  [
    "leucocitose",
    "Leucocitose",
    "leucocitose|leucocitos altos|desvio esquerda|leuco alto|bastonetose",
  ],
  [
    "neutropenia",
    "Neutrófilos baixos",
    "neutropeni*|neutrofilos baixos|leucopenia|agranulocitose|nadir",
  ],
  [
    "hemoconcentracao",
    "Hematócrito subindo",
    "hemoconcentracao|hematocrito alto|hematocrito aumentado|hematocrito subindo",
  ],
  [
    "infiltrado",
    "Infiltrado ou consolidação na imagem",
    "rx mancha|rx condensacao|rx opacidade|rx infiltrado|tc vidro fosco|mancha pulmao|pneumonia rx|infiltrado*|consolidac*|condensacao|opacidade*|vidro fosco|pneumonia raio|imagem pneumonia",
  ],
  [
    "infiltrado_bilateral",
    "Infiltrado dos dois lados",
    "infiltrado* bilatera*|opacidade* bilatera*|vidro fosco bilateral|pulmao branco",
    "infiltrado",
  ],
  [
    "derrame_pleural",
    "Derrame pleural",
    "velamento base|agua pleura|seio costofrenico velado|liquido no pulmao direito|macicez base|derrame pleural|liquido pleura|velamento|empiema",
  ],
  // Curso
  ["inicio_subito", "Início súbito", "subit*|repente|repentin*|abrupt*|instantane*"],
  ["curso_cronico", "Há meses ou anos", "cronic*|ha meses|ha anos|ha varios meses|longa data"],
  [
    "recorrente",
    "Episódios que se repetem",
    "recorrente*|episodios repetidos|vai volta|crises semelhantes|ja teve outras vezes|crises anteriores|varios episodios",
  ],
  // Contexto
  [
    "gestante",
    "Gestante",
    "barriga 8 meses|gravida|esta gravida|semanas gestacao|semanas gravidez|buchuda|prenha|esperando bebe|34 semanas|gestante|gravid*|gestacao|ig semanas|idade gestacional|primigesta|multigesta|semanas gestacao",
  ],
  [
    "puerpera",
    "Puérpera",
    "ganhou nenem|ganhou bebe|teve bebe|teve nenem|resguardo|pariu|deu luz|dias pos parto|parto normal ha|dia pos parto|puerper*|pos parto|apos parto|parto ha|cesarea ha|cesarea recente|deu luz|pariu",
  ],
  [
    "pre_eclampsia",
    "Pré-eclâmpsia",
    "pre eclampsia|preeclampsia|dheg|sindrome hipertensiva gestacao",
  ],
  ["idoso", "Idoso", "vovo|velhinh*|senhorinha|acamado idoso|idos*|senil|anciao"],
  [
    "crianca",
    "Criança",
    "bebe|nenem|nenem|rn|garoto|garota|meses vida|mae refere|mae conta|creche|menino|menina|crianca|crianca|lactente|escolar|pre escolar|bebe|pediatric*|neonato|recem nascid*|menino|menina",
  ],
  [
    "mulher",
    "Mulher",
    "fem|sra|moca|dona|gravida|puerpera|menina|lavadeira|costureira|domestica|aposentada|professora|jovem f|mulher|feminin*|sexo f|gestante|gravid*|puerper*|senhora|moca",
  ],
  [
    "homem",
    "Homem",
    "masc|rapaz|moco|menino|lavrador|pedreiro|motorista|aposentado|agricultor|caminhoneiro|homem|masculin*|sexo m|senhor|rapaz",
  ],
  // Achados das doenças graves sem ficha (sem-ficha.json)
  [
    "dor_ocular",
    "Dor no olho",
    "olho doendo|olho vermelho doendo|dor forte olho|olho doi|dor fortissima olho|olho vermelho dor|olho duro|dor olho|dor olho*|dor ocular|olho* doendo|olho doi|dor globo ocular|dor mexer olho*|dor mover olho*|dor movimenta* ocular|oftalmalgia",
  ],
  [
    "alteracao_visual",
    "Qualquer alteração da visão",
    "ve arco|arco volta lampada|arco lampada|alteracoes visuais|arco iris luz|ve arco iris|halo luz|visao turva|visao borrada|visao embacada|vista embacada|vista turva|turvacao visual|perda visao|perda visual|baixa visual|baixa visao|baixa acuidade visual|nao enxerga|nao ve|parou enxergar|cegueira|amaurose|enxergando mal|enxerga mal|alteracao visual|alteracao visao|visao halo*|halo* luz*|ve halo*",
  ],
  [
    "moscas_clarao",
    "Moscas volantes, clarões ou cortina na visão",
    "mosquinha*|vendo flash|flash olho|flashes|cortina preta|ve flash|ve raios|mosca voando vista|moscas volantes|clarao|claroes|fotopsia*|flashes luz|flash luz|cortina visao|cortina olho*|cortina escura|sombra visao|sombra campo visual|veu visao|relampago* visao|descolamento retina",
  ],
  [
    "edema_olho",
    "Pálpebra inchada e vermelha",
    "edema palpebra*|edema bipalpebral|palpebra* inchada*|palpebra* vermelha*|olho* inchado*|inchaco olho*|inchaco palpebra*|edema periorbit*|edema orbit*|edema periocular|celulite orbit*|celulite periorbit*|celulite palpebral",
  ],
  [
    "sialorreia",
    "Baba, não engole a saliva",
    "babando|baba muito|saliva escorre|muita saliva|espumando boca|babacao|sialorre*|babando|baba|salivacao|hipersaliva*|saliva escorrendo|nao engole saliva|nao consegue engolir saliva",
  ],
  [
    "edema_cervical",
    "Inchaço no pescoço ou embaixo do queixo",
    "edema cervical|edema submandibular|edema submentoniano|aumento volume cervical|aumento volume submandibular|abaulamento cervical|tumefacao cervical|abscesso cervical|inchaco pescoco|pescoco inchado|inchaco queixo|inchaco mandibula|queixo inchado|assoalho boca|ludwig",
  ],
  [
    "engasgo_objeto",
    "Engasgou com objeto ou alimento",
    "engasgou|engasgad*|crise engasgo|aspirou objeto|aspirou amendoim|aspirou milho|aspirou corpo estranho|aspiracao corpo estranho|corpo estranho via aerea|corpo estranho garganta|corpo estranho laring*|engoliu moeda|engoliu objeto|engoliu brinquedo",
  ],
  [
    "lesao_perineal",
    "Escroto ou períneo vermelho, escuro ou com bolhas",
    "saco preto|saco roxo|saco inchado vermelho|virilha preta|perineo roxo|fournier|eritema escrot*|eritema perine*|hiperemia escrot*|hiperemia perine*|necrose escrot*|necrose perine*|necrose genital|crepitacao escrot*|crepitacao perine*|bolha* escrot*|bolha* perine*|escroto vermelho|escroto preto|escroto escuro|escroto roxo|perineo vermelho|perineo escuro|saco vermelho|saco preto",
  ],
  [
    "dor_apos_vomito",
    "Dor no peito que começou depois de vomitar ou de endoscopia",
    "dor peito apos vomit*|dor peito depois vomit*|dor torac* apos vomit*|dor torac* depois vomit*|apos vomit* dor peito|apos vomit* dor torac*|depois vomit* dor peito|depois vomit* dor torac*|dor peito apos endoscopia|dor torac* apos endoscopia|dor peito depois endoscopia|ruptura esofag*|perfuracao esofag*|boerhaave",
  ],
  [
    "utero_doloroso",
    "Útero duro ou doloroso na gestante",
    "utero doloroso|utero hipertonico|hipertonia uterina|utero duro|utero endurecido|utero lenhoso|utero irritavel|dor uterina|dor utero",
  ],
  [
    "fumaca_gas",
    "Fumaça, incêndio, gerador ou aquecedor em lugar fechado",
    "churrasqueira quarto|churrasqueira acesa|churrasqueira|gas banheiro|aquecedor banheiro|carro ligado garagem|dormiu churrasqueira|quarto fechado|gerador|lareira|monoxido carbono|intoxicacao monoxido|inalou fumaca|inalacao fumaca|intoxicacao fumaca|incendio|casa pegou fogo|gerador ligado|aquecedor gas|braseiro|fogareiro|carvao quarto|carvao fechado|escapamento|motor ligado garagem",
  ],
  [
    "remedio_novo",
    "Começou remédio novo, ou usa alopurinol, sulfa ou anticonvulsivante",
    "remedio novo|medicamento novo|medicacao nova|comecou remedio|iniciou remedio|iniciou medicamento|iniciou medicacao|alopurinol|sulfa|sulfametoxazol|bactrim|sulfassalazina|lamotrigina|carbamazepina|fenitoina|fenobarbital|nevirapina",
  ],
  [
    "colica_em_crises",
    "Criança com cólica que vai e volta, ou fezes em geleia de morango",
    "colica vai volta|colica intermitente|colica crises|colica paroxistic*|dor barriga vai volta|dor abdom* vai volta|dor abdom* intermitente|choro crises|choro intermitente|crises choro|encolhe pernas|encolhendo pernas|fezes geleia|geleia morango|geleia framboesa",
  ],
  [
    "dor_coluna",
    "Dor na coluna, dói ao percutir a vértebra",
    "dor coluna|coluna doendo|coluna dolorosa|dor vertebra*|dor espinha|percussao coluna|percussao vertebra*|punho percussao vertebra*|dor processo espinhoso",
  ],
  [
    "triciclico",
    "Tomou amitriptilina ou outro tricíclico",
    "triciclico*|amitriptilina|nortriptilina|imipramina|clomipramina|amytril|tofranil|anafranil|pamelor",
  ],
  [
    "digoxina",
    "Usa digoxina",
    "digoxina|digitalico*|intoxicacao digitalica|deslanosideo|lanatosideo",
  ],
  [
    "calor_extremo",
    "Exposto a muito calor ou esforço no calor",
    "insolacao|intermacao|golpe calor|onda calor|calor extremo|exposicao calor|exposto calor|exposta calor|exposicao solar|exposto sol|exposta sol|trabalha* sol|trabalhou sol|embaixo sol|debaixo sol|correndo sol|carro fechado|maratona|correndo calor|corrida calor",
  ],
  [
    "queimadura",
    "Queimadura",
    "panela agua fervendo|agua fervendo virou|agua fervendo|oleo quente|agua quente|pegou fogo|fogo corpo|panela pressao explodiu|alcool fogo|leite quente|cafe quente derram*|queimadur*|queimado|queimada|queimou|escaldad*|escaldadura",
  ],
  // Achados de ambulatório
  [
    "pele_seca",
    "Pele seca, queda de cabelo",
    "pele seca|cabelo caindo|queda cabelo|cabelo ralo|unha* fraca*|cabelo quebradico",
  ],
  [
    "perda_sensibilidade",
    "Mancha ou área da pele sem sensibilidade",
    "perda sensibilidade|nao sente agulha|nao sente quente|nao sente calor|nao sente dor|mancha dormente|mancha anestesica|area dormente pele|mancha nao sente|nao sente beliscao",
  ],
  [
    "parestesia_mao",
    "Formigamento na mão, pior à noite",
    "parestesia noturna|formigamento mao*|mao* formigando|mao* dormente*|dormencia mao*|dedos formigando|polegar indicador|sacode mao|derruba copo|deixa cair objeto*|atrofia tenar",
    "parestesia",
  ],
  [
    "dor_cinturas",
    "Dor e rigidez nos ombros e quadris",
    "cinturas escapular|cintura pelvica|ombros quadril|ombros quadris|dor ombros quadris|ombros travados|rigidez cinturas",
  ],
  [
    "pernas_inquietas",
    "Agonia nas pernas ao deitar, que alivia andando",
    "agonia pernas|urgencia mover pernas|pernas inquietas|mexer pernas dormir|vontade mexer pernas|inquietacao pernas|agonia perna*|nao para quieta perna*|coisa ruim pernas",
  ],
  [
    "dor_calcanhar",
    "Dor no calcanhar ao primeiro passo",
    "dor calcanhar|dor calcaneo|calcanhar|calcaneo|primeiro passo|dor sola pe|dor planta pe",
  ],
  [
    "dor_ombro",
    "Dor no ombro ou no quadril ao mexer",
    "dor ombro|ombro doendo|dor lateral quadril|trocanterica|dor levantar braco|manguito|bursite|tendinite|dor localizada movimento",
  ],
  ["dor_cotovelo", "Dor no cotovelo", "dor cotovelo|epicondil*|cotovelo doendo"],
  [
    "dor_face_choque",
    "Dor em choque na face",
    "choqueeletrico rosto|choqueeletrico face|choqueeletrico cara|dor choque face|dor choque rosto|v2 v3|dor face mastigar|dor face escovar|dor lancinante face|dor paroxistica lancinante|trigemeo",
  ],
  [
    "bradicinesia",
    "Lentidão e rigidez para se mexer",
    "bradicinesia|movimentos lentos|lentidao movimentos|anda arrastando|passos curtos|hipomimia|micrografia|rosto parado expressao|letra pequena",
  ],
  [
    "tremor_repouso",
    "Tremor em repouso",
    "tremor repouso|tremor mao parada|treme parado|treme parada|contar dinheiro",
    "tremor",
  ],
  [
    "tremor_acao",
    "Tremor ao segurar objeto",
    "tremor postural|tremor acao|treme segurar|tremor segurar|treme escrever|tremor intencao|treme copo",
    "tremor",
  ],
  [
    "declinio_cognitivo",
    "Esquecimento que piora ao longo de meses",
    "declinio cognitivo|demencia*|esquecimento progressivo|perda memoria progressiva|esquece tudo|repete perguntas|se perde rua|perda memoria episodica|nao lembra nomes",
    "amnesia",
  ],
  [
    "marcha_magnetica",
    "Marcha arrastada, pés presos no chão",
    "apraxia marcha|marcha magnetica|pes grudados|pes colados chao|marcha arrastada",
  ],
  [
    "zumbido",
    "Zumbido",
    "zoada ouvido|zoada cabeca|zuada ouvido|zumbido*|tinnitus|barulho ouvido|apito ouvido",
  ],
  [
    "fasciculacao",
    "Fasciculação, atrofia muscular",
    "fascicula*|atrofia muscular|musculo* pulando|musculo* tremendo|atrofia mao*",
  ],
  [
    "neurite_optica",
    "Perda visual com dor ao mexer o olho",
    "neurite optica|dor mexer olho perda visual|perda visao dor mexer olho",
    "alteracao_visual",
  ],
  ["uveite", "Uveíte", "uveite|irite|coriorretinite"],
  [
    "raynaud",
    "Dedos que ficam brancos e roxos no frio",
    "raynaud|dedos brancos frio|dedos roxos frio|dedos ficam brancos|dedos frio brancos|dedos desencadeados frio",
  ],
  [
    "pele_endurecida",
    "Pele endurecida nos dedos",
    "esclerodactilia|pele endurecida|esclerose cutanea|esclerodermia|pele esticada dedos",
  ],
  [
    "olho_boca_seca",
    "Olho e boca secos",
    "xerostomia|xeroftalmia|olho seco|olhos secos|areia olhos|parotidas aumentadas|aumento parotidas",
  ],
  [
    "psoriase",
    "Placas descamativas de psoríase",
    "psoriase|placas descamativas cotovelo*|placas prateadas|dactilite|dedo salsicha",
  ],
  [
    "entesite",
    "Dor lombar que melhora com exercício, entesite",
    "entesite|sacroileite|lombar inflamatoria|dor lombar melhora exercicio|dor lombar madrugada|dor lombar piora repouso",
  ],
  [
    "deformidade_maos",
    "Deformidade ou nódulo nas mãos",
    "deformidade*|nodulos subcutaneos|dedos tortos|maos deformadas|desvio ulnar",
  ],
  [
    "crepitacao_articular",
    "Junta que estala, dor ao usar",
    "crepitacao articular|dor articular mecanica|junta estala|joelho estala|osteofito*|dor joelho escada|dor joelho andar|artrose|rigidez curta",
  ],
  [
    "dor_difusa_cronica",
    "Dor no corpo todo há meses, sono ruim",
    "dor difusa cronica|dor corpo todo meses|dor corpo todo anos|sono nao reparador|pontos dolorosos|dor generalizada meses|acorda cansada",
  ],
  [
    "perda_fetal",
    "Abortos de repetição",
    "perdas fetais|perda fetal|aborto* repeticao|aborto* recorrente*|varios abortos",
  ],
  ["trombose", "Trombose", "trombose*|tvp|fenomenos tromboembolicos|embolia"],
  [
    "glossite",
    "Língua lisa e dolorida",
    "glossite|lingua lisa|lingua careca|lingua vermelha dolorida|queilite",
  ],
  [
    "infeccoes_repeticao",
    "Infecções de repetição",
    "infeccoes toda hora|infeccoes repeticao|infeccoes recorrentes|infeccoes sangramentos|infeccoes|infeccoes oportunistas",
  ],
  [
    "sangramento_facil",
    "Sangra fácil",
    "sangramentos|sangramento prolongado|sangra facil|sangramento mucocutaneo|demora parar sangrar|hemartrose*",
  ],
  ["pancitopenia", "Pancitopenia", "pancitopenia|citopenias|tres series baixas"],
  [
    "blastos",
    "Blastos ou leucócitos muito altos",
    "blastos|linfocitose|leucocitos 100|hiperleucocitose",
  ],
  ["plaquetose", "Plaquetas altas", "plaquetose|trombocitose|plaquetas altas"],
  [
    "policitemia",
    "Hematócrito alto, coceira depois do banho",
    "policitemia|poliglobulia|prurido banho|coceira banho|eritromelalgia|rubor facial",
  ],
  [
    "dor_queimacao_noite",
    "Dor no estômago em jejum, que melhora ao comer",
    "pior jejum|dor jejum|melhora comer|alivia comer|aliviada alimentacao|acorda dor estomago",
    "dor_epigastrica",
  ],
  [
    "plenitude",
    "Empachamento, saciedade precoce",
    "plenitude|saciedade precoce|empachad*|empachamento|estufa depois comer|enche rapido",
  ],
  [
    "alivio_evacuar",
    "Dor que alivia ao evacuar",
    "alivio evacuacao|alivia evacuar|melhora evacuar|dor passa evacuar",
  ],
  [
    "esteatorreia",
    "Fezes gordurosas",
    "esteatorreia|fezes gordurosas|fezes boiam|fezes brilhantes|insuficiencia pancreatica",
  ],
  ["fissura_fistula", "Fístula ou fissura perianal", "fistula*|fissura*|secrecao perianal"],
  [
    "aranhas_vasculares",
    "Aranhas vasculares, eritema palmar",
    "aranhas vasculares|eritema palmar|telangiectasia*|ginecomastia",
  ],
  [
    "lesao_velcro",
    "Crepitação em velcro, dedos em baqueta",
    "velcro|baqueteamento|dedos baqueta|unha vidro relogio",
  ],
  [
    "poeira",
    "Trabalhou com pedra, areia ou amianto",
    "silica|asbesto|amianto|marmoraria|pedreira|minerador|jateamento|mineracao|jateador|corta pedra",
  ],
  ["aves_mofo", "Contato com aves ou mofo", "mofo|aves|passarinho*|pombo*|granja|criacao aves"],
  [
    "eritema_nodoso",
    "Nódulos dolorosos na canela",
    "eritema nodoso|nodulos dolorosos perna*|caroco* canela*",
  ],
  [
    "noturia",
    "Levanta à noite para urinar",
    "nocturia|noturia|levanta noite urinar|acorda urinar|hesitacao|esvaziamento incompleto|jato fraco|gotejamento",
  ],
  [
    "libido_erecao",
    "Queda da libido ou da ereção",
    "disfuncao eretil|libido|impotencia|nao tem erecao|diminuicao libido",
  ],
  ["galactorreia", "Saída de leite sem amamentar", "galactorreia|leite mama*|saida leite"],
  [
    "hirsutismo",
    "Pelos em excesso, acne, menstruação irregular",
    "pelo queixo|pelos queixo|pelo rosto|pelos rosto|pelo buco|espinhas queixo|menstrua cada meses|menstruacao cada meses|menstrua 3 em 3|menstrua meses|hirsutismo|acne|oligomenorreia|menstruacao irregular|infertilidade",
  ],
  [
    "face_lua",
    "Rosto redondo, estrias roxas, giba",
    "face lua|fascies lua|facies lua|estrias violaceas|giba|obesidade central|estrias roxas|cushing*",
  ],
  [
    "crescimento_acral",
    "Mãos, pés e queixo que cresceram",
    "crescimento acral|maos cresceram|sapato nao serve|anel nao entra|prognatismo|mandibula cresceu",
  ],
  [
    "hipertensao_resistente",
    "Pressão que não controla com 3 remédios",
    "hipertensao resistente|pressao nao controla|has resistente|tres anti hipertensivos|hipertensao dificil controle",
  ],
  [
    "crise_adrenergica",
    "Crises de pressão alta com suor e palpitação",
    "hipertensao paroxistica|crises hipertensao|crises pressao alta suor|crises palpitacao suor cefaleia",
  ],
  [
    "hipertensao_nova",
    "Pressão alta no exame",
    "hipertensao associada|hipertensao edema|pressao alta agora|pressao subiu",
  ],
  [
    "edema_generico",
    "Inchaço",
    "rosto inchado|olho inchado manha|rosto inchado manha|edema|inchaco",
  ],
  ["desejo_sal", "Vontade de comer sal", "desejo sal|vontade sal|come sal"],
  [
    "nodulo_cervical",
    "Caroço no pescoço, tireoide",
    "nodulo palpavel|nodulo tireoid*|caroco pescoco|nodulo pescoco",
  ],
  [
    "lesao_nodular_linfangite",
    "Carocinhos em fila subindo pelo braço",
    "linfangite nodular|carocos subindo braco|nodulos fila|lesao nodular ulcerada|gato arranhou caroco*|nodulos trajeto linfatico",
  ],
  [
    "lesao_boca_moriforme",
    "Lesão em amora na boca",
    "moriforme|lesoes orais|estomatite moriforme|gengiva amora",
  ],
  [
    "romana",
    "Inchaço de um olho após barbeiro",
    "sinal romana|suco acai|barbeiro|chagoma|megaesofago|megacolon",
  ],
  [
    "obsessao",
    "Pensamento repetitivo e ritual",
    "obsess*|compuls*|ritua*|checagem|lava mao* toda hora|mania limpeza|confere porta",
  ],
  [
    "revive_trauma",
    "Revive o trauma, pesadelos",
    "reexperiencia|flashback*|pesadelo*|hipervigilancia|revive cena|sonha acidente",
  ],
  [
    "fobia_social",
    "Medo de se expor a pessoas",
    "exposicao social|medo falar publico|vergonha publico|medo pessoas olhando",
  ],
  [
    "preocupacao",
    "Preocupação excessiva há meses",
    "preocupacao|preocupad*|tensao constante|nao desliga|pensa tudo ruim",
  ],
  [
    "mania",
    "Eufórico, fala muito, quase não dorme",
    "euforic*|grandiosidade|fuga ideias|hipersexualidade|gastando dinheiro|gastos|fala sem parar|acelerado falando|reducao necessidade sono|logorre*|mania|hipomania",
  ],
  [
    "desatencao",
    "Desatento desde a infância",
    "desaten*|impulsividade|hiperatividade desde infancia|nao presta atencao|distraid*|nao termina tarefa*",
  ],
  [
    "compulsao_purga",
    "Compulsão alimentar com vômito provocado",
    "purgacao|vomito provocado|compulsao alimentar|provoca vomito|come muito vomita",
  ],
  [
    "restricao_alimentar",
    "Restringe comida, medo de engordar",
    "restricao alimentar|medo engordar|distorcao imagem|baixo peso|se acha gorda",
  ],
  [
    "catatonia",
    "Parado, mudo, sem reagir",
    "estupor|mutismo|negativismo|estereotipias|catatoni*|imovel|posturas",
  ],
  [
    "autolesao",
    "Automutilação, impulsividade",
    "cortou bracos|cortando bracos|automutila*|instabilidade afetiva|cortes braco|medo abandono",
  ],
  [
    "esgotamento",
    "Esgotado pelo trabalho",
    "exaustao emocional|esgotad*|esgotamento|burnout|despersonalizacao|nao aguento trabalho",
  ],
  [
    "fissura",
    "Fissura, uso compulsivo",
    "fissura droga|dependencia|tolerancia|consumo compulsivo|nao consegue parar usar|abstinencia",
  ],
  [
    "lesao_cerebral_anel",
    "Lesão em anel na tomografia do crânio",
    "realce anelar|lesoes anel tc|tc lesoes anel|lesao anelar cranio|tc anel|lesoes realce anel|captacao anelar",
  ],
  [
    "voz_anasalada",
    "Voz fanha ou estranha",
    "voz anasalada|voz fanha|voz estranha|disfonia|voz mudou",
    "fala_alterada",
  ],
  ["escorpiao", "Picada de escorpião", "escorpi*|lacrau|bicho ferrao rabo|ferroada entulho"],
  [
    "lactente",
    "Bebê com menos de 2 anos",
    "bebe|lactente|rn|recem nascid*|neonato|meses vida",
    "crianca",
  ],
  [
    "erecao_dolorosa",
    "Ereção dolorosa que não passa",
    "priapismo|erecao dolorosa|erecao prolongada|penis duro|pinto duro|erecao horas|erecao nao passa",
  ],
];
