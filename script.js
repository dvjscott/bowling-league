const scheduleTable = document.getElementById('scheduleTable');
const standingsTable = document.getElementById('standingsTable');
const teamsList = document.getElementById('teamsList');
const themeToggle = document.getElementById('themeToggle');

// Theme
if (localStorage.getItem('theme') === 'dark') {
  document.body.classList.add('dark');
  themeToggle.checked = true;
}
themeToggle.addEventListener('change', () => {
  document.body.classList.toggle('dark');
  localStorage.setItem('theme', document.body.classList.contains('dark') ? 'dark' : 'light');
});

// Data loading
loadData();
function loadData() {
  const data = JSON.parse(localStorage.getItem('bowlingData') || '{}');
  (data.schedule || []).forEach(r => insertRow(scheduleTable, r));
  (data.standings || []).forEach(r => insertRow(standingsTable, r));
  (data.teams || []).forEach(r => insertTeam(r));
}
function insertRow(tbl, cols) {
  const tr = tbl.insertRow();
  cols.forEach(c => tr.insertCell().innerText = c);
}
function insertTeam([name, captain]) {
  const li = document.createElement('li');
  li.textContent = `${name} – Captain: ${captain}`;
  teamsList.appendChild(li);
}
