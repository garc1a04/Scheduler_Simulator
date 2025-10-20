let processes = [
  { name: "P1", arrivalTime: 0, burstTime: 5 },
  { name: "P2", arrivalTime: 1, burstTime: 3 },
  { name: "P3", arrivalTime: 2, burstTime: 8 },
  { name: "P4", arrivalTime: 3, burstTime: 4 },
  { name: "P5", arrivalTime: 4, burstTime: 1 },
  { name: "P6", arrivalTime: 5, burstTime: 2 }
];

document.getElementById("schedulerForm").addEventListener("submit", async function(e) {
  e.preventDefault();
  if (processes.length === 0) return alert("Adicione pelo menos um processo!");

  const type = document.getElementById("type").value;
  const quantum = parseInt(document.getElementById("quantum").value) || undefined;

  const payload = { type, processes };
  if (type === "RR") payload.quantum = quantum;

  try {
    const resp = await fetch("http://localhost:8080/api/scheduler/simulate", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload)
    });

    if (!resp.ok) throw new Error("Erro na requisição à API!");

    const data = await resp.json();

    renderGantt(data, processes);
    renderMetrics(data, processes);
    document.getElementById("results").style.display = "block";
    window.scrollTo({ top: document.getElementById("results").offsetTop - 30, behavior: "smooth" });
  } catch (err) {
    alert("Erro: " + err.message);
  }
});

function getProcessColor(name) {
  const colors = [
    "#4CAF50", "#1976D2", "#F9A825", "#E53935", "#6D4C41",
    "#00897B", "#8E24AA", "#F06292", "#3949AB", "#FFA726"
  ];
  let idx = 0;
  for (let i = 0; i < name.length; i++) idx += name.charCodeAt(i);
  return colors[idx % colors.length];
}

function renderGantt(data, processes) {
    const ganttDiv = document.getElementById("gantt");
    const UNIT_WIDTH = 32;

    if (!data.length) {
        ganttDiv.innerHTML = "<p>Nenhuma execução retornada.</p>";
        return;
    }

    ganttDiv.innerHTML = `<h3>Diagrama de Gantt</h3><div class="gantt-container"><div class="gantt-track"></div></div>`;

    const track = ganttDiv.querySelector(".gantt-track");

    data.forEach((block, i) => {
        const duration = block.end - block.start;
        const width = Math.max(2, duration) * UNIT_WIDTH;

        const color = getProcessColor(block.process);

        const blockContainer = document.createElement("div");
        blockContainer.className = "gantt-block";
        blockContainer.style.width = width + "px"; 

        const barDiv = document.createElement("div");
        barDiv.className = "gantt-bar";
        barDiv.style.width = width + "px";
        barDiv.style.background = color;
        barDiv.textContent = block.process;


        const labelsDiv = document.createElement("div");
        labelsDiv.className = "gantt-labels";
        labelsDiv.style.width = width + "px";


        const startLabel = document.createElement("span");
        startLabel.style.left = "0px";
        startLabel.style.color = "black";
        startLabel.textContent = block.start;
        labelsDiv.appendChild(startLabel);
        
        if (i === data.length - 1) {
             const endLabel = document.createElement("span");
             endLabel.style.right = "0px";
             endLabel.style.transform = "translateX(50%)"; 
             endLabel.textContent = block.end;
             labelsDiv.appendChild(endLabel);
        }

        blockContainer.appendChild(barDiv);
        blockContainer.appendChild(labelsDiv);
        track.appendChild(blockContainer);
    });
}

function renderMetrics(ganttData, procList) {

  const metrics = procList.map(proc => {
    const blocks = ganttData.filter(b => b.process === proc.name);
    if (blocks.length === 0) return null;
    const completion = Math.max(...blocks.map(b => b.end));
    const turnaround = completion - proc.arrivalTime;
    const waiting = turnaround - proc.burstTime;
    return {
      name: proc.name,
      completion,
      turnaround,
      waiting
    };
  }).filter(Boolean);

  // Médias
  const avgWaiting = metrics.reduce((a, b) => a + b.waiting, 0) / metrics.length;
  const avgTurnaround = metrics.reduce((a, b) => a + b.turnaround, 0) / metrics.length;

  // Renderização
  const div = document.getElementById("metrics");
  div.innerHTML = `
    <h3>Métricas</h3>
    <table class="metrics-table">
      <thead>
        <tr>
          <th>Processo</th>
          <th>Waiting</th>
          <th>Turnaround</th>
          <th>Completion</th>
        </tr>
      </thead>
      <tbody>
        ${metrics.map(m =>
          `<tr>
             <td>${m.name}</td>
             <td>${m.waiting}</td>
             <td>${m.turnaround}</td>
             <td>${m.completion}</td>
           </tr>`).join("")}
      </tbody>
    </table>
    <div class="metrics-summary">
      <span>Tempo Médio de Espera (TME): <b>${avgWaiting.toFixed(2)}</b></span><br>
      <span>Tempo Médio de Turnaround (TMT): <b>${avgTurnaround.toFixed(2)}</b></span>
    </div>
  `;

  const analysisDiv = document.getElementById("analysis");
  analysisDiv.innerHTML = `
    <b>Análise automática:</b><br>
    O algoritmo selecionado apresentou um TME de <b>${avgWaiting.toFixed(2)}</b> e um TMT de <b>${avgTurnaround.toFixed(2)}</b>.
    Compare com outros algoritmos e cenários para tirar conclusões sobre o desempenho de cada um!
  `;
}