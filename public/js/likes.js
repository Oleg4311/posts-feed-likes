document.querySelector('.feed').addEventListener('click', async (event) => {
  const button = event.target.closest('.like');
  if (!button) return;
  const card = button.closest('.post');
  button.disabled = true;
  const response = await fetch(`/${card.dataset.id}/like`, { method: 'POST' });
  if (!response.ok) {
    button.disabled = false;
    return;
  }
  const { likes } = await response.json();
  card.querySelector('.likes-count').textContent = `Лайков: ${likes}`;
});
