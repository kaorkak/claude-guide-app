let currentCat = 'all';

function renderFAQ(items) {
  const list = document.getElementById('faqList');
  if (items.length === 0) {
    list.innerHTML = '<div class="no-result">該当する質問が見つかりませんでした。<br>別のキーワードで試してみてください。</div>';
    return;
  }
  list.innerHTML = items.map(item => `
    <div class="faq-item" data-id="${item.id}">
      <button class="faq-q" onclick="toggleAnswer(${item.id})">
        <span class="faq-q-text">${item.q}</span>
        <span class="faq-arrow">▼</span>
      </button>
      <div class="faq-a" id="ans-${item.id}">
        <p>${item.a.replace(/\n/g, '<br>')}</p>
        <div class="faq-tags">${item.tags.map(t => `<span class="tag">${t}</span>`).join('')}</div>
      </div>
    </div>
  `).join('');
}

function toggleAnswer(id) {
  const ans = document.getElementById(`ans-${id}`);
  const btn = ans.previousElementSibling;
  const arrow = btn.querySelector('.faq-arrow');
  const isOpen = ans.classList.contains('open');
  // 他を全部閉じる
  document.querySelectorAll('.faq-a.open').forEach(el => {
    el.classList.remove('open');
    el.previousElementSibling.querySelector('.faq-arrow').textContent = '▼';
  });
  if (!isOpen) {
    ans.classList.add('open');
    arrow.textContent = '▲';
  }
}

function filterByCat(cat) {
  currentCat = cat;
  const items = cat === 'all' ? FAQ_DATA : FAQ_DATA.filter(d => d.cat === cat);
  renderFAQ(items);
  document.getElementById('searchInput').value = '';
  document.getElementById('clearBtn').style.display = 'none';
  document.getElementById('searchResults').style.display = 'none';
}

function doSearch(query) {
  const q = query.trim().toLowerCase();
  if (!q) {
    filterByCat(currentCat);
    return;
  }
  const results = FAQ_DATA.filter(item =>
    item.q.toLowerCase().includes(q) ||
    item.a.toLowerCase().includes(q) ||
    item.tags.some(t => t.toLowerCase().includes(q))
  );
  renderFAQ(results);
}

// カテゴリボタン
document.querySelectorAll('.cat-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.cat-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    filterByCat(btn.dataset.cat);
  });
});

// 検索
const searchInput = document.getElementById('searchInput');
const clearBtn = document.getElementById('clearBtn');

searchInput.addEventListener('input', () => {
  const val = searchInput.value;
  clearBtn.style.display = val ? 'block' : 'none';
  doSearch(val);
});

clearBtn.addEventListener('click', () => {
  searchInput.value = '';
  clearBtn.style.display = 'none';
  filterByCat(currentCat);
  searchInput.focus();
});

// 初期表示
renderFAQ(FAQ_DATA);
