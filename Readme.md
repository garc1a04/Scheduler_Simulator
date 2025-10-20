# 📖 Scheduler_Simulator

<p align="center">
  <img src="https://img.shields.io/badge/Status-Concluído%20(Acadêmico)-blue" alt="Status do Projeto">
  <img src="https://img.shields.io/badge/Tecnologia-Full%20Stack-blue" alt="Tecnologia">
  <img src="https://img.shields.io/badge/Linguagens-HTML%20%7C%20CSS%20%7C%20JS%20%7C%20Java-yellowgreen" alt="Linguagens Utilizadas">
</p>

---

## 🧩 Informações Básicas

- **Descrição resumida:**
  > O **Scheduler_Simulator** é uma aplicação desenvolvida para estudo e comparação de **algoritmos de escalonamento de processos**.  
  > O sistema permite configurar cenários personalizados (arrival time, burst e prioridade), simular políticas de escalonamento — como **Completely Fair Scheduler (CSF)** e **Round Robin (RR)** — e visualizar os resultados com métricas detalhadas, incluindo **tempo de espera médio**, **turnaround médio** e **tempo de resposta**.

- **Objetivo do Projeto:**
  > Servir como uma **ferramenta acadêmica e experimental** para demonstrar o funcionamento e desempenho de diferentes algoritmos de escalonamento, auxiliando no aprendizado de conceitos de **gerência de processos** em sistemas operacionais.

---

## ⚙️ Execução / Instalação

### 🔧 Pré-requisitos
- [Git](https://git-scm.com/) instalado  
- [Java 17+](https://www.oracle.com/java/technologies/javase/jdk17-archive-downloads.html)  
- [Maven 3.8+](https://maven.apache.org/) (para o back-end)

---

### ▶️ Como executar

Pré-requisitos
- Java 11+ instalado
- Maven instalado
- Git

1. Clone o repositório:
```bash
git clone https://github.com/garc1a04/Scheduler_Simulator.git
cd Scheduler_Simulator
```

2. Inicie a API (back-end):
```bash
cd back-end
mvn spring-boot:run
```

Após iniciar a API, a aplicação ficará disponível em: http://localhost:8080 (padrão do Spring Boot).  
Se houver front-end separado, acesse as instruções na pasta correspondente (caso exista) ou abra o cliente no navegador.

---

### 🧠 Estrutura e funcionalidades

Principais recursos
- Implementação de algoritmos de escalonamento:
  - FCFS (First-Come, First-Served)
  - Round Robin (com configuração de quantum)
- Cenários personalizáveis:
  - Definição de processos com arrival time, burst time e priority
- Simulação e análise de desempenho:
  - Cálculo automático de métricas: tempo médio de espera, turnaround médio, tempo de resposta e número de trocas de contexto
  - Visualização gráfica das execuções e timelines de CPU

---

### 🧰 Tecnologias utilizadas

| Camada        | Tecnologias               |
| :------------ | :------------------------ |
| **Front-end** | HTML, CSS, JavaScript     |
| **Back-end**  | Java (Spring Boot), Maven |
| **Ambiente**  | Localhost / Servidor Java |

---

### 🛠️ Configurações úteis

- Alterar o quantum (Round Robin): ajuste o parâmetro no formulário de simulação ou na configuração do serviço (conforme a implementação do front-end/back-end).
- Portas e host: se necessário, configure as propriedades do Spring Boot (application.properties / application.yml) para alterar a porta padrão.

---

### 📚 Sobre o projeto

Projeto desenvolvido como atividade acadêmica para estudo de gerenciamento de processador e políticas de escalonamento. Objetiva aplicar conceitos teóricos em uma simulação prática e interativa, facilitando a compreensão por meio de métricas e gráficos.

<p align="center">Feito com ☕ e dedicação por <a href="https://github.com/garc1a04">Guilherme Garcia</a> 💻</p>