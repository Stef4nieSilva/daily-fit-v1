// src/data/exercisesLibrary.js
// Base completa, organizada e pronta para usar no select do app

const exercisesLibrary = [
  // PERNAS  Quadríceps
  { id: "ex_agachamento_livre", name: "Agachamento Livre", muscleGroup: "Quadríceps", type: "Musculação" },
  { id: "ex_agachamento_frontal", name: "Agachamento Frontal", muscleGroup: "Quadríceps", type: "Musculação" },
  { id: "ex_agachamento_smith", name: "Agachamento no Smith", muscleGroup: "Quadríceps", type: "Musculação" },
  { id: "ex_agachamento_hack", name: "Agachamento Hack", muscleGroup: "Quadríceps", type: "Musculação" },
  { id: "ex_leg_press_45", name: "Leg Press 45°", muscleGroup: "Quadríceps", type: "Musculação" },
  { id: "ex_leg_press_horizontal", name: "Leg Press Horizontal", muscleGroup: "Quadríceps", type: "Musculação" },
  { id: "ex_cadeira_extensora", name: "Cadeira Extensora", muscleGroup: "Quadríceps", type: "Musculação" },
  { id: "ex_afundo", name: "Afundo", muscleGroup: "Quadríceps", type: "Musculação" },
  { id: "ex_afundo_andando", name: "Afundo Andando", muscleGroup: "Quadríceps", type: "Musculação" },
  { id: "ex_passada", name: "Passada", muscleGroup: "Quadríceps", type: "Musculação" },
  { id: "ex_step_up", name: "Step Up", muscleGroup: "Quadríceps", type: "Musculação" },

  // PERNAS  Posterior de coxa
  { id: "ex_mesa_flexora", name: "Mesa Flexora", muscleGroup: "Posterior de coxa", type: "Musculação" },
  { id: "ex_cadeira_flexora", name: "Cadeira Flexora", muscleGroup: "Posterior de coxa", type: "Musculação" },
  { id: "ex_stiff", name: "Stiff", muscleGroup: "Posterior de coxa", type: "Musculação" },
  { id: "ex_terra_romeno", name: "Levantamento Terra Romeno", muscleGroup: "Posterior de coxa", type: "Musculação" },
  { id: "ex_good_morning", name: "Good Morning", muscleGroup: "Posterior de coxa", type: "Musculação" },

  // PERNAS  Glúteos
  { id: "ex_elevacao_pelvica", name: "Elevação Pélvica", muscleGroup: "Glúteos", type: "Musculação" },
  { id: "ex_gluteo_cabo", name: "Glúteo no Cabo", muscleGroup: "Glúteos", type: "Musculação" },
  { id: "ex_gluteo_maquina", name: "Glúteo na Máquina", muscleGroup: "Glúteos", type: "Musculação" },
  { id: "ex_bulgaro", name: "Agachamento Búlgaro", muscleGroup: "Glúteos", type: "Musculação" },
  { id: "ex_coice_gluteo", name: "Coice de Glúteo", muscleGroup: "Glúteos", type: "Musculação" },
  { id: "ex_abducao_cabo", name: "Abdução no Cabo", muscleGroup: "Glúteos", type: "Musculação" },

  // PERNAS  Adutores e Abdutores
  { id: "ex_cadeira_adutora", name: "Cadeira Adutora", muscleGroup: "Adutores", type: "Musculação" },
  { id: "ex_cadeira_abdutora", name: "Cadeira Abdutora", muscleGroup: "Abdutores", type: "Musculação" },
  { id: "ex_agachamento_sumo", name: "Agachamento Sumo", muscleGroup: "Adutores", type: "Musculação" },

  // PERNAS  Panturrilha
  { id: "ex_panturrilha_em_pe", name: "Panturrilha em Pé", muscleGroup: "Panturrilha", type: "Musculação" },
  { id: "ex_panturrilha_sentado", name: "Panturrilha Sentado", muscleGroup: "Panturrilha", type: "Musculação" },
  { id: "ex_panturrilha_legpress", name: "Panturrilha no Leg Press", muscleGroup: "Panturrilha", type: "Musculação" },
  { id: "ex_panturrilha_unilateral", name: "Panturrilha Unilateral", muscleGroup: "Panturrilha", type: "Musculação" },

  // PEITO
  { id: "ex_supino_reto_barra", name: "Supino Reto com Barra", muscleGroup: "Peito", type: "Musculação" },
  { id: "ex_supino_reto_maquina", name: "Supino Reto na Máquina", muscleGroup: "Peito", type: "Musculação" },
  { id: "ex_supino_inclinado_halter", name: "Supino Inclinado com Halter", muscleGroup: "Peito", type: "Musculação" },
  { id: "ex_supino_inclinado_barra", name: "Supino Inclinado com Barra", muscleGroup: "Peito", type: "Musculação" },
  { id: "ex_supino_declinado", name: "Supino Declinado", muscleGroup: "Peito", type: "Musculação" },
  { id: "ex_crucifixo_halter", name: "Crucifixo com Halter", muscleGroup: "Peito", type: "Musculação" },
  { id: "ex_crucifixo_maquina", name: "Crucifixo na Máquina", muscleGroup: "Peito", type: "Musculação" },
  { id: "ex_cross_over", name: "Cross Over", muscleGroup: "Peito", type: "Musculação" },
  { id: "ex_peck_deck", name: "Peck Deck", muscleGroup: "Peito", type: "Musculação" },

  // COSTAS
  { id: "ex_puxada_aberta", name: "Puxada Aberta Barra Reta", muscleGroup: "Costas", type: "Musculação" },
  { id: "ex_puxada_fechada", name: "Puxada Fechada", muscleGroup: "Costas", type: "Musculação" },
  { id: "ex_puxada_neutra", name: "Puxada Neutra", muscleGroup: "Costas", type: "Musculação" },
  { id: "ex_remada_curvada", name: "Remada Curvada", muscleGroup: "Costas", type: "Musculação" },
  { id: "ex_remada_unilateral", name: "Remada Unilateral", muscleGroup: "Costas", type: "Musculação" },
  { id: "ex_remada_baixa_maquina", name: "Remada Baixa na Máquina", muscleGroup: "Costas", type: "Musculação" },
  { id: "ex_remada_neutra_maquina", name: "Remada Neutra na Máquina", muscleGroup: "Costas", type: "Musculação" },
  { id: "ex_remada_cavalinho", name: "Remada Cavalinho", muscleGroup: "Costas", type: "Musculação" },
  { id: "ex_pullover", name: "Pullover", muscleGroup: "Costas", type: "Musculação" },

  // OMBROS
  { id: "ex_elevacao_lateral", name: "Elevação Lateral", muscleGroup: "Ombros", type: "Musculação" },
  { id: "ex_elevacao_frontal", name: "Elevação Frontal", muscleGroup: "Ombros", type: "Musculação" },
  { id: "ex_elevacao_lateral_inclinada", name: "Elevação Lateral Inclinada", muscleGroup: "Ombros", type: "Musculação" },
  { id: "ex_desenvolvimento_halter", name: "Desenvolvimento com Halteres", muscleGroup: "Ombros", type: "Musculação" },
  { id: "ex_desenvolvimento_barra", name: "Desenvolvimento com Barra", muscleGroup: "Ombros", type: "Musculação" },
  { id: "ex_desenvolvimento_maquina", name: "Desenvolvimento na Máquina", muscleGroup: "Ombros", type: "Musculação" },
  { id: "ex_remada_alta", name: "Remada Alta", muscleGroup: "Ombros", type: "Musculação" },
  { id: "ex_elevacao_lateral_cabo", name: "Elevação Lateral no Cabo", muscleGroup: "Ombros", type: "Musculação" },

  // BÍCEPS
  { id: "ex_rosca_direta_barra", name: "Rosca Direta com Barra", muscleGroup: "Bíceps", type: "Musculação" },
  { id: "ex_rosca_direta_polia", name: "Rosca Direta na Polia", muscleGroup: "Bíceps", type: "Musculação" },
  { id: "ex_rosca_alternada", name: "Rosca Alternada", muscleGroup: "Bíceps", type: "Musculação" },
  { id: "ex_rosca_martelo", name: "Rosca Martelo", muscleGroup: "Bíceps", type: "Musculação" },
  { id: "ex_rosca_concentrada", name: "Rosca Concentrada", muscleGroup: "Bíceps", type: "Musculação" },
  { id: "ex_rosca_scott", name: "Rosca Scott", muscleGroup: "Bíceps", type: "Musculação" },
  { id: "ex_rosca_21", name: "Rosca 21", muscleGroup: "Bíceps", type: "Musculação" },

  // TRÍCEPS
  { id: "ex_triceps_corda", name: "Tríceps Corda", muscleGroup: "Tríceps", type: "Musculação" },
  { id: "ex_triceps_testa_halter", name: "Tríceps Testa com Halter", muscleGroup: "Tríceps", type: "Musculação" },
  { id: "ex_triceps_testa_barra", name: "Tríceps Testa com Barra", muscleGroup: "Tríceps", type: "Musculação" },
  { id: "ex_triceps_frances", name: "Tríceps Francês", muscleGroup: "Tríceps", type: "Musculação" },
  { id: "ex_triceps_banco", name: "Tríceps Banco", muscleGroup: "Tríceps", type: "Musculação" },
  { id: "ex_mergulho", name: "Mergulho", muscleGroup: "Tríceps", type: "Musculação" },
  { id: "ex_triceps_pulley", name: "Tríceps Pulley", muscleGroup: "Tríceps", type: "Musculação" },

  // ABDOMINAL  Superior
  { id: "ex_abdominal_tradicional", name: "Abdominal Tradicional", muscleGroup: "Abdômen", type: "Abdominal" },
  { id: "ex_abdominal_com_peso", name: "Abdominal com Peso", muscleGroup: "Abdômen", type: "Abdominal" },
  { id: "ex_abdominal_maquina", name: "Abdominal na Máquina", muscleGroup: "Abdômen", type: "Abdominal" },
  { id: "ex_abdominal_bola", name: "Abdominal na Bola", muscleGroup: "Abdômen", type: "Abdominal" },

  // ABDOMINAL  Inferior
  { id: "ex_elevacao_pernas", name: "Elevação de Pernas", muscleGroup: "Abdômen", type: "Abdominal" },
  { id: "ex_infra_banco", name: "Infra no Banco", muscleGroup: "Abdômen", type: "Abdominal" },
  { id: "ex_infra_alternado", name: "Infra Alternado", muscleGroup: "Abdômen", type: "Abdominal" },
  { id: "ex_elevacao_pernas_suspenso", name: "Elevação de Pernas Suspenso", muscleGroup: "Abdômen", type: "Abdominal" },

  // ABDOMINAL  Oblíquo
  { id: "ex_obliquo", name: "Abdominal Oblíquo", muscleGroup: "Abdômen", type: "Abdominal" },
  { id: "ex_bicicleta", name: "Abdominal Bicicleta", muscleGroup: "Abdômen", type: "Abdominal" },
  { id: "ex_rotacao_tronco", name: "Rotação de Tronco", muscleGroup: "Abdômen", type: "Abdominal" },
  { id: "ex_woodchopper", name: "Woodchopper no Cabo", muscleGroup: "Abdômen", type: "Abdominal" },

  // CORE  Estabilidade
  { id: "ex_prancha", name: "Prancha", muscleGroup: "Core", type: "Core" },
  { id: "ex_prancha_lateral", name: "Prancha Lateral", muscleGroup: "Core", type: "Core" },
  { id: "ex_dead_bug", name: "Dead Bug", muscleGroup: "Core", type: "Core" },
  { id: "ex_bird_dog", name: "Bird Dog", muscleGroup: "Core", type: "Core" },
  { id: "ex_hollow_body", name: "Hollow Body", muscleGroup: "Core", type: "Core" },

  // CARDIO  Contínuo 
  { id: "ex_caminhada", name: "Caminhada", muscleGroup: "Cardio", type: "Cardio" },
  { id: "ex_corrida", name: "Corrida", muscleGroup: "Cardio", type: "Cardio" },
  { id: "ex_bike", name: "Bike", muscleGroup: "Cardio", type: "Cardio" },
  { id: "ex_esteira", name: "Esteira", muscleGroup: "Cardio", type: "Cardio" },
  { id: "ex_eliptico", name: "Elíptico", muscleGroup: "Cardio", type: "Cardio" },
  { id: "ex_escada", name: "Escada", muscleGroup: "Cardio", type: "Cardio" },
  { id: "ex_remo", name: "Remo Ergométrico", muscleGroup: "Cardio", type: "Cardio" },

  // CARDIO  HIIT
  { id: "ex_hiit_esteira", name: "HIIT na Esteira", muscleGroup: "Cardio", type: "Cardio" },
  { id: "ex_hiit_bike", name: "HIIT na Bike", muscleGroup: "Cardio", type: "Cardio" },
  { id: "ex_sprint_caminhada", name: "Sprint e Caminhada", muscleGroup: "Cardio", type: "Cardio" },

  // CARDIO  Funcional
  { id: "ex_polichinelo", name: "Polichinelo", muscleGroup: "Cardio", type: "Funcional" },
  { id: "ex_corrida_estacionaria", name: "Corrida Estacionária", muscleGroup: "Cardio", type: "Funcional" },
  { id: "ex_mountain_climber", name: "Mountain Climber", muscleGroup: "Cardio", type: "Funcional" },
  { id: "ex_burpee", name: "Burpee", muscleGroup: "Cardio", type: "Funcional" },
  { id: "ex_jump_squat", name: "Jump Squat", muscleGroup: "Cardio", type: "Funcional" },
  { id: "ex_skipping", name: "Skipping", muscleGroup: "Cardio", type: "Funcional" },

  // ESPORTE e MOBILIDADE
  { id: "ex_mobilidade", name: "Mobilidade", muscleGroup: "Mobilidade", type: "Esporte" },
  { id: "ex_alongamento", name: "Alongamento", muscleGroup: "Mobilidade", type: "Esporte" },
  { id: "ex_yoga", name: "Yoga", muscleGroup: "Mobilidade", type: "Esporte" },
  { id: "ex_pilates", name: "Pilates", muscleGroup: "Mobilidade", type: "Esporte" },
  { id: "ex_nadacao", name: "Natação", muscleGroup: "Cardio", type: "Esporte" },
  { id: "ex_boxe", name: "Boxe", muscleGroup: "Cardio", type: "Esporte" },
  { id: "ex_futebol", name: "Futebol", muscleGroup: "Cardio", type: "Esporte" },
  { id: "ex_volei", name: "Vôlei", muscleGroup: "Cardio", type: "Esporte" }
];

export default exercisesLibrary;
