document.getElementById("type").addEventListener("change", function() {
  const qInput = document.getElementById("quantum");
  qInput.style.display = this.value === "RR" ? "inline-block" : "none";
});

document.getElementById("add-process").addEventListener("click", function() {
  const name = document.getElementById("proc-name").value.trim();
  const arrivalTime = parseInt(document.getElementById("proc-arrival").value, 10);
  const burstTime = parseInt(document.getElementById("proc-burst").value, 10);

  if (!name || isNaN(arrivalTime) || isNaN(burstTime) || arrivalTime < 0 || burstTime < 1)
    return alert("Preencha todos os campos corretamente!");

  processes.push({ name, arrivalTime, burstTime });
  renderProcessList();
  clearInputs();
});

document.addEventListener("DOMContentLoaded", function() {
  renderProcessList();
  document.getElementById("type").dispatchEvent(new Event("change"));
});

function clearInputs() {
  document.getElementById("proc-name").value = "";
  document.getElementById("proc-arrival").value = "";
  document.getElementById("proc-burst").value = "";
}

function renderProcessList() {
  const list = document.getElementById("process-list");
  list.innerHTML = "";
  processes.forEach((proc, idx) => {
    const row = document.createElement("div");
    row.className = "process-row";
    row.innerHTML = `
      <span>${proc.name}</span>
      <span>${proc.arrivalTime}</span>
      <span>${proc.burstTime}</span>
      <button type="button" title="Remover" data-idx="${idx}">&times;</button>
    `;
    row.querySelector("button").onclick = () => {
      processes.splice(idx, 1);
      renderProcessList();
    };
    list.appendChild(row);
  });
}