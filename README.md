# Engenharia de Prompt e Contexto na Prática — CodeQuest

## 1. Projeto

### 1.1 Sobre o projeto

O **CodeQuest** é uma plataforma web gamificada para aprendizado de programação voltada principalmente para pessoas iniciantes.

A proposta é transformar o aprendizado de programação em uma jornada progressiva, combinando conteúdo educacional, exercícios práticos e elementos de gamificação.

A aplicação foi desenvolvida utilizando:

* React
* TypeScript
* Tailwind CSS

Entre as funcionalidades propostas estão:

* Landing Page;
* Dashboard;
* Seleção de linguagem;
* Trilhas de aprendizado;
* Lições progressivas;
* Desafios e exercícios;
* Sistema de XP;
* Níveis;
* Streak;
* Conquistas;
* Progresso por linguagem;
* Desbloqueio de conteúdos;
* Feedback imediato;
* Navegação responsiva.

### 1.2 Objetivo do trabalho

Este trabalho tem como objetivo demonstrar, na prática, conceitos de **Engenharia de Prompt**, comparando diferentes estratégias de instrução de modelos de Inteligência Artificial.

Foram realizados experimentos envolvendo:

* Zero-shot;
* Few-shot;
* Curadoria de contexto;
* Consumo de tokens;
* Estimativa de custo por chamada.

O projeto CodeQuest foi utilizado como aplicação prática para demonstrar os efeitos dessas estratégias.

### 1.3 Versões do projeto

Foram produzidas duas versões do CodeQuest:

**CodeQuest Zero-shot**

Aplicação gerada a partir de uma instrução direta, sem exemplos conceituais.

[**Acessar CodeQuest Zero-shot**](https://kaueamaral.github.io/exemploZeroShot/)

Repositório:

https://github.com/KaueAmaral/exemploZeroShot

**CodeQuest Few-shot**

Aplicação gerada utilizando um prompt mais elaborado, contendo referências conceituais e padrões observados em plataformas de aprendizado e gamificação.

[**Acessar CodeQuest Few-shot**](https://kaueamaral.github.io/exemploFewShot/)

Repositório:

https://github.com/KaueAmaral/exemploFewShot

### 1.4 Observação metodológica

As aplicações foram originalmente geradas utilizando o **Google AI Studio Build**.

Como os dados históricos de tokens dessas gerações antigas não estavam disponíveis de forma confiável, foram realizadas posteriormente **novas execuções controladas utilizando a API Gemini** para obter métricas quantitativas sobre as técnicas de prompting.

Portanto, os tokens apresentados neste trabalho correspondem às execuções controladas realizadas posteriormente e **não devem ser interpretados como os tokens históricos utilizados na geração original das aplicações**.

---

# 2. System Prompt

O experimento prático não utilizou um **system prompt explícito**.

As instruções foram fornecidas diretamente nos prompts enviados ao Google AI Studio Build. Portanto, não será atribuído ao experimento um system prompt que não tenha sido efetivamente utilizado.

A técnica de Engenharia de Prompt aplicada na geração da segunda versão do CodeQuest foi o **Few-shot prompting**, utilizando referências conceituais de três plataformas de aprendizado:

- Codecademy;
- Duolingo;
- freeCodeCamp.

Além disso, foi realizado um experimento independente de **curadoria de contexto**, com o objetivo de analisar o impacto da quantidade de contexto fornecida no consumo de tokens.

Essa distinção foi mantida para preservar a fidelidade metodológica do trabalho e evitar atribuir ao experimento técnicas que não foram efetivamente utilizadas nas gerações originais.

---

# 3. Técnica de Prompt Engineering

## 3.1 Zero-shot

Na abordagem **Zero-shot**, o modelo recebe a tarefa sem exemplos de referência.

O prompt utilizado foi:

```text
crie um website que ensine programação de forma gamificada para iniciantes.
```

A estratégia foi utilizada como linha de base para comparação com a abordagem Few-shot.

Nesse cenário, o modelo precisa interpretar o objetivo da aplicação utilizando apenas a instrução fornecida, sem receber exemplos conceituais de outras plataformas.

### Evidência
<img width="1600" height="900" alt="WhatsApp Image 2026-08-16 at 7 25 24 PM (1)" src="https://github.com/user-attachments/assets/6d87a32f-b9bd-477e-add5-f1bd274ce93a" />
<img width="1600" height="900" alt="WhatsApp Image 2026-08-16 at 7 26 20 PM" src="https://github.com/user-attachments/assets/63468fc1-4bca-4ec0-9949-1bb07d07f83f" />
<img width="1600" height="900" alt="WhatsApp Image 2026-08-16 at 7 33 01 PM" src="https://github.com/user-attachments/assets/9cb8f528-1fc7-42c0-9a31-947d4827dd7d" />


---

## 3.2 Few-shot

Na abordagem **Few-shot**, o modelo recebe uma instrução significativamente mais detalhada, acompanhada de referências conceituais e padrões de funcionamento observados em plataformas de aprendizado.

Foram utilizadas como referências conceituais:

* Codecademy;
* Duolingo;
* freeCodeCamp.

As referências não foram utilizadas para copiar suas interfaces ou identidades visuais. O objetivo foi identificar padrões de experiência e comportamento que poderiam ser utilizados para orientar uma solução original.

O prompt especifica aspectos como:

* trilhas;
* lições;
* exercícios;
* XP;
* níveis;
* streak;
* conquistas;
* progresso;
* desafios;
* feedback;
* desbloqueios;
* dashboard;
* landing page;
* seleção de linguagem;
* telas de lição;
* sistema de desafios;
* navegação;
* responsividade;
* componentes;
* páginas;
* layouts;
* hooks;
* dados mockados;
* lógica de gamificação.

### Por que Few-shot foi escolhido?

A técnica foi escolhida para verificar como o fornecimento de referências e exemplos conceituais altera a quantidade de informação enviada ao modelo e o resultado do processo de geração.

Em comparação com o Zero-shot, o Few-shot fornece ao modelo muito mais contexto sobre o tipo de experiência desejada, permitindo especificar padrões de aprendizado, gamificação, navegação e organização da aplicação.

### Prompt Few-shot completo

```text
Few-Shot Prompt — Plataforma Gamificada para Aprendizado de Programação

Você é uma IA especializada em desenvolvimento frontend e UI/UX. Sua tarefa é criar uma aplicação web completa para ensinar linguagens de programação para iniciantes de forma gamificada.

A aplicação deve ser desenvolvida utilizando exclusivamente:
- React
- TypeScript
- Tailwind CSS

O resultado deve ser uma aplicação funcional, responsiva, visualmente consistente e com aparência de produto real.

Objetivo:
Criar uma plataforma de aprendizado de programação voltada para pessoas que estão começando a programar.

A experiência deve transformar o aprendizado em uma jornada gamificada, com:
- Trilhas de aprendizado
- Lições progressivas
- Exercícios interativos
- Sistema de XP
- Níveis
- Pontuação
- Sequência diária de estudos
- Conquistas
- Progresso por linguagem
- Desafios
- Feedback imediato
- Indicadores visuais de progresso

EXEMPLO 1 — Plataforma de aprendizado baseada em trilhas

Referência conceitual: plataformas como Codecademy.

Características observadas:
- Dashboard central mostrando progresso.
- Cursos organizados em trilhas.
- Linguagens organizadas em módulos.
- Desbloqueio progressivo.
- Pequenos desafios práticos.
- Feedback imediato.
- Barras e indicadores de progresso.
- Área principal de aprendizado e elementos secundários.
- Conteúdo dividido em pequenas etapas.

Padrão a aprender:
Transformar conteúdo complexo em pequenas etapas progressivas, sempre mostrando:
1. Onde o usuário está.
2. O que acabou de aprender.
3. O que precisa fazer agora.
4. Quanto já avançou.
5. O que será desbloqueado.

Não copiar interface, identidade visual ou estrutura.

EXEMPLO 2 — Plataforma baseada em gamificação

Referência conceitual: Duolingo.

Características:
- Jornada visual.
- Pequenas unidades.
- XP.
- Sequência diária.
- Recompensas.
- Conquistas.
- Níveis.
- Feedback visual.
- Progressão e desbloqueios.
- Atividades curtas.
- Interface amigável.

Padrão:
O aprendizado deve parecer uma jornada e não uma lista de aulas.

XP, níveis, conquistas, streaks e desbloqueios devem estar ligados às ações.

Não copiar personagens, ícones, cores, layout ou identidade.

EXEMPLO 3 — Plataforma baseada em prática e desafios

Referência conceitual: freeCodeCamp.

Características:
- Forte foco na prática.
- Pequenos desafios.
- Exercícios progressivos.
- Aprender um conceito e praticar imediatamente.
- Projetos maiores depois dos fundamentos.
- Organização por habilidades.
- Evolução técnica visível.

Padrão:
CONCEITO → EXEMPLO → DESAFIO → FEEDBACK → RECOMPENSA → PRÓXIMO DESAFIO

Não transformar a aplicação em uma coleção de textos ou vídeos.

SUA TAREFA:
Com base nos padrões dos três exemplos, criar uma solução ORIGINAL.

Não copiar:
- Layouts
- Cores
- Logos
- Personagens
- Textos
- Ícones proprietários
- Estrutura visual exata
- Identidade visual
- Componentes específicos

Conceito:
Criar plataforma chamada CodeQuest.

Identidade:
- Tecnologia
- Aprendizado
- Progresso
- Descoberta
- Diversão
- Acessibilidade para iniciantes

Telas:
1. Landing Page
2. Dashboard
3. Seleção de linguagem
4. Trilha de aprendizado
5. Tela de lição
6. Sistema de desafios

Gamificação:
- XP
- níveis
- streak
- conquistas
- barra de progresso
- desafios diários
- desbloqueios

Conquistas:
- Primeiro Código
- Sequência de 7 Dias
- Caçador de Bugs
- Função Desbloqueada

Navegação:
- Início
- Aprender
- Desafios
- Conquistas
- Progresso
- Perfil

Desktop com sidebar.
Mobile com navegação adaptada.

Design:
React + TypeScript + Tailwind CSS.
Interface moderna, profissional, acessível e responsiva.
Gamificação sem parecer infantil.

Funcionalidade:
- Navegação
- Seleção de linguagem
- Início de lição
- Resolução de desafios
- Atualização de XP
- Atualização de progresso
- Desbloqueios
- Streak
- Conquistas
- Feedback de respostas

Dados podem ser mockados no frontend.

Arquitetura:
- Componentes
- Páginas
- Layouts
- Dados mockados
- Tipos/interfaces
- Hooks
- Lógica de gamificação
- Exercícios
- Navegação

Resultado:
Aplicação completa e funcional em React + TypeScript + Tailwind CSS.
```

### Evidência
<img width="1600" height="900" alt="WhatsApp Image 2026-08-16 at 7 36 13 PM (1)" src="https://github.com/user-attachments/assets/1bf5a8ee-44d3-41f2-94ef-7b3de0f2d0ed" />
<img width="1600" height="900" alt="WhatsApp Image 2026-08-16 at 8 04 19 PM (1)" src="https://github.com/user-attachments/assets/4dcbcb9e-2b82-4349-ab58-f74e3a19b9e3" />
<img width="1600" height="900" alt="WhatsApp Image 2026-08-16 at 8 10 13 PM" src="https://github.com/user-attachments/assets/f45cac21-0149-4c3c-9447-4b1a68337c54" />



---

# 4. Curadoria de Contexto

Além da comparação entre Zero-shot e Few-shot, foi realizado um experimento específico para avaliar o efeito da **curadoria de contexto**.

Para isso foi utilizado duas quantidades diferentes de contexto: uma contendo informações amplas do projeto e outra contendo somente as informações relevantes.

A tarefa utilizada nas duas chamadas foi:

```text
Implemente uma tela de Dashboard para o CodeQuest.

Explique quais componentes React seriam necessários e forneça uma implementação completa da tela utilizando React, TypeScript e Tailwind CSS.
```

A tarefa foi mantida equivalente nas duas execuções. A diferença foi somente o contexto fornecido.

---

## 4.1 Contexto completo

O arquivo `contexto/contexto-completo.txt` contém informações amplas sobre o projeto CodeQuest, incluindo:

* identidade;
* tecnologias;
* funcionalidades;
* navegação;
* telas;
* gamificação;
* experiência de aprendizado;
* design;
* arquitetura;
* dados;
* referências conceituais;
* responsividade;
* objetivo do dashboard;
* tarefa específica.

Tamanho do arquivo na execução oficial:

**3.674 caracteres**

### Resultado

| Métrica  | Tokens |
| -------- | -----: |
| Input    |  1.184 |
| Output   |  8.875 |
| Thinking |  1.295 |
| Total    | 11.354 |



---

## 4.2 Contexto relevante

O arquivo `contexto/contexto-relevante.txt` contém somente as informações necessárias para a implementação do Dashboard.

Tamanho do arquivo na execução oficial:

**697 caracteres**

### Resultado

| Métrica  | Tokens |
| -------- | -----: |
| Input    |    248 |
| Output   |  6.783 |
| Thinking |  1.738 |
| Total    |  8.769 |



---

## 4.3 Comparação

| Métrica  | Contexto completo | Contexto relevante | Variação |
| -------- | ----------------: | -----------------: | -------: |
| Input    |             1.184 |                248 |   -79,1% |
| Output   |             8.875 |              6.783 | variável |
| Thinking |             1.295 |              1.738 | variável |
| Total    |            11.354 |              8.769 |   -22,8% |

A curadoria de contexto reduziu os tokens de entrada de **1.184 para 248**, representando uma redução aproximada de **79,1%**.

Também foi observada uma redução no consumo total, de **11.354 para 8.769 tokens**, aproximadamente **22,8%**.

Entretanto, não é correto atribuir toda a redução do consumo total exclusivamente à curadoria do contexto, pois os tokens de saída e de thinking também variaram entre as duas respostas.

A conclusão segura é que a curadoria de contexto reduziu significativamente a quantidade de tokens de entrada e, nessa execução, também foi acompanhada por uma redução do consumo total de tokens.

### Evidência
<img width="1600" height="900" alt="WhatsApp Image 2026-08-16 at 9 33 12 PM (1)" src="https://github.com/user-attachments/assets/c4eaa303-e16f-471d-b3dd-b99a7d0b69db" />


---

# 5. Consumo de Tokens e Custo Estimado

As métricas foram obtidas diretamente do `usageMetadata` retornado pela API Gemini.

O experimento utilizou:

**Modelo:** `gemini-3.6-flash`

**Service tier:** `standard`

Foram registrados:

* `promptTokenCount` → Input tokens;
* `candidatesTokenCount` → Output tokens;
* `thoughtsTokenCount` → Thinking tokens;
* `totalTokenCount` → Total tokens.

---

## 5.1 Zero-shot vs Few-shot

| Técnica   | Input | Output | Thinking |  Total |
| --------- | ----: | -----: | -------: | -----: |
| Zero-shot |    17 |  4.074 |    1.131 |  5.222 |
| Few-shot  | 1.356 | 16.290 |    2.018 | 19.664 |

A execução Few-shot apresentou um consumo significativamente maior de tokens.

Isso está relacionado à maior quantidade de informações, referências e restrições presentes no prompt Few-shot em comparação com a instrução utilizada no Zero-shot.

### Evidências
<img width="1600" height="900" alt="WhatsApp Image 2026-08-16 at 9 19 35 PM" src="https://github.com/user-attachments/assets/c1cf7b6e-2464-4af1-8e60-e02363cfc55b" />

---

## 5.2 Todas as chamadas

| Chamada            |     Input |     Output | Thinking |  Total | Custo hipotético |
| ------------------ | --------: | ---------: | -------: | -----: | ---------------: |
| Zero-shot          |        17 |      4.074 |    1.131 |  5.222 |      US$ 0,03058 |
| Few-shot           |     1.356 |     16.290 |    2.018 | 19.664 |      US$ 0,12421 |
| Contexto completo  |     1.184 |      8.875 |    1.295 | 11.354 |      US$ 0,06834 |
| Contexto relevante |       248 |      6.783 |    1.738 |  8.769 |      US$ 0,05124 |
| **Total**          | **2.805** | **36.022** |        — |      — |  **US$ 0,27437** |

Os valores de custo acima são **estimativas hipotéticas** utilizadas exclusivamente para fins acadêmicos.

As chamadas foram realizadas utilizando o **free tier**, portanto o custo financeiro efetivamente cobrado foi:

**US$ 0,00**

Para a estimativa foi utilizada a seguinte fórmula:

```text
custo =
(tokens_input / 1.000.000 × preço_input)
+
(tokens_output / 1.000.000 × preço_output)
```

Valores utilizados na análise:

```text
Input:
US$ 1,50 / 1.000.000 tokens

Output:
US$ 7,50 / 1.000.000 tokens
```

O valor utilizado para output considera os tokens de saída cobrados conforme a referência de preços utilizada para o modelo.

**Observação:** os valores de preço devem ser conferidos na documentação oficial do modelo no momento da entrega, caso haja alteração na tabela de preços. Os tokens apresentados neste trabalho são os valores reais registrados nas execuções.

---

# 6. Evidências

As evidências dos experimentos serão apresentadas por meio de capturas de tela
dos prompts, das execuções e dos resultados retornados pela API.

Entre as principais evidências estão:

- Prompt utilizado no experimento Zero-shot;
- Prompt Few-shot completo;
- Resultado da execução Zero-shot;
- Resultado da execução Few-shot;
- Execução com contexto completo;
- Execução com contexto relevante;
- Comparação dos resultados de consumo de tokens;
- Publicação do CodeQuest Zero-shot;
- Publicação do CodeQuest Few-shot.

Os resultados quantitativos também foram registrados nos arquivos:
resultados.json
resultados-contexto.json

---

# 7. Publicação das Aplicações

## CodeQuest Zero-shot

A versão Zero-shot está publicada e funcionando em:

**https://kaueamaral.github.io/exemploZeroShot/**

Repositório:

**https://github.com/KaueAmaral/exemploZeroShot**


---

## CodeQuest Few-shot

A versão Few-shot está publicada e funcionando em:

**https://kaueamaral.github.io/exemploFewShot/**

Repositório:

**https://github.com/KaueAmaral/exemploFewShot**


---

# 8. Integrantes

| Nome      | RA        |
| --------- | --------- |
| Andrey Eduardo Indras | 23050861-2 |
| Kaue Emanoel Tosta do Amaral | 23079542-2 |
| Gabriel de Souza Sena | 23018106-2 |
| Victor Hugo Rodrigues de Oliveira | 23418156-2 |
| Augusto Ogawa | 23175970-2 |


O trabalho foi desenvolvido em grupo, porém a avaliação possui caráter individual. Cada integrante deve estar apto a explicar sua participação no desenvolvimento e os experimentos realizados.

---

# 9. Conclusão

Os experimentos realizados demonstram, na prática, como diferentes estratégias de Engenharia de Prompt podem alterar significativamente o consumo de tokens de um modelo de Inteligência Artificial.

Na comparação entre Zero-shot e Few-shot, a execução Zero-shot apresentou **5.222 tokens totais**, enquanto a execução Few-shot apresentou **19.664 tokens totais**.

A diferença está relacionada principalmente à quantidade de informações fornecidas ao modelo. O prompt Few-shot é significativamente mais elaborado e apresenta referências, padrões, requisitos funcionais, requisitos visuais, telas, elementos de gamificação e orientações arquiteturais.

O experimento de curadoria de contexto demonstrou outro aspecto importante.

Quando o contexto foi reduzido de **3.674 para 697 caracteres**, os tokens de entrada passaram de **1.184 para 248**, representando uma redução de aproximadamente **79,1%**.

O consumo total também caiu de **11.354 para 8.769 tokens**, uma redução aproximada de **22,8%**. Entretanto, como os tokens de saída e thinking também variaram entre as respostas, não é possível atribuir toda essa redução exclusivamente à quantidade de contexto fornecido.

Assim, os experimentos demonstram que uma boa Engenharia de Prompt não significa simplesmente fornecer o máximo possível de informações ao modelo.

É necessário equilibrar especificidade e eficiência, fornecendo informações suficientes para orientar o modelo, mas evitando contexto desnecessário.

Por fim, os custos apresentados neste trabalho são hipotéticos. Como os experimentos foram realizados utilizando o free tier, o custo financeiro efetivamente cobrado pelas chamadas foi **US$ 0,00**. A estimativa de aproximadamente **US$ 0,27437** representa apenas o custo hipotético das quatro chamadas caso fossem tarifadas pelos valores adotados na análise.

---

# 10. Checklist de Entrega

* [x] Projeto CodeQuest definido
* [x] Versão Zero-shot criada
* [x] Versão Few-shot criada
* [x] Prompt Zero-shot documentado
* [x] Prompt Few-shot completo documentado
* [x] Técnica Few-shot aplicada
* [x] Experimento real de curadoria de contexto realizado
* [x] Contexto completo documentado
* [x] Contexto relevante documentado
* [x] Tokens de entrada registrados
* [x] Tokens de saída registrados
* [x] Thinking tokens registrados
* [x] Tokens totais registrados
* [x] Custo hipotético calculado
* [x] Custo real informado como US$ 0,00
* [x] Evidências organizadas
* [x] Zero-shot publicado
* [x] Few-shot publicado
* [ ] Nomes dos integrantes preenchidos
* [ ] RAs preenchidos
* [ ] @pedrosatin adicionado como collaborator
* [ ] Conferência final dos preços oficiais do modelo
* [ ] Revisão final da rubrica
