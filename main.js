import "./style.css";
import products from "./data.json";

const productsGrid = document.querySelector("#products-grid");
const totalQuantityEl = document.querySelector("#total-quantity");
let totalQuantityValue = 0;
totalQuantityEl.textContent = totalQuantityValue;
const cartEmptyState = document.querySelector("#cart-empty-state");
const cartItemsEl = document.querySelector("#cart-items");
const cartItemTemplate = document.querySelector("#cart-item-template");
const cartSummaryEl = document.querySelector("#cart-summary");
const orderTotalEl = document.querySelector("#order-total");
let orderTotalValue = 0;
orderTotalEl.textContent = orderTotalValue;

const tw = (classes) => classes;

const sharedClasses = tw(
  "absolute bottom-0 left-1/2 flex w-42 -translate-x-1/2 translate-y-1/2 items-center gap-1 rounded-4xl border border-rose-400-clr py-3 text-sm font-semibold",
);

const addToCartClasses = tw(
  "cursor-pointer bg-white px-8 text-rose-900-clr transition-[border-color,color] duration-400 ease-in-out hover:border-red-clr hover:text-red-clr focus-visible:outline-3 focus-visible:outline-offset-3 focus-visible:outline-red-clr",
);

const quantityControlsClasses = tw(
  "justify-between bg-red-clr px-4 text-white",
);

for (let i = 0; i < products.length; i++) {
  const productCard = document.createElement("article");

  const imgWrapper = document.createElement("div");
  const category = document.createElement("span");
  const name = document.createElement("h2");
  const price = document.createElement("span");

  const pictureTag = document.createElement("picture");
  const sourceDesktopTag = document.createElement("source");
  const sourceTabletTag = document.createElement("source");
  const img = document.createElement("img");

  const addToCartBtn = document.createElement("button");
  const quantityControls = document.createElement("div");
  const minusIcon = document.createElement("span");
  const plusIcon = document.createElement("span");
  const minusBtn = document.createElement("button");
  const plusBtn = document.createElement("button");
  const quantityEl = document.createElement("span");
  let quantityValue = 0;

  const cartIcon = document.createElement("img");

  const cartItemClone = cartItemTemplate.content.cloneNode(true);
  const cartItemEl = cartItemClone.firstElementChild;

  const itemQuantityEl = cartItemEl.querySelector(".item-quantitiy");
  const itemSubtotalEl = cartItemEl.querySelector(".item-subtotal");

  const removeBtn = cartItemEl.querySelector(".remove-btn");

  productsGrid.appendChild(productCard);
  productCard.append(imgWrapper, category, name, price);
  imgWrapper.append(pictureTag, addToCartBtn);
  pictureTag.append(sourceDesktopTag, sourceTabletTag, img);
  addToCartBtn.append(cartIcon, "Add to Cart");
  minusBtn.appendChild(minusIcon);
  plusBtn.appendChild(plusIcon);

  imgWrapper.className = tw("relative");

  sourceDesktopTag.srcset = products[i].image.desktop;
  sourceDesktopTag.media = "(min-width: 80rem)";
  sourceTabletTag.srcset = products[i].image.tablet;
  sourceTabletTag.media = "(min-width: 48rem)";
  img.src = products[i].image.mobile;
  img.alt = "";
  img.className = tw("w-full overflow-hidden rounded-xl");

  addToCartBtn.type = "button";
  addToCartBtn.className = `${sharedClasses} ${addToCartClasses}`;

  cartIcon.src = "./assets/images/icon-add-to-cart.svg";
  cartIcon.alt = "";
  minusIcon.className = tw(
    "size-2.5 bg-current mask-[url('./assets/images/icon-decrement-quantity.svg')] mask-contain mask-center mask-no-repeat",
  );
  minusBtn.className = tw(
    "grid h-5 w-5 cursor-pointer place-items-center rounded-full border border-white text-white transition-[color,background-color] duration-300 ease-in-out hover:bg-white hover:text-red-clr focus-visible:bg-white focus-visible:text-red-clr focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-white",
  );
  minusBtn.ariaLabel = "Decrease quantity";
  minusBtn.type = "button";
  plusIcon.className = tw(
    "size-2.5 bg-current mask-[url(./assets/images/icon-increment-quantity.svg)] mask-contain mask-center mask-no-repeat",
  );
  plusBtn.className = tw(
    "grid h-5 w-5 cursor-pointer place-items-center rounded-full border border-white text-white transition-[color,background-color] duration-300 ease-in-out hover:bg-white hover:text-red-clr focus-visible:bg-white focus-visible:text-red-clr focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-white",
  );
  plusBtn.ariaLabel = "Increase quantity";
  plusBtn.type = "button";
  quantityEl.textContent = quantityValue;

  category.textContent = products[i].category;
  category.className = tw("mt-10 block text-sm text-rose-500-clr");

  name.textContent = products[i].name;
  name.className = tw("mt-1 font-semibold text-rose-900-clr");

  price.textContent = "$" + products[i].price.toFixed(2);
  price.className = tw("mt-1 block font-semibold text-red-clr");

  cartItemEl.querySelector("h3").textContent = products[i].name;
  cartItemEl.querySelector(".unit-price").textContent =
    "@ $" + products[i].price.toFixed(2);
  removeBtn.ariaLabel = "Remove " + products[i].name + " from cart";

  addToCartBtn.addEventListener("click", () => {
    quantityValue = 1;
    quantityEl.textContent = quantityValue;
    addToCartBtn.replaceWith(quantityControls);
    quantityControls.className = `${sharedClasses} ${quantityControlsClasses}`;
    quantityControls.append(minusBtn, quantityEl, plusBtn);
    img.classList.add(tw("border-2"), tw("border-red-clr"));
    totalQuantityValue++;
    totalQuantityEl.textContent = totalQuantityValue;
    cartEmptyState.hidden = true;
    cartItemsEl.hidden = false;
    cartItemsEl.append(cartItemEl);
    itemQuantityEl.textContent = quantityValue + "x";
    itemSubtotalEl.textContent =
      "$" + (quantityValue * products[i].price).toFixed(2);
    cartSummaryEl.hidden = false;
    orderTotalValue += products[i].price;
    orderTotalEl.textContent = "$" + orderTotalValue.toFixed(2);
  });

  plusBtn.addEventListener("click", () => {
    quantityValue++;
    quantityEl.textContent = quantityValue;
    totalQuantityValue++;
    totalQuantityEl.textContent = totalQuantityValue;
    itemQuantityEl.textContent = quantityValue + "x";
    itemSubtotalEl.textContent =
      "$" + (quantityValue * products[i].price).toFixed(2);

    orderTotalValue += products[i].price;
    orderTotalEl.textContent = "$" + orderTotalValue.toFixed(2);
  });
  minusBtn.addEventListener("click", () => {
    if (quantityValue > 1) {
      quantityValue--;
      quantityEl.textContent = quantityValue;
      itemQuantityEl.textContent = quantityValue + "x";
      itemSubtotalEl.textContent =
        "$" + (quantityValue * products[i].price).toFixed(2);
    } else {
      quantityControls.replaceWith(addToCartBtn);
      img.classList.remove(tw("border-2"), tw("border-red-clr"));
      quantityValue = 0;
      cartItemEl.remove();

      if (totalQuantityValue === 1) {
        cartEmptyState.hidden = false;
        cartItemsEl.hidden = true;
        cartSummaryEl.hidden = true;
      }
    }
    totalQuantityValue--;
    totalQuantityEl.textContent = totalQuantityValue;

    orderTotalValue -= products[i].price;
    orderTotalEl.textContent = "$" + orderTotalValue.toFixed(2);
  });
  removeBtn.addEventListener("click", () => {
    cartItemEl.remove();
    totalQuantityValue = totalQuantityValue - quantityValue;
    totalQuantityEl.textContent = totalQuantityValue;
    orderTotalValue -= products[i].price * quantityValue;
    orderTotalEl.textContent = "$" + orderTotalValue.toFixed(2);
    quantityValue = 0;
    quantityControls.replaceWith(addToCartBtn);
    img.classList.remove(tw("border-2"), tw("border-red-clr"));
    if (totalQuantityValue === 0) {
      cartEmptyState.hidden = false;
      cartItemsEl.hidden = true;
      cartSummaryEl.hidden = true;
    }
  });
}
