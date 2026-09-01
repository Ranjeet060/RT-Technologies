document.addEventListener('DOMContentLoaded', () => {
  const user = JSON.parse(localStorage.getItem('brtqUser') || 'null');
  if (!user || user.role !== 'admin') {
    window.location.replace('index.html');
    return;
  }

  const lectureKey = 'brtqLectures';
  const getLectures = () => JSON.parse(localStorage.getItem(lectureKey) || '[]');
  const saveLectures = (lectures) => localStorage.setItem(lectureKey, JSON.stringify(lectures));
  const form = document.getElementById('lecture-form');
  const lectureType = document.getElementById('lecture-type');
  const lectureList = document.getElementById('lecture-list');
  const peopleList = document.getElementById('people-list');
  const peopleEmpty = document.getElementById('people-empty');
  const toast = document.getElementById('toast');

  document.getElementById('admin-name').textContent = user.name || 'Admin Staff';
  document.getElementById('admin-email').textContent = user.email || 'admin@brtq.com';
  document.getElementById('admin-avatar').textContent = (user.name || 'Admin Staff').charAt(0).toUpperCase();

  const escapeHTML = (value) => String(value).replace(/[&<>'"]/g, (character) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', "'": '&#39;', '"': '&quot;' }[character]));
  const formatDate = (value) => value ? new Date(value).toLocaleString([], { dateStyle: 'medium', timeStyle: 'short' }) : 'Date not set';
  const showToast = (message) => {
    toast.textContent = message;
    toast.classList.add('show');
    window.clearTimeout(showToast.timer);
    showToast.timer = window.setTimeout(() => toast.classList.remove('show'), 2600);
  };

  function renderStats(lectures, people) {
    document.getElementById('student-count').textContent = people.filter((person) => person.role !== 'admin').length;
    document.getElementById('lecture-count').textContent = lectures.length;
    document.getElementById('live-count').textContent = lectures.filter((lecture) => lecture.type === 'live').length;
    document.getElementById('recorded-count').textContent = lectures.filter((lecture) => lecture.type === 'recorded').length;
    document.getElementById('library-label').textContent = `${lectures.length} published`;
    document.getElementById('people-label').textContent = `${people.length} accounts`;
  }

  function renderLectures(lectures) {
    if (!lectures.length) {
      lectureList.innerHTML = '<p class="empty">No lectures published yet. Add the first one using the form.</p>';
      return;
    }
    lectureList.innerHTML = lectures.map((lecture) => `
      <article class="lecture-row">
        <div class="type-icon ${lecture.type === 'live' ? 'live' : ''}"><i class="fas ${lecture.type === 'live' ? 'fa-tower-broadcast' : 'fa-play'}"></i></div>
        <div>
          <h3>${escapeHTML(lecture.title)}</h3>
          <p>${escapeHTML(lecture.course)} &middot; ${escapeHTML(lecture.instructor)}</p>
          <div class="row-meta"><span>${lecture.type === 'live' ? 'Live' : 'Recorded'}</span><span>${escapeHTML(lecture.duration)}</span><span>${formatDate(lecture.date)}</span></div>
        </div>
        <button class="delete-btn" type="button" data-delete-id="${lecture.id}" aria-label="Delete ${escapeHTML(lecture.title)}" title="Delete lecture"><i class="fas fa-trash"></i></button>
      </article>`).join('');
  }

  function renderPeople(people) {
    const accounts = people.filter((person) => person.role !== 'admin');
    peopleEmpty.hidden = accounts.length > 0;
    peopleList.innerHTML = accounts.map((person) => `<tr><td>${escapeHTML(person.name || 'Unnamed')}</td><td>${escapeHTML(person.email)}</td><td><span class="role">${escapeHTML(person.role || 'student')}</span></td><td>${escapeHTML(person.joined || 'Existing account')}</td></tr>`).join('');
  }

  function render() {
    const lectures = getLectures();
    const people = JSON.parse(localStorage.getItem('brtqCandidates') || '[]');
    renderStats(lectures, people);
    renderLectures(lectures);
    renderPeople(people);
  }

  function updateTypeFields() {
    const isLive = lectureType.value === 'live';
    document.getElementById('date-label').textContent = isLive ? 'Date and time' : 'Release date';
    document.getElementById('url-label').textContent = isLive ? 'Meeting link' : 'Watch link';
    document.getElementById('lecture-url').placeholder = isLive ? 'https://meet.example.com/...' : 'https://video.example.com/...';
  }

  lectureType.addEventListener('change', updateTypeFields);
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const data = new FormData(form);
    const lecture = {
      id: `${Date.now()}-${Math.random().toString(16).slice(2)}`,
      title: data.get('title').trim(), type: data.get('type'), course: data.get('course').trim(),
      instructor: data.get('instructor').trim(), duration: data.get('duration').trim(), date: data.get('date'),
      url: data.get('url').trim(), description: data.get('description').trim(), createdAt: new Date().toISOString()
    };
    const lectures = [lecture, ...getLectures()];
    saveLectures(lectures);
    form.reset();
    updateTypeFields();
    render();
    showToast(`${lecture.type === 'live' ? 'Live' : 'Recorded'} lecture published.`);
  });

  lectureList.addEventListener('click', (event) => {
    const deleteButton = event.target.closest('[data-delete-id]');
    if (!deleteButton) return;
    saveLectures(getLectures().filter((lecture) => lecture.id !== deleteButton.dataset.deleteId));
    render();
    showToast('Lecture removed.');
  });

  document.getElementById('logout-button').addEventListener('click', () => {
    localStorage.removeItem('brtqUser');
    window.location.replace('index.html');
  });

  render();
  updateTypeFields();
});
