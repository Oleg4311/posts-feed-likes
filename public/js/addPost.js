const addForm = document.querySelector('.add-post');

addForm?.addEventListener('submit', async (event) => {
  event.preventDefault();
  const response = await fetch('/', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(Object.fromEntries(new FormData(addForm))),
  });
  // страница рисуется на сервере: после добавления перезагружаем, не собирая HTML из ввода
  if (response.ok) window.location.reload();
  else alert((await response.json()).error);
});
