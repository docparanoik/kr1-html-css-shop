// Браузер проверяет обязательные поля до события submit.
const orderForm = document.querySelector('#order');
const confirmation = document.querySelector('#confirmation');

orderForm.addEventListener('submit', (event) => {
  event.preventDefault();
  confirmation.showModal();
});
