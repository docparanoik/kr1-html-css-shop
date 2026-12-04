const dialog = document.querySelector('#order-dialog');
const orderForm = document.querySelector('[data-order-form]');
const successMessage = document.querySelector('[data-order-success]');

if (dialog) {
  document.querySelectorAll('[data-order-product]').forEach((button) => {
    button.addEventListener('click', () => {
      orderForm.reset();
      clearErrors();
      successMessage.hidden = true;
      orderForm.elements.model.value = button.dataset.orderProduct;
      dialog.showModal();
    });
  });
}

function clearErrors() {
  orderForm.querySelectorAll('[aria-invalid]').forEach((field) => {
    field.removeAttribute('aria-invalid');
  });
}

orderForm.addEventListener('input', ({ target }) => {
  if (target.validity?.valid) {
    target.removeAttribute('aria-invalid');
  }
  successMessage.hidden = true;
});

orderForm.addEventListener('submit', (event) => {
  event.preventDefault();
  clearErrors();

  if (!orderForm.checkValidity()) {
    orderForm.querySelectorAll(':invalid').forEach((field) => {
      field.setAttribute('aria-invalid', 'true');
    });
    orderForm.reportValidity();
    return;
  }

  orderForm.reset();
  dialog?.close();
  successMessage.hidden = false;
});
