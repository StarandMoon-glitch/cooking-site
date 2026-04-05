fetch('/data/recipes.json')
  .then(r => r.json())
  .then(({ ingredients }) => {
    const categories = ['全部', ...new Set(ingredients.map(i => i.category))];
    const tabs = document.getElementById('tabs');
    const grid = document.getElementById('grid');

    function render(filter) {
      const list = filter === '全部' ? ingredients : ingredients.filter(i => i.category === filter);
      grid.innerHTML = list.map((item, idx) => `
        <div class="card ingredient-card" style="--i:${idx}">
          <span class="emoji" style="font-size:2.8rem;display:block;margin-bottom:8px">${item.emoji}</span>
          <h3>${item.name}</h3>
          <p>${item.note}</p>
        </div>`).join('');
    }

    tabs.innerHTML = categories.map(c => `<button class="tab${c==='全部'?' active':''}" data-cat="${c}">${c}</button>`).join('');
    tabs.addEventListener('click', e => {
      if (!e.target.matches('.tab')) return;
      tabs.querySelectorAll('.tab').forEach(t => t.classList.remove('active'));
      e.target.classList.add('active');
      render(e.target.dataset.cat);
    });

    render('全部');
  });
