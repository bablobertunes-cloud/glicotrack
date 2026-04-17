# GlicoTrack — App de Monitoramento de Glicemia

## Visão Geral

App web responsivo para registro e monitoramento de glicemia, voltado para pacientes diabéticos. Funciona em qualquer dispositivo (desktop, tablet, celular) e requer conexão com internet.

---

## Público-Alvo

- Pacientes diabéticos que fazem controle de glicemia
- Uso pessoal, sem foco comercial

---

## Funcionalidades

### Autenticação
- Múltiplos usuários com cadastro e login individual
- Cada usuário vê apenas seus próprios dados

### Registro de Glicemia
Campos do formulário de registro:

| Campo | Obrigatório |
|---|---|
| Valor da glicemia (mg/dL) | Sim |
| Data e horário da medição | Sim |
| Momento do dia (jejum, pré-refeição, pós-refeição, antes de dormir) | Não |
| O que comeu | Não |
| Dose de insulina tomada | Não |
| Sintomas (tontura, fraqueza, etc.) | Não |

### Visualização e Histórico
- Listagem de medições com filtro por período
- Gráficos de evolução (por dia, semana e mês)

### Alertas
- Alerta visual quando glicemia está acima ou abaixo de limites configuráveis pelo usuário
- Limites padrão sugeridos (ajustáveis):
  - Hipoglicemia: abaixo de 70 mg/dL
  - Hiperglicemia: acima de 180 mg/dL

### Exportação
- Exportar histórico em PDF e/ou planilha (.csv) para levar ao médico

---

## Requisitos Não-Funcionais

- **Responsividade**: funciona em qualquer tamanho de tela (mobile-first)
- **Idioma**: Português (Brasil)
- **Conectividade**: requer internet (sem modo offline)
- **Dados**: armazenados na nuvem, acessíveis de qualquer dispositivo com login

---

## Stack Tecnológica (Recomendada para Iniciante)

| Camada | Tecnologia | Motivo |
|---|---|---|
| Frontend | React + Vite | Mais popular, fácil de aprender, muito material de apoio |
| UI / Estilo | Chakra UI | Componentes prontos, coloridos, responsivos por padrão |
| Backend + Banco + Auth | Firebase (Firestore + Auth) | Gratuito, sem servidor para configurar, ideal para iniciantes |
| Gráficos | Recharts | Simples, integra bem com React |
| Exportação PDF | jsPDF | Biblioteca leve e popular |
| Hosting | Firebase Hosting ou Vercel | Gratuito, deploy simples |

---

## Contexto de Desenvolvimento

- Desenvolvedor: solo, iniciante
- Prazo: pessoal, sem urgência
- Orçamento de infraestrutura: gratuito
- Conhecimento de domínio (diabetes): limitado — validar limites clínicos com fontes confiáveis antes de implementar alertas

---

## Referências Clínicas (a validar)

- Hipoglicemia: glicemia < 70 mg/dL
- Normal em jejum: 70–99 mg/dL
- Pré-diabetes em jejum: 100–125 mg/dL
- Diabetes em jejum: ≥ 126 mg/dL
- Meta pós-refeição (2h): < 180 mg/dL

> Fonte sugerida para validação: Diretrizes da Sociedade Brasileira de Diabetes (SBD)
