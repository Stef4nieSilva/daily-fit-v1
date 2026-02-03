// src/data/exercisesLibrary.js
// Base completa de exercícios (musculação + cardio + core + funcional + mobilidade + esportes)

const exercisesLibrary = [
  // =========================
  // PERNAS - Quadríceps
  // =========================
  {
    id: "lib_quad_agachamento_livre",
    name: "Agachamento Livre",
    muscleGroup: "Quadríceps",
    type: "Musculação",
    description: "Exercício composto completo para pernas, com foco em quadríceps e glúteos.",
    tips: "Pés firmes, coluna neutra, desça controlando. Joelhos acompanham a ponta dos pés.",
    videoUrl: "https://www.youtube.com/watch?v=ultWZbUMPL8",
    difficulty: "intermediario",
    equipment: "Barra"
  },
  {
    id: "lib_quad_legpress_45",
    name: "Leg Press 45°",
    muscleGroup: "Quadríceps",
    type: "Musculação",
    description: "Excelente para força e volume de quadríceps e glúteos.",
    tips: "Não tire o quadril do banco. Desça até onde manter controle sem arredondar lombar.",
    videoUrl: "https://www.youtube.com/watch?v=IZxyjW7MPJQ",
    difficulty: "iniciante",
    equipment: "Máquina"
  },
  {
    id: "lib_quad_cadeira_extensora",
    name: "Cadeira Extensora",
    muscleGroup: "Quadríceps",
    type: "Musculação",
    description: "Isolamento direto do quadríceps.",
    tips: "Controle a descida e evite travar o joelho no topo.",
    videoUrl: "https://www.youtube.com/watch?v=YyvSfVjQeL0",
    difficulty: "iniciante",
    equipment: "Máquina"
  },
  {
    id: "lib_quad_afundo",
    name: "Afundo",
    muscleGroup: "Quadríceps",
    type: "Musculação",
    description: "Trabalho unilateral, ótimo para equilíbrio e força de pernas.",
    tips: "Passo firme, tronco levemente inclinado, joelho da frente alinhado ao pé.",
    videoUrl: "https://www.youtube.com/watch?v=QOVaHwm-Q6U",
    difficulty: "intermediario",
    equipment: "Peso Corporal"
  },
  {
    id: "lib_quad_step_up",
    name: "Step Up",
    muscleGroup: "Quadríceps",
    type: "Musculação",
    description: "Fortalece quadríceps e glúteos com foco unilateral.",
    tips: "Suba usando a perna de cima (não impulsione com a de baixo).",
    videoUrl: "https://www.youtube.com/watch?v=dQqApCGd5Ss",
    difficulty: "iniciante",
    equipment: "Caixa/Banco"
  },

  // =========================
  // PERNAS - Posterior de Coxa
  // =========================
  {
    id: "lib_post_mesa_flexora",
    name: "Mesa Flexora",
    muscleGroup: "Posterior de Coxa",
    type: "Musculação",
    description: "Isolamento do posterior de coxa.",
    tips: "Quadril bem apoiado, controle todo o movimento.",
    videoUrl: "https://www.youtube.com/watch?v=1Tq3QdYUuHs",
    difficulty: "iniciante",
    equipment: "Máquina"
  },
  {
    id: "lib_post_cadeira_flexora",
    name: "Cadeira Flexora",
    muscleGroup: "Posterior de Coxa",
    type: "Musculação",
    description: "Isolamento do posterior com máquina sentada.",
    tips: "Não levante o quadril. Faça a fase excêntrica lenta.",
    videoUrl: "https://www.youtube.com/watch?v=F488k67BTNo",
    difficulty: "iniciante",
    equipment: "Máquina"
  },
  {
    id: "lib_post_stiff",
    name: "Stiff",
    muscleGroup: "Posterior de Coxa",
    type: "Musculação",
    description: "Foco em posterior e glúteos com ênfase no alongamento.",
    tips: "Coluna neutra, desça com quadril para trás, joelhos levemente flexionados.",
    videoUrl: "https://www.youtube.com/watch?v=2SHsk9AzdjA",
    difficulty: "intermediario",
    equipment: "Barra/Halteres"
  },

  // =========================
  // PERNAS - Glúteos
  // =========================
  {
    id: "lib_glut_elevacao_pelvica",
    name: "Elevação Pélvica",
    muscleGroup: "Glúteos",
    type: "Musculação",
    description: "Um dos melhores exercícios para glúteos (hip thrust).",
    tips: "Queixo levemente recolhido, contraia glúteos no topo e não arqueie lombar.",
    videoUrl: "https://www.youtube.com/watch?v=LM8XHLYJoYs",
    difficulty: "intermediario",
    equipment: "Banco/Barra"
  },
  {
    id: "lib_glut_coice_cabo",
    name: "Coice no Cabo",
    muscleGroup: "Glúteos",
    type: "Musculação",
    description: "Isolamento de glúteos com cabo.",
    tips: "Evite girar tronco. Suba controlando e contraia no topo.",
    videoUrl: "https://www.youtube.com/watch?v=SJ1Xuz9D-ZQ",
    difficulty: "iniciante",
    equipment: "Cabo/Polia"
  },
  {
    id: "lib_glut_bulgaro",
    name: "Agachamento Búlgaro",
    muscleGroup: "Glúteos",
    type: "Musculação",
    description: "Fortalece glúteos e pernas com foco unilateral.",
    tips: "Desça controlando. Mantenha o tronco firme e o joelho alinhado.",
    videoUrl: "https://www.youtube.com/watch?v=2C-uNgKwPLE",
    difficulty: "intermediario",
    equipment: "Banco/Halteres"
  },

  // =========================
  // PERNAS - Adutor/Abdutor
  // =========================
  {
    id: "lib_adutor_cadeira_adutora",
    name: "Cadeira Adutora",
    muscleGroup: "Adutores",
    type: "Musculação",
    description: "Isolamento de adutores (parte interna).",
    tips: "Controle o movimento e não bata as placas.",
    videoUrl: "https://www.youtube.com/watch?v=G3JmJzN8f6M",
    difficulty: "iniciante",
    equipment: "Máquina"
  },
  {
    id: "lib_abdutor_cadeira_abdutora",
    name: "Cadeira Abdutora",
    muscleGroup: "Abdutores",
    type: "Musculação",
    description: "Trabalha abdutores e glúteo médio.",
    tips: "Não jogue tronco para frente. Movimento controlado.",
    videoUrl: "https://www.youtube.com/watch?v=G7JQ1k7F9gA",
    difficulty: "iniciante",
    equipment: "Máquina"
  },

  // =========================
  // PERNAS - Panturrilha
  // =========================
  {
    id: "lib_pantu_em_pe",
    name: "Panturrilha em Pé",
    muscleGroup: "Panturrilha",
    type: "Musculação",
    description: "Foco no gastrocnêmio (panturrilha).",
    tips: "Pause no topo e desça bem controlado para alongar.",
    videoUrl: "https://www.youtube.com/watch?v=-M4-G8p8fmc",
    difficulty: "iniciante",
    equipment: "Máquina/Smith"
  },
  {
    id: "lib_pantu_sentado",
    name: "Panturrilha Sentado",
    muscleGroup: "Panturrilha",
    type: "Musculação",
    description: "Foco no sóleo (panturrilha).",
    tips: "Amplitude completa e controle na descida.",
    videoUrl: "https://www.youtube.com/watch?v=YMmgqO8Jo-k",
    difficulty: "iniciante",
    equipment: "Máquina"
  },

  // =========================
  // PEITO
  // =========================
  {
    id: "lib_peito_supino_reto",
    name: "Supino Reto",
    muscleGroup: "Peitoral",
    type: "Musculação",
    description: "Exercício composto fundamental para desenvolvimento do peitoral maior.",
    tips: "Pés firmes, escápulas retraídas, controle a descida.",
    videoUrl: "https://www.youtube.com/watch?v=rT7DgCr-3pg",
    difficulty: "intermediario",
    equipment: "Barra"
  },
  {
    id: "lib_peito_supino_inclinado",
    name: "Supino Inclinado",
    muscleGroup: "Peitoral",
    type: "Musculação",
    description: "Foco na parte superior do peitoral.",
    tips: "Inclinação 30-45°. Evite arquear demais as costas.",
    videoUrl: "https://www.youtube.com/watch?v=SrqOu55lrYU",
    difficulty: "intermediario",
    equipment: "Barra/Halteres"
  },
  {
    id: "lib_peito_crucifixo_halter",
    name: "Crucifixo com Halteres",
    muscleGroup: "Peitoral",
    type: "Musculação",
    description: "Isolamento do peitoral com ênfase no alongamento.",
    tips: "Leve flexão nos cotovelos, controle na descida.",
    videoUrl: "https://www.youtube.com/watch?v=eozdVDA78K0",
    difficulty: "iniciante",
    equipment: "Halteres"
  },
  {
    id: "lib_peito_crossover",
    name: "Crossover (Cabo)",
    muscleGroup: "Peitoral",
    type: "Musculação",
    description: "Isolamento do peitoral com cabo.",
    tips: "Pense em ‘abraçar’ à frente do corpo e contraia no final.",
    videoUrl: "https://www.youtube.com/watch?v=taI4XduLpTk",
    difficulty: "iniciante",
    equipment: "Cabo/Polia"
  },

  // =========================
  // COSTAS
  // =========================
  {
    id: "lib_costas_barra_fixa",
    name: "Barra Fixa",
    muscleGroup: "Costas",
    type: "Musculação",
    description: "Exercício composto para dorsais e força geral.",
    tips: "Puxe com cotovelos, evite balançar.",
    videoUrl: "https://www.youtube.com/watch?v=eGo4IYlbE5g",
    difficulty: "avancado",
    equipment: "Barra Fixa"
  },
  {
    id: "lib_costas_puxada_aberta",
    name: "Puxada Aberta",
    muscleGroup: "Costas",
    type: "Musculação",
    description: "Desenvolvimento da largura das costas.",
    tips: "Puxe até a altura do peito e controle a volta.",
    videoUrl: "https://www.youtube.com/watch?v=CAwf7n6Luuc",
    difficulty: "iniciante",
    equipment: "Máquina"
  },
  {
    id: "lib_costas_remada_curvada",
    name: "Remada Curvada",
    muscleGroup: "Costas",
    type: "Musculação",
    description: "Excelente para espessura das costas.",
    tips: "Costas retas, puxe em direção ao abdômen.",
    videoUrl: "https://www.youtube.com/watch?v=kBWAon7ItDw",
    difficulty: "intermediario",
    equipment: "Barra"
  },
  {
    id: "lib_costas_remada_baixa",
    name: "Remada Baixa",
    muscleGroup: "Costas",
    type: "Musculação",
    description: "Trabalha costas com foco em controle e contração.",
    tips: "Evite jogar o tronco. Contraia no final do movimento.",
    videoUrl: "https://www.youtube.com/watch?v=GZbfZ033f74",
    difficulty: "iniciante",
    equipment: "Cabo/Polia"
  },

  // =========================
  // OMBROS
  // =========================
  {
    id: "lib_ombro_desenvolvimento",
    name: "Desenvolvimento (Overhead Press)",
    muscleGroup: "Ombros",
    type: "Musculação",
    description: "Exercício composto principal para ombros.",
    tips: "Não trave cotovelos no topo. Controle a descida.",
    videoUrl: "https://www.youtube.com/watch?v=QAQ64hK4Xxs",
    difficulty: "intermediario",
    equipment: "Barra/Halteres"
  },
  {
    id: "lib_ombro_elevacao_lateral",
    name: "Elevação Lateral",
    muscleGroup: "Ombros",
    type: "Musculação",
    description: "Isolamento do deltoide lateral.",
    tips: "Suba até linha do ombro, sem roubar com tronco.",
    videoUrl: "https://www.youtube.com/watch?v=3VcKaXpzqRo",
    difficulty: "iniciante",
    equipment: "Halteres"
  },
  {
    id: "lib_ombro_remada_alta",
    name: "Remada Alta",
    muscleGroup: "Ombros",
    type: "Musculação",
    description: "Trabalha deltoide e trapézio.",
    tips: "Cotovelos sobem, não force punhos.",
    videoUrl: "https://www.youtube.com/watch?v=6yT45v6z8aM",
    difficulty: "intermediario",
    equipment: "Barra/Cabo"
  },

  // =========================
  // BÍCEPS
  // =========================
  {
    id: "lib_biceps_rosca_direta",
    name: "Rosca Direta",
    muscleGroup: "Bíceps",
    type: "Musculação",
    description: "Clássico para bíceps.",
    tips: "Cotovelos fixos. Evite balançar o corpo.",
    videoUrl: "https://www.youtube.com/watch?v=ykJmrZ5v0Oo",
    difficulty: "iniciante",
    equipment: "Barra"
  },
  {
    id: "lib_biceps_rosca_martelo",
    name: "Rosca Martelo",
    muscleGroup: "Bíceps",
    type: "Musculação",
    description: "Foco em braquial e antebraço.",
    tips: "Movimento controlado, punhos neutros.",
    videoUrl: "https://www.youtube.com/watch?v=zC3nLlEvin4",
    difficulty: "iniciante",
    equipment: "Halteres"
  },
  {
    id: "lib_biceps_rosca_scott",
    name: "Rosca Scott",
    muscleGroup: "Bíceps",
    type: "Musculação",
    description: "Isolamento forte do bíceps com banco Scott.",
    tips: "Não estenda totalmente se sentir desconforto no cotovelo.",
    videoUrl: "https://www.youtube.com/watch?v=J_9yG5z3pQI",
    difficulty: "intermediario",
    equipment: "Máquina/Barra"
  },

  // =========================
  // TRÍCEPS
  // =========================
  {
    id: "lib_triceps_pulley",
    name: "Tríceps Pulley",
    muscleGroup: "Tríceps",
    type: "Musculação",
    description: "Isolamento do tríceps com polia.",
    tips: "Cotovelos fixos. Estenda completamente sem perder controle.",
    videoUrl: "https://www.youtube.com/watch?v=2-LAMcpzODU",
    difficulty: "iniciante",
    equipment: "Polia"
  },
  {
    id: "lib_triceps_testa",
    name: "Tríceps Testa",
    muscleGroup: "Tríceps",
    type: "Musculação",
    description: "Excelente para massa de tríceps.",
    tips: "Cotovelos fechados. Movimento controlado.",
    videoUrl: "https://www.youtube.com/watch?v=d_KZxkY_0cM",
    difficulty: "intermediario",
    equipment: "Barra/Halteres"
  },
  {
    id: "lib_triceps_frances",
    name: "Tríceps Francês",
    muscleGroup: "Tríceps",
    type: "Musculação",
    description: "Foco na cabeça longa do tríceps.",
    tips: "Evite abrir muito os cotovelos. Controle a descida.",
    videoUrl: "https://www.youtube.com/watch?v=_gsUck-7M74",
    difficulty: "iniciante",
    equipment: "Halter"
  },

  // =========================
  // CORE / ABDÔMEN
  // =========================
  {
    id: "lib_core_prancha",
    name: "Prancha",
    muscleGroup: "Core",
    type: "Core",
    description: "Fortalece core, melhora estabilidade e postura.",
    tips: "Corpo alinhado, contraia abdômen e glúteos.",
    videoUrl: "https://www.youtube.com/watch?v=ASdvN_XEl_c",
    difficulty: "iniciante",
    equipment: "Peso Corporal"
  },
  {
    id: "lib_abd_abdominal_tradicional",
    name: "Abdominal Tradicional",
    muscleGroup: "Abdômen",
    type: "Abdominal",
    description: "Trabalha reto abdominal.",
    tips: "Não puxe o pescoço. Suba contraindo abdômen.",
    videoUrl: "https://www.youtube.com/watch?v=1919eTCoESo",
    difficulty: "iniciante",
    equipment: "Peso Corporal"
  },
  {
    id: "lib_abd_elevacao_pernas",
    name: "Elevação de Pernas",
    muscleGroup: "Abdômen",
    type: "Abdominal",
    description: "Foco em abdômen inferior e controle do core.",
    tips: "Evite arquear a lombar. Controle a descida.",
    videoUrl: "https://www.youtube.com/watch?v=JB2oyawG9KI",
    difficulty: "intermediario",
    equipment: "Peso Corporal"
  },
  {
    id: "lib_abd_bicicleta",
    name: "Abdominal Bicicleta",
    muscleGroup: "Abdômen",
    type: "Abdominal",
    description: "Trabalha reto abdominal e oblíquos.",
    tips: "Movimento controlado, sem puxar o pescoço.",
    videoUrl: "https://www.youtube.com/watch?v=9FGilxCbdz8",
    difficulty: "iniciante",
    equipment: "Peso Corporal"
  },

  // =========================
  // CARDIO - Contínuo
  // =========================
  {
    id: "lib_cardio_caminhada",
    name: "Caminhada",
    muscleGroup: "Cardio",
    type: "Cardio",
    description: "Cardio leve a moderado, bom para condicionamento e emagrecimento.",
    tips: "Postura ereta, mantenha um ritmo consistente.",
    videoUrl: "https://www.youtube.com/watch?v=V2J5p0ZtFqk",
    difficulty: "iniciante",
    equipment: "Nenhum"
  },
  {
    id: "lib_cardio_corrida",
    name: "Corrida",
    muscleGroup: "Cardio",
    type: "Cardio",
    description: "Cardio mais intenso para desempenho e resistência.",
    tips: "Aumente intensidade gradualmente e cuide da respiração.",
    videoUrl: "https://www.youtube.com/watch?v=R0YqXyG0J1c",
    difficulty: "intermediario",
    equipment: "Nenhum"
  },
  {
    id: "lib_cardio_bike",
    name: "Bike Ergométrica",
    muscleGroup: "Cardio",
    type: "Cardio",
    description: "Baixo impacto, bom para pernas e condicionamento.",
    tips: "Ajuste banco e mantenha cadência confortável.",
    videoUrl: "https://www.youtube.com/watch?v=xkCJkR3Wjjc",
    difficulty: "iniciante",
    equipment: "Bike"
  },
  {
    id: "lib_cardio_eliptico",
    name: "Elíptico",
    muscleGroup: "Cardio",
    type: "Cardio",
    description: "Cardio com baixo impacto e movimento completo.",
    tips: "Use braços e pernas de forma coordenada.",
    videoUrl: "https://www.youtube.com/watch?v=7qXG4l1YcYQ",
    difficulty: "iniciante",
    equipment: "Elíptico"
  },

  // =========================
  // CARDIO - HIIT
  // =========================
  {
    id: "lib_hiit_bursts",
    name: "HIIT (Sprints + Pausas)",
    muscleGroup: "Cardio",
    type: "Cardio",
    description: "Intervalos de alta intensidade para condicionamento e queima calórica.",
    tips: "Faça sprints curtos e recuperações controladas. Respeite seus limites.",
    videoUrl: "https://www.youtube.com/watch?v=ml6cT4AZdqI",
    difficulty: "intermediario",
    equipment: "Nenhum"
  },

  // =========================
  // FUNCIONAL
  // =========================
  {
    id: "lib_funcional_polichinelo",
    name: "Polichinelo",
    muscleGroup: "Cardio",
    type: "Funcional",
    description: "Exercício simples para aquecimento e cardio.",
    tips: "Mantenha ritmo constante e aterrisse suave.",
    videoUrl: "https://www.youtube.com/watch?v=c4DAnQ6DtF8",
    difficulty: "iniciante",
    equipment: "Nenhum"
  },
  {
    id: "lib_funcional_mountain_climber",
    name: "Mountain Climber",
    muscleGroup: "Cardio",
    type: "Funcional",
    description: "Trabalha core e cardio ao mesmo tempo.",
    tips: "Mantenha quadril estável e mãos firmes.",
    videoUrl: "https://www.youtube.com/watch?v=nmwgirgXLYM",
    difficulty: "intermediario",
    equipment: "Nenhum"
  },
  {
    id: "lib_funcional_burpee",
    name: "Burpee",
    muscleGroup: "Cardio",
    type: "Funcional",
    description: "Alta intensidade, trabalha corpo todo.",
    tips: "Faça com técnica e reduza ritmo se perder controle.",
    videoUrl: "https://www.youtube.com/watch?v=TU8QYVW0gDU",
    difficulty: "avancado",
    equipment: "Nenhum"
  },

  // =========================
  // MOBILIDADE / ALONGAMENTO
  // =========================
  {
    id: "lib_mob_alongamento",
    name: "Alongamento (Geral)",
    muscleGroup: "Mobilidade",
    type: "Mobilidade",
    description: "Melhora flexibilidade e recuperação.",
    tips: "Respire fundo e evite dor aguda.",
    videoUrl: "https://www.youtube.com/watch?v=sTANio_2E0Q",
    difficulty: "iniciante",
    equipment: "Nenhum"
  },
  {
    id: "lib_mob_yoga",
    name: "Yoga (Básico)",
    muscleGroup: "Mobilidade",
    type: "Mobilidade",
    description: "Mobilidade + respiração + controle corporal.",
    tips: "Movimentos lentos e alinhados com a respiração.",
    videoUrl: "https://www.youtube.com/watch?v=v7AYKMP6rOE",
    difficulty: "iniciante",
    equipment: "Tapete"
  },

  // =========================
  // ESPORTES
  // =========================
  {
    id: "lib_esporte_futebol",
    name: "Futebol",
    muscleGroup: "Cardio",
    type: "Esporte",
    description: "Esporte com alta demanda cardiovascular e agilidade.",
    tips: "Hidrate-se e faça aquecimento antes.",
    videoUrl: "https://www.youtube.com/watch?v=1o3b7cV9y8g",
    difficulty: "intermediario",
    equipment: "Bola"
  },
  {
    id: "lib_esporte_boxe",
    name: "Boxe (Treino)",
    muscleGroup: "Cardio",
    type: "Esporte",
    description: "Ótimo cardio, coordenação e força.",
    tips: "Comece leve e priorize técnica.",
    videoUrl: "https://www.youtube.com/watch?v=8E-7d4Q2n7U",
    difficulty: "intermediario",
    equipment: "Nenhum/Luvas"
  }
];

export default exercisesLibrary;
