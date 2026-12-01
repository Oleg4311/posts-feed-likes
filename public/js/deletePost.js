document.querySelector('.feed').addEventListener('click', async (event) => {
  const button = event.target.closest('.remove-post');
  if (!button) return;
  const card = button.closest('.post');
  const response = await fetch(`/allPosts/${card.dataset.id}`, { method: 'DELETE' });
  if (response.ok) card.remove();
});
