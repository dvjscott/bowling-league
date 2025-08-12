const ADMIN_PASS = 'letmein123';
let loggedIn = false;

function login() {
  const pass = document.getElementById('adminPass').value;
  if (pass === ADMIN_PASS) {
    loggedIn = true;
    document.getElementById('loginSection').classList.add('hidden');
    document.getElementById('adminSection').classList.remove('hidden');
  } else {
    document.getElementById('loginError').textContent = 'Wrong password';
  }
}

function updateSchedule() { saveFromCSV('schedule', 'scheduleInput'); }
function updateStandings() { saveFromCSV('standings', 'standingsInput'); }
function updateTeams() { saveFromCSV('teams', 'teamsInput'); }

function saveFromCSV(key, textareaId) {
  if (!loggedIn) return;
  const rows = document.getElementById(textareaId).value.trim().split('\n')
    .map(r => r.split(',').map(c => c.trim()));
  const data = JSON.parse(localStorage.getItem('bowlingData') || '{}');
  data[key] = rows;
  localStorage.setItem('bowlingData', JSON.stringify(data));
  alert(`${key} updated!`);
}
