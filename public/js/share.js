function openModal() { document.getElementById('overlay').classList.add('open'); }
function closeModal() { document.getElementById('overlay').classList.remove('open'); }

async function loadPosts() {
  const res = await fetch('/api/posts');
  const posts = await res.json();
  const feed = document.getElementById('feed');
  if (!posts.length) { feed.innerHTML = '<div class="empty">还没有分享，快来第一个吧！🍽️</div>'; return; }
  feed.innerHTML = posts.map(p => `
    <div class="card post-card">
      ${p.image_url ? `<img class="post-img" src="${p.image_url}" alt="美食图片">` : ''}
      <p>${escHtml(p.caption)}</p>
      <div class="post-footer">
        <span class="post-time">${new Date(p.created_at).toLocaleString('zh-CN')}</span>
        <button class="like-btn" onclick="like(${p.id}, this)">❤️ ${p.likes}</button>
      </div>
    </div>`).join('');
}

function escHtml(s) {
  return s.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
}

async function submitPost() {
  const caption = document.getElementById('caption').value.trim();
  if (!caption) return alert('请输入内容');
  const fd = new FormData();
  fd.append('caption', caption);
  const file = document.getElementById('imgInput').files[0];
  if (file) fd.append('image', file);
  await fetch('/api/posts', { method: 'POST', body: fd });
  document.getElementById('caption').value = '';
  document.getElementById('imgInput').value = '';
  closeModal();
  loadPosts();
}

async function like(id, btn) {
  btn.classList.add('liked');
  const res = await fetch(`/api/posts/${id}/like`, { method: 'POST' });
  const data = await res.json();
  btn.textContent = '❤️ ' + data.likes;
}

loadPosts();
