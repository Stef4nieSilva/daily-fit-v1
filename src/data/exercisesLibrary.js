// Biblioteca de exercícios de exemplo para demonstração
// Futuramente será alimentada pelo usuário

export const exercisesLibrary = [
  // PEITO
  {
    id: "lib_ex_001",
    name: "Supino Reto",
    muscleGroup: "Peitoral",
    description: "Exercício composto fundamental para desenvolvimento do peitoral maior.",
    tips: "Mantenha os pés firmes no chão, escápulas retraídas e controle a descida da barra.",
    videoUrl: "https://www.youtube.com/watch?v=rT7DgCr-3pg",
    difficulty: "intermediario",
    equipment: "Barra",
    createdAt: new Date().toISOString()
  },
  {
    id: "lib_ex_002",
    name: "Supino Inclinado",
    muscleGroup: "Peitoral",
    description: "Foca na parte superior do peitoral.",
    tips: "Inclinação de 30-45 graus. Evite arquear demais as costas.",
    videoUrl: "https://www.youtube.com/watch?v=SrqOu55lrYU",
    difficulty: "intermediario",
    equipment: "Barra",
    createdAt: new Date().toISOString()
  },
  {
    id: "lib_ex_003",
    name: "Crucifixo com Halteres",
    muscleGroup: "Peitoral",
    description: "Isolamento do peitoral com ênfase no alongamento.",
    tips: "Mantenha uma leve flexão nos cotovelos. Controle o movimento.",
    videoUrl: "https://www.youtube.com/watch?v=eozdVDA78K0",
    difficulty: "iniciante",
    equipment: "Halteres",
    createdAt: new Date().toISOString()
  },
  
  // COSTAS
  {
    id: "lib_ex_004",
    name: "Barra Fixa",
    muscleGroup: "Costas",
    description: "Exercício composto para desenvolvimento dorsal completo.",
    tips: "Pegada pronada, puxe com os cotovelos. Evite balançar o corpo.",
    videoUrl: "https://www.youtube.com/watch?v=eGo4IYlbE5g",
    difficulty: "avancado",
    equipment: "Barra Fixa",
    createdAt: new Date().toISOString()
  },
  {
    id: "lib_ex_005",
    name: "Remada Curvada",
    muscleGroup: "Costas",
    description: "Exercício composto para espessura das costas.",
    tips: "Joelhos levemente flexionados, costas retas. Puxe em direção ao abdômen.",
    videoUrl: "https://www.youtube.com/watch?v=kBWAon7ItDw",
    difficulty: "intermediario",
    equipment: "Barra",
    createdAt: new Date().toISOString()
  },
  {
    id: "lib_ex_006",
    name: "Pulldown",
    muscleGroup: "Costas",
    description: "Desenvolvimento da largura das costas.",
    tips: "Pegada larga, puxe até a altura do peitoral. Controle a subida.",
    videoUrl: "https://www.youtube.com/watch?v=CAwf7n6Luuc",
    difficulty: "iniciante",
    equipment: "Máquina",
    createdAt: new Date().toISOString()
  },
  
  // PERNAS
  {
    id: "lib_ex_007",
    name: "Agachamento Livre",
    muscleGroup: "Pernas",
    description: "Rei dos exercícios. Trabalha todo corpo inferior.",
    tips: "Pés na largura dos ombros, desça até paralelo. Joelhos alinhados com os pés.",
    videoUrl: "https://www.youtube.com/watch?v=ultWZbUMPL8",
    difficulty: "avancado",
    equipment: "Barra",
    createdAt: new Date().toISOString()
  },
  {
    id: "lib_ex_008",
    name: "Leg Press 45°",
    muscleGroup: "Pernas",
    description: "Exercício composto para quadríceps e glúteos.",
    tips: "Pés na parte superior da plataforma. Desça até 90 graus.",
    videoUrl: "https://www.youtube.com/watch?v=IZxyjW7MPJQ",
    difficulty: "iniciante",
    equipment: "Máquina",
    createdAt: new Date().toISOString()
  },
  {
    id: "lib_ex_009",
    name: "Cadeira Extensora",
    muscleGroup: "Pernas",
    description: "Isolamento do quadríceps.",
    tips: "Controle a descida. Evite travar os joelhos no topo.",
    videoUrl: "https://www.youtube.com/watch?v=YyvSfVjQeL0",
    difficulty: "iniciante",
    equipment: "Máquina",
    createdAt: new Date().toISOString()
  },
  {
    id: "lib_ex_010",
    name: "Cadeira Flexora",
    muscleGroup: "Pernas",
    description: "Isolamento dos posteriores de coxa.",
    tips: "Quadril bem apoiado. Controle o movimento em ambas as fases.",
    videoUrl: "https://www.youtube.com/watch?v=1Tq3QdYUuHs",
    difficulty: "iniciante",
    equipment: "Máquina",
    createdAt: new Date().toISOString()
  },
  
  // OMBROS
  {
    id: "lib_ex_011",
    name: "Desenvolvimento com Barra",
    muscleGroup: "Ombros",
    description: "Exercício composto principal para ombros.",
    tips: "Pegada um pouco mais larga que os ombros. Não trave os cotovelos no topo.",
    videoUrl: "https://www.youtube.com/watch?v=QAQ64hK4Xxs",
    difficulty: "intermediario",
    equipment: "Barra",
    createdAt: new Date().toISOString()
  },
  {
    id: "lib_ex_012",
    name: "Elevação Lateral",
    muscleGroup: "Ombros",
    description: "Isolamento do deltoide lateral.",
    tips: "Cotovelos levemente flexionados. Eleve até a altura dos ombros.",
    videoUrl: "https://www.youtube.com/watch?v=3VcKaXpzqRo",
    difficulty: "iniciante",
    equipment: "Halteres",
    createdAt: new Date().toISOString()
  },
  
  // BÍCEPS
  {
    id: "lib_ex_013",
    name: "Rosca Direta",
    muscleGroup: "Bíceps",
    description: "Exercício clássico para bíceps.",
    tips: "Cotovelos fixos ao lado do corpo. Evite balançar.",
    videoUrl: "https://www.youtube.com/watch?v=ykJmrZ5v0Oo",
    difficulty: "iniciante",
    equipment: "Barra",
    createdAt: new Date().toISOString()
  },
  {
    id: "lib_ex_014",
    name: "Rosca Alternada",
    muscleGroup: "Bíceps",
    description: "Trabalho unilateral do bíceps.",
    tips: "Supine o punho durante a subida. Controle a descida.",
    videoUrl: "https://www.youtube.com/watch?v=sAq_ocpRh_I",
    difficulty: "iniciante",
    equipment: "Halteres",
    createdAt: new Date().toISOString()
  },
  
  // TRÍCEPS
  {
    id: "lib_ex_015",
    name: "Tríceps Pulley",
    muscleGroup: "Tríceps",
    description: "Isolamento do tríceps com polia.",
    tips: "Cotovelos fixos. Estenda completamente os braços.",
    videoUrl: "https://www.youtube.com/watch?v=2-LAMcpzODU",
    difficulty: "iniciante",
    equipment: "Polia",
    createdAt: new Date().toISOString()
  },
  {
    id: "lib_ex_016",
    name: "Tríceps Testa",
    muscleGroup: "Tríceps",
    description: "Exercício eficiente para massa de tríceps.",
    tips: "Mantenha os cotovelos fixos. Controle bem a descida.",
    videoUrl: "https://www.youtube.com/watch?v=d_KZxkY_0cM",
    difficulty: "intermediario",
    equipment: "Barra",
    createdAt: new Date().toISOString()
  },
  
  // ABDÔMEN
  {
    id: "lib_ex_017",
    name: "Abdominal Supra",
    muscleGroup: "Abdômen",
    description: "Exercício básico para reto abdominal.",
    tips: "Contraia o abdômen, não force o pescoço.",
    videoUrl: "https://www.youtube.com/watch?v=1919eTCoESo",
    difficulty: "iniciante",
    equipment: "Peso Corporal",
    createdAt: new Date().toISOString()
  },
  {
    id: "lib_ex_018",
    name: "Prancha Isométrica",
    muscleGroup: "Abdômen",
    description: "Fortalecimento do core completo.",
    tips: "Corpo alinhado, cotovelos sob os ombros. Contraia o abdômen.",
    videoUrl: "https://www.youtube.com/watch?v=ASdvN_XEl_c",
    difficulty: "iniciante",
    equipment: "Peso Corporal",
    createdAt: new Date().toISOString()
  },
  
  // CARDIO
  {
    id: "lib_ex_019",
    name: "Esteira",
    muscleGroup: "Cardio",
    description: "Exercício cardiovascular de baixo impacto.",
    tips: "Mantenha postura ereta. Varie velocidade e inclinação.",
    videoUrl: "https://www.youtube.com/watch?v=8AZ-Li60CRg",
    difficulty: "iniciante",
    equipment: "Esteira",
    createdAt: new Date().toISOString()
  },
  {
    id: "lib_ex_020",
    name: "Bike Ergométrica",
    muscleGroup: "Cardio",
    description: "Exercício cardiovascular com foco em membros inferiores.",
    tips: "Ajuste o selim na altura correta. Mantenha cadência constante.",
    videoUrl: "https://www.youtube.com/watch?v=xkCJkR3Wjjc",
    difficulty: "iniciante",
    equipment: "Bike",
    createdAt: new Date().toISOString()
  }
];

export default exercisesLibrary;
