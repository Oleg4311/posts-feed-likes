function buildEditForm(card) {
  const form = document.createElement('form');
  form.className = 'edit-form mt-3';

  const url = document.createElement('input');
  url.type = 'url';
  url.name = 'url';
  url.required = true;
  url.className = 'form-control mb-2';
  url.value = card.querySelector('.post-image').getAttribute('src');

  const post = document.createElement('textarea');
  post.name = 'post';
  post.required = true;
  post.className = 'form-control mb-2';
  post.value = card.querySelector('.post-text').textContent;

  const submit = document.createElement('button');
  submit.type = 'submit';
  submit.className = 'btn btn-primary';
  submit.textContent = 'Сохранить';

  form.append(url, post, submit);
  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    const response = await fetch(`/allPosts/${card.dataset.id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(Object.fromEntries(new FormData(form))),
    });
    if (response.ok) window.location.reload();
    else alert('Не удалось сохранить пост');
  });
  return form;
}

document.querySelector('.feed').addEventListener('click', (event) => {
  const button = event.target.closest('.edit-post');
  if (!button) return;
  const card = button.closest('.post');
  button.disabled = true;
  card.querySelector('.card-body').append(buildEditForm(card));
});
