let person = {
  hunger: 30,
  energy: 40,
  fun: 40,
  social: 40,
  room: 'living',
  action: 'idle'
};

function updateUI() {
  document.getElementById('hunger').value = person.hunger;
  document.getElementById('energy').value = person.energy;
  document.getElementById('fun').value = person.fun;
  document.getElementById('social').value = person.social;
  document.getElementById('status').textContent = `${person.action} im ${roomName(person.room)}`;
  movePerson();
}

function roomName(room) {
  switch(room) {
    case 'kitchen': return 'Küche';
    case 'living': return 'Wohnzimmer';
    case 'bedroom': return 'Schlafzimmer';
  }
}

function movePerson() {
  const p = document.getElementById('person');
  if (person.room === 'kitchen') { p.style.left = '20px'; p.style.top = '40px'; }
  if (person.room === 'living') { p.style.left = '150px'; p.style.top = '40px'; }
  if (person.room === 'bedroom') { p.style.left = '280px'; p.style.top = '40px'; }
}

function tick() {
  person.hunger = Math.min(100, person.hunger + 0.5);
  person.energy = Math.min(100, person.energy + 0.3);
  person.fun = Math.min(100, person.fun + 0.2);
  person.social = Math.min(100, person.social + 0.15);
  decideAction();
  updateUI();
}

function decideAction() {
  let needs = [
    { key: 'hunger', value: person.hunger },
    { key: 'energy', value: person.energy },
    { key: 'fun', value: person.fun },
    { key: 'social', value: person.social }
  ];
  let worst = needs.sort((a,b)=>b.value-a.value)[0];
  switch(worst.key) {
    case 'hunger':
      person.room = 'kitchen';
      person.action = 'kocht';
      person.hunger = Math.max(0, person.hunger - 1);
      break;
    case 'energy':
      person.room = 'bedroom';
      person.action = 'schläft';
      person.energy = Math.max(0, person.energy - 1.2);
      break;
    case 'fun':
      person.room = 'living';
      person.action = 'liest';
      person.fun = Math.max(0, person.fun - 0.8);
      break;
    case 'social':
      person.room = 'living';
      person.action = 'telefoniert';
      person.social = Math.max(0, person.social - 0.6);
      break;
  }
}

function feed() {
  person.room = 'kitchen';
  person.action = 'isst';
  person.hunger = Math.max(0, person.hunger - 40);
  updateUI();
}
function chat() {
  person.room = 'living';
  person.action = 'chattet';
  person.social = Math.max(0, person.social - 35);
  updateUI();
}
function dance() {
  person.room = 'living';
  person.action = 'tanzt';
  person.fun = Math.max(0, person.fun - 40);
  updateUI();
}
function nap() {
  person.room = 'bedroom';
  person.action = 'macht Nickerchen';
  person.energy = Math.max(0, person.energy - 50);
  updateUI();
}
function readBook() {
  person.room = 'living';
  person.action = 'liest';
  person.fun = Math.max(0, person.fun - 25);
  updateUI();
}

setInterval(tick, 1000);
updateUI();

if ('serviceWorker' in navigator) {
  navigator.serviceWorker.register('service-worker.js');
}
