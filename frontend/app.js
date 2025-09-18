const API = window.location.origin.replace(/:\d+$/, ':3000');
const form = document.getElementById('shortenForm');
const result = document.getElementById('result');
const shortLink = document.getElementById('shortLink');
const codeSpan = document.getElementById('code');
const listEl = document.getElementById('list');
const refreshBtn = document.getElementById('refresh');

form.addEventListener('submit', async (e) => {
  e.preventDefault();
  const url = document.getElementById('url').value;
  const custom = document.getElementById('custom').value;
  try {
    const res = await fetch(API + '/api/shorten', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ url, customCode: custom || undefined })
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.error || 'Failed');
    shortLink.href = data.shortUrl;
    shortLink.textContent = data.shortUrl;
    codeSpan.textContent = data.code;
    result.classList.remove('hidden');
    loadList();
  } catch (err) {
    alert('Error: ' + err.message);
  }
});

async function loadList() {
  try {
    const res = await fetch(API + '/api/list');
    const arr = await res.json();
    listEl.innerHTML = '';
    arr.forEach(u => {
      const li = document.createElement('li');
      const a = document.createElement('a');
      a.href = u.url;
      a.textContent = u.code + ' → ' + u.url + ' (' + (u.clicks || 0) + ' clicks)';
      a.target = '_blank';
      li.appendChild(a);
      listEl.appendChild(li);
    });
  } catch (err) {
    listEl.innerHTML = '<li>Unable to load list</li>';
  }
}

refreshBtn.addEventListener('click', loadList);

loadList();
