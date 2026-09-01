document.addEventListener('DOMContentLoaded', () => {
  const lectures = JSON.parse(localStorage.getItem('brtqLectures') || '[]');
  const grid = document.querySelector('.class-grid');
  if (!grid) return;

  const escapeHTML = (value) => String(value).replace(/[&<>'"]/g, (character) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', "'": '&#39;', '"': '&quot;' }[character]));
  const formatDate = (value) => value ? new Date(value).toLocaleString([], { dateStyle: 'medium', timeStyle: 'short' }) : 'Date not set';
  const addedCards = lectures.map((lecture) => {
    const article = document.createElement('article');
    article.className = 'class-card';
    article.dataset.type = lecture.type;
    article.innerHTML = `<span class="tag ${lecture.type}">${lecture.type === 'live' ? 'Live' : 'Recorded'}</span><h3>${escapeHTML(lecture.title)}</h3><p>${escapeHTML(lecture.description)}</p><div class="meta-row"><span><i class="far fa-calendar"></i> ${formatDate(lecture.date)}</span><span><i class="far fa-clock"></i> ${escapeHTML(lecture.duration)}</span></div><a href="${escapeHTML(lecture.url)}" class="class-link" target="_blank" rel="noopener">${lecture.type === 'live' ? 'Join Live Session' : 'Watch Recording'} <i class="fas fa-play"></i></a>`;
    return article;
  });
  addedCards.forEach((card) => grid.prepend(card));

  document.querySelectorAll('.filter-btn').forEach((button) => {
    button.addEventListener('click', () => {
      document.querySelectorAll('.filter-btn').forEach((item) => item.classList.remove('active'));
      button.classList.add('active');
      const filter = button.textContent.trim().toLowerCase();
      grid.querySelectorAll('.class-card').forEach((card) => {
        const cardType = card.dataset.type || (card.querySelector('.tag.live') ? 'live' : 'recorded');
        card.hidden = filter !== 'all' && cardType !== filter;
      });
    });
  });
});
