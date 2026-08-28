
const products = document.querySelectorAll(".card-body .card");

const totalElement = document.querySelector(".total");

products.forEach((product) => {

  // Boutons + et -
  const plusButton = product.querySelector(".fa-plus-circle");
  const minusButton = product.querySelector(".fa-minus-circle");

  const quantityElement = product.querySelector(".quantity");

  // Bouton supprimer
  const deleteButton = product.querySelector(".fa-trash-alt");

  // Bouton coeur
  const heartButton = product.querySelector(".fa-heart");

  // Prix unitaire
  const unitPriceElement = product.querySelector(".unit-price");

  // Transformer "100 $" en nombre 100
  const unitPrice = parseFloat(unitPriceElement.textContent);

  plusButton.addEventListener("click", () => {
    let quantity = parseInt(quantityElement.textContent);

    quantity++;

    quantityElement.textContent = quantity;

    updateTotal();
  });

  minusButton.addEventListener("click", () => {
    let quantity = parseInt(quantityElement.textContent);

    if (quantity > 0) {
      quantity--;

      quantityElement.textContent = quantity;

      updateTotal();
    }
  });

  
  deleteButton.addEventListener("click", () => {
    product.remove();

    updateTotal();
  });

  heartButton.addEventListener("click", () => {

    heartButton.classList.toggle("liked");

  });
});

function updateTotal() {

  let total = 0;

  const products = document.querySelectorAll(".card-body .card");

  products.forEach((product) => {

    const quantity = parseInt(
      product.querySelector(".quantity").textContent
    );

    const unitPrice = parseFloat(
      product.querySelector(".unit-price").textContent
    );

    total += quantity * unitPrice;
  });

  // Afficher le total
  totalElement.textContent = total + " $";
}