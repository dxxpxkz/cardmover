let selected = null;

document.querySelectorAll('.emoji').forEach(el => {
  el.addEventListener('click', () => {
    document.querySelectorAll('.emoji').forEach(e => e.classList.remove('selected'));
    el.classList.add('selected');
    selected = el.dataset.emoji;
  });
});

document.getElementById('submit').addEventListener('click', async () => {
  const comment = document.getElementById('comment').value;
  const popup = document.getElementById('popup');

  if (!selected) {
    popup.style.display = 'block';
    popup.style.background = '#dc3545';
    popup.textContent = 'Please select an emoji!';
    return;
  }

  const response = await fetch('/submit_feedback', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ emoji: selected, comment })
  });
  const result = await response.json();

  popup.style.display = 'block';
  popup.style.background = '#28a745';
  popup.textContent = result.message;

  document.getElementById('comment').value = '';
  document.querySelectorAll('.emoji').forEach(e => e.classList.remove('selected'));
  selected = null;

  setTimeout(() => popup.style.display = 'none', 2000);
});
