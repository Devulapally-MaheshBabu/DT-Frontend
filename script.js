const app = document.getElementById("app");
const board = document.getElementById("journeyBoard");
const toggleBtn = document.getElementById("toggleBtn");

let isExpanded = false;

toggleBtn.addEventListener("click", () => {
  isExpanded = !isExpanded;
  board.classList.toggle("expanded", isExpanded);
});

function renderApp() {
  let html = `<h1>${journeyData.title}</h1>`;

  journeyData.tasks.forEach((task) => {
    html += `<h2>${task.taskName}</h2>`;

    task.assets.forEach((asset) => {
      html += `
        <div class="asset">
          <div class="asset-header">
            <h3>${asset.title}</h3>
            <button onclick="toggleDesc(this)">⬇</button>
          </div>
          <p class="desc hidden">${asset.description}</p>
        </div>
      `;
    });
  });

  app.innerHTML = html;
}


function toggleDesc(btn) {
  const desc = btn.parentElement.nextElementSibling;
  desc.classList.toggle("hidden");
  btn.textContent = desc.classList.contains("hidden") ? "⬇" : "⬆";
}

renderApp();
