# 🏋️ Daily Fit - MVP

Sistema completo de controle de treino, hábitos e evolução física.

## 🎯 Funcionalidades Implementadas (Fase 1 - MVP)

### ✅ Onboarding
- Tela de boas-vindas
- Cadastro de dados pessoais (nome, email, telefone)
- Configuração de dias e tipos de treino por semana

### ✅ Dashboard (Home)
- Botão "Treinar Hoje" destacado
- Resumo semanal de treinos
- Contador de sequência (streak)
- Tempo total de treino
- Últimos treinos realizados
- Estatísticas do mês

### ✅ Treinos
- Criar treinos manualmente por dia da semana
- Editar treinos existentes
- Excluir treinos
- Visualizar exercícios do treino
- Biblioteca de 20 exercícios de exemplo

### ✅ Execução de Treino
- Cronômetro em tempo real
- Checklist de exercícios
- Campo de peso editável por exercício
- Observações individuais por exercício
- Comentário geral do treino
- Barra de progresso
- Informações dos exercícios (músculo, vídeo)
- Salvar treino completo no histórico

### ✅ Calendário
- Visualização do histórico completo
- Contador de sequência de dias
- Total de treinos no mês
- Lista de treinos realizados

### ✅ Hábitos
- Controle de hidratação (meta + copos)
- Barra de progresso de hidratação
- Lista de suplementos customizáveis
- Marcação diária de suplementos tomados

### ✅ Perfil
- Dados pessoais do usuário
- Estatísticas gerais (total, sequência, tempo)
- Configurações de treino e hidratação

## 🛠️ Tecnologias Utilizadas

- **React 18** - Framework frontend
- **Vite** - Build tool
- **Tailwind CSS** - Estilização
- **Lucide React** - Ícones
- **localStorage** - Persistência de dados local
- **Context API** - Gerenciamento de estado

## 📦 Instalação

```bash
# Instalar dependências
npm install

# Rodar em desenvolvimento
npm run dev

# Build para produção
npm run build

# Preview da build
npm run preview
```

## 📂 Estrutura do Projeto

```
dailyfit/
├── src/
│   ├── components/
│   │   ├── onboarding/          # Fluxo de cadastro inicial
│   │   ├── layout/               # Navbar, Header
│   │   ├── dashboard/            # Tela principal
│   │   ├── treinos/              # Treinos e execução
│   │   ├── calendario/           # Histórico
│   │   ├── habitos/              # Hidratação e suplementos
│   │   └── perfil/               # Perfil do usuário
│   ├── contexts/
│   │   └── AppContext.jsx        # Estado global
│   ├── data/
│   │   └── exercisesLibrary.js   # Biblioteca de exercícios
│   ├── utils/
│   │   ├── storage.js            # Funções de localStorage
│   │   └── helpers.js            # Utilitários gerais
│   ├── App.jsx                   # Componente principal
│   ├── main.jsx                  # Entry point
│   └── index.css                 # Estilos globais
├── index.html
├── package.json
├── vite.config.js
├── tailwind.config.js
└── postcss.config.js
```

## 🎨 Design

- **Dark Mode** por padrão
- Cores principais:
  - Background: `#0a0a0a`
  - Surface: `#1a1a1a`
  - Primary (azul): `#3b82f6`
  - Success (verde): `#10b981`
  - Destaque (laranja): `#f59e0b`

## 💾 Estrutura de Dados

Os dados são armazenados no localStorage com as seguintes chaves:

- `dailyfit_user` - Dados do usuário
- `dailyfit_config` - Configurações
- `dailyfit_workouts` - Treinos cadastrados
- `dailyfit_exercises_library` - Biblioteca de exercícios
- `dailyfit_workout_history` - Histórico de treinos
- `dailyfit_habits_history` - Hábitos por data
- `dailyfit_supplements` - Lista de suplementos

## 🚀 Próximas Fases

### Fase 2 (Futuro)
- Upload de planilha (CSV/Excel)
- OCR para imagem do treino
- Geração de PDF
- Geração de imagem compartilhável estilizada
- Biblioteca de exercícios expandida
- Notificações PWA

### Fase 3 (Futuro)
- Backend com sincronização
- Múltiplos dispositivos
- Versão mobile nativa
- Funcionalidades sociais

## 📱 PWA Ready

O projeto está estruturado para ser convertido em PWA futuramente:
- Estrutura responsiva
- Design mobile-first
- localStorage para funcionamento offline
- Manifest.json preparado

## 🔄 Migração para Backend

A arquitetura foi pensada para facilitar migração futura:
- Toda lógica de dados está centralizada em `utils/storage.js`
- Funções abstraídas e reutilizáveis
- Fácil substituição de localStorage por API calls

## 📄 Licença

Projeto pessoal - Daily Fit MVP v1.0.0

---

**Desenvolvido com ❤️ por Claude + Anthropic**
