# Análise Descritiva · Concorrência em Cotas — Medicina e Enfermagem

## UEPG — Vestibulares 2016–2025

### Sobre o Projeto

Website desenvolvido como atividade avaliativa (AV1) da disciplina de Ciência de Dados.
Analisa a concorrência (vagas, candidatos inscritos e nota mínima de corte) dos cursos de
**Medicina** e **Enfermagem** da Universidade Estadual de Ponta Grossa (UEPG), por
**modalidade de cota**, entre 2016 e 2025.

Todo o conteúdo da página — KPIs, gráficos, tabelas e as respostas das questões — é
**gerado a partir de `db.js`**. Não há números digitados no HTML: para atualizar o site,
basta editar a base.

---

### Estrutura do Projeto

```
/projeto
├── index.html    # Estrutura da página (sem dados fixos)
├── style.css     # Estilos (tema escuro) + componentes de KPI, controles e tabelas
├── script.js     # Módulo ES: lê db.js, deriva os registros e renderiza tudo
├── db.js         # Base de dados (única fonte de verdade)
└── README.md
```

---

### Modelo de dados (`db.js`)

```js
export const db = {
  cursos: [
    {
      id: 1,
      nome: "Medicina",
      modalidade: "Presencial - Bacharelado (Integral, Ponta Grossa)",
      salariosAtuais: [ { cargo, salario, referencia } ],
      cotas: [
        {
          ano: "2016",
          local: "Ponta Grossa",
          turno: "Integral",
          tipoCota: [ { tipo, vagas, candidatos, notaMinima } ]
        }
      ],
      analise: "..."
    }
  ]
};
```

`script.js` achata essa estrutura em registros `curso × ano × tipoCota` e calcula
`candidatos / vagas` (relação candidato/vaga), médias, desvio padrão, variação
entre o primeiro e o último ano e a correlação de Pearson entre concorrência e nota mínima.
Campos ausentes na fonte oficial ficam `null` e aparecem como `—` (nunca como zero).

---

### O que a página mostra

| Seção | Conteúdo |
|---|---|
| Panorama | Cartões por curso: média e pico de cand./vaga, nota média de corte, variação do período, totais de vagas/candidatos |
| Gráficos | Linha de cand./vaga por ano · linha de nota mínima · barras de vagas x candidatos por modalidade em um ano (escala log) · barras de salários de referência |
| Tabelas | Base completa filtrável por curso/modalidade, com busca, ordenação por coluna e linha de totais; tabela consolidada (curso × ano) e tabela de salários |
| Análise | 8 questões respondidas com números calculados na hora |

O seletor **Modalidade de cota** (Total, Universal, Escola Pública, Escola Pública - Negros,
Negros, PcD) recalcula panorama, gráficos de série histórica, tabela consolidada e questões.

---

### Como rodar

Basta abrir o `index.html` no navegador (duplo clique). `db.js` é carregado como
script normal antes de `script.js`, então não precisa de servidor local. Só é
necessário estar com internet, porque Bootstrap e Chart.js vêm de CDN.

---

### Tecnologias

| Tecnologia | Finalidade |
|---|---|
| HTML5 | Estrutura da página |
| CSS3 + Bootstrap 5 | Layout e responsividade |
| JavaScript (ES Modules) | Camada de dados, filtros e renderização |
| Chart.js v4 | Gráficos de linha e barra |
| Google Fonts | DM Serif Display · DM Sans · JetBrains Mono |

---

### Fontes de Dados

**Concorrência (vagas, candidatos e nota mínima):** informativos e editais da CPS-UEPG
(Coordenadoria de Processos de Seleção) — [uepg.br](https://www.uepg.br), edições 2016 a 2025
(inclui o Vestibular de Primavera 2021).

**Salários:** piso nacional da enfermagem (Lei 14.434/2022) e estimativas de mercado para
medicina — cada valor traz sua origem no campo `referencia` e aparece na tabela de salários.

---

### Questões Respondidas

1. Qual curso apresentou maior concorrência?
2. Qual curso apresentou menor concorrência?
3. Qual curso apresentou maior crescimento?
4. Houve queda de concorrência em algum curso?
5. Qual curso foi mais estável?
6. Qual ano teve maior concorrência média?
7. Existe relação entre concorrência e nota mínima?
8. Quais outras conclusões podem ser obtidas?

---

*Disciplina: Ciência de Dados · AV1*
