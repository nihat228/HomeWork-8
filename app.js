const successButton = document.querySelector("#success");
const failureButton = document.querySelector("#failure");
const retryButton = document.querySelector("#retry");
const result = document.querySelector("#result");
const loading = document.querySelector("#loading");

let lastOrder = null;

function makeOrder(success) {
  loading.textContent = "Оформляем заказ...";

  const order = new Promise(function (resolve, reject) {
    setTimeout(function () {
      if (success) {
        resolve("Заказ снаряжения оформлен успешно!");
      } else {
        reject("Не удалось оформить заказ.");
      }
    }, 1000);
  });

  order
    .then(function (message) {
      result.textContent = message;
      loading.textContent = "Ожидание";
    })
    .catch(function (message) {
      result.textContent = message;
      loading.textContent = "Ожидание";
    });
}

successButton.addEventListener("click", function () {
  lastOrder = true;
  makeOrder(true);
});

failureButton.addEventListener("click", function () {
  lastOrder = false;
  makeOrder(false);
});

retryButton.addEventListener("click", function () {
  if (lastOrder === true) {
    makeOrder(true);
  } else if (lastOrder === false) {
    makeOrder(false);
  } else {
    result.textContent = "Сначала сделайте заказ.";
  }
});