let currentSteps = [], animTimer = null;

fetch('/data/recipes.json')
  .then(r => r.json())
  .then(({ recipes }) => {
    document.getElementById('recipeList').innerHTML = recipes.map(r => `
      <div class="recipe-card" onclick="openRecipe('${r.id}')">
        <div class="card">
          <div class="recipe-header">
            <span class="emoji">${r.emoji}</span>
            <h2>${r.name}</h2>
          </div>
          <div class="meta"><span>⏱ ${r.time}</span><span>📊 ${r.difficulty}</span></div>
          <div class="tags">${r.ingredients.map(i => `<span class="tag">${typeof i === 'object' ? i.name : i}</span>`).join('')}</div>
        </div>
      </div>`).join('');
    window._recipes = recipes;
  });

function openRecipe(id) {
  const r = window._recipes.find(x => x.id === id);
  document.getElementById('modalTitle').textContent = r.emoji + ' ' + r.name;
  document.getElementById('modalMeta').innerHTML = `<span>⏱ ${r.time}</span><span>📊 ${r.difficulty}</span>`;
  document.getElementById('modalIngredients').innerHTML = r.ingredients.map(i =>
    typeof i === 'object' ? `<span class="tag">${i.name} <small style="opacity:0.7">${i.amount}</small></span>` : `<span class="tag">${i}</span>`
  ).join(' ');
  document.getElementById('stepsContainer').innerHTML = r.steps.map((s, i) =>
    `<div class="step" id="step${i}"><span class="step-emoji">${s.emoji}</span><span>${s.text}</span></div>`
  ).join('');
  currentSteps = r.steps;
  document.getElementById('modal').classList.add('open');
}

function closeModal() {
  clearInterval(animTimer);
  document.getElementById('modal').classList.remove('open');
}

function startAnim() {
  clearInterval(animTimer);
  resetAnim();
  let i = 0;
  const steps = document.querySelectorAll('.step');
  function next() {
    if (i > 0) { steps[i-1].classList.remove('active'); steps[i-1].classList.add('done'); }
    if (i >= steps.length) { clearInterval(animTimer); return; }
    steps[i].classList.add('active');
    i++;
  }
  next();
  animTimer = setInterval(next, 2200);
}

function resetAnim() {
  clearInterval(animTimer);
  document.querySelectorAll('.step').forEach(s => s.classList.remove('active', 'done'));
}
