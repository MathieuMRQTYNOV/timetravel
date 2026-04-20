/* ───── CHATBOT ───── */
const cfab = document.getElementById('chatFab');
const cwin = document.getElementById('chatWin');
const cclose = document.getElementById('chatClose');
const cbody = document.getElementById('chatBody');
const cform = document.getElementById('chatForm');
const cinput = document.getElementById('chatInput');

cfab.addEventListener('click', () => cwin.classList.toggle('open'));
cclose.addEventListener('click', () => cwin.classList.remove('open'));

const history = [];

function addMsg(text, kind) {
  const el = document.createElement('div');
  el.className = 'msg msg-' + kind;
  el.textContent = text;
  cbody.appendChild(el);
  cbody.scrollTop = cbody.scrollHeight;
}
function typingOn() {
  const t = document.createElement('div');
  t.className = 'typing';
  t.id = 'typingInd';
  t.innerHTML = '<span></span><span></span><span></span>';
  cbody.appendChild(t);
  cbody.scrollTop = cbody.scrollHeight;
}
function typingOff() {
  const t = document.getElementById('typingInd');
  if (t) t.remove();
}

async function askMistral(message) {
  const res = await fetch('api/chat.php', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ message, history })
  });
  const data = await res.json().catch(() => ({}));
  if (res.status === 429) {
    const wait = data.retryAfter || 60;
    const err = new Error('rate_limited');
    err.rateLimited = true;
    err.retryAfter = wait;
    throw err;
  }
  if (!res.ok) throw new Error('HTTP ' + res.status);
  if (data.error) throw new Error(data.error);
  return data.reply;
}

async function handle(text) {
  addMsg(text, 'user');
  history.push({ role: 'user', content: text });
  typingOn();
  try {
    const reply = await askMistral(text);
    typingOff();
    addMsg(reply, 'bot');
    history.push({ role: 'assistant', content: reply });
  } catch (err) {
    typingOff();
    if (err.rateLimited) {
      addMsg(`Vous m'avez beaucoup sollicité — merci de patienter ${err.retryAfter}s avant votre prochaine question.`, 'bot');
    } else {
      addMsg("Notre concierge est momentanément indisponible. Explorez nos trois destinations ou notre formulaire de réservation en attendant.", 'bot');
    }
    console.error('Chatbot error:', err);
  }
}

cform.addEventListener('submit', e => {
  e.preventDefault();
  const v = cinput.value.trim();
  if (!v) return;
  cinput.value = '';
  handle(v);
});
document.querySelectorAll('.chip').forEach(c => {
  c.addEventListener('click', () => handle(c.dataset.q));
});
