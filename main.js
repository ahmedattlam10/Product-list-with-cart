import "./style.css";
import products from "./data.json";

// Products
const productsGridEl = document.querySelector("#products-grid");
const productControls = [];

// Shopping Cart
const totalQuantityEl = document.querySelector("#total-quantity");
const cartEmptyStateEl = document.querySelector("#cart-empty-state");
const cartItemsEl = document.querySelector("#cart-items");
const cartItemTemplateEl = document.querySelector("#cart-item-template");

// Cart Summary
const cartSummaryEl = document.querySelector("#cart-summary");
const orderTotalEl = document.querySelector("#order-total");
const confirmOrderBtn = cartSummaryEl.querySelector("#confirm-order-btn");

// Order Confirmation Modal
const orderConfirmationDialogEl = document.querySelector("#order-confirmation");
const orderItemsEl = document.querySelector("#order-items");
const orderItemTemplateEl = document.querySelector("#order-item-template");
const confirmedOrderTotalEl = document.querySelector(".confirmed-order-total");
const startNewOrderBtn = orderConfirmationDialogEl.querySelector(
  "#start-new-order-btn",
);

// Cart State
const productQuantities = new Array(products.length).fill(0);

// Initial UI Setup
updateTotalOrderDisplay();

// Helper Functions
const tw = (classes) => classes;

function formatPrice(price) {
  return "$" + price.toFixed(2);
}

// Product Controls Styles
const sharedControlClasses = tw(
  "absolute bottom-0 left-1/2 flex w-42 -translate-x-1/2 translate-y-1/2 items-center gap-1 rounded-4xl border border-rose-400-clr py-3 text-sm font-semibold",
);
const addToCartClasses = tw(
  "cursor-pointer justify-center bg-white px-4 whitespace-nowrap text-rose-900-clr transition-[border-color,color] duration-400 ease-in-out hover:border-red-clr hover:text-red-clr focus-visible:outline-3 focus-visible:outline-offset-3 focus-visible:outline-red-clr",
);
const quantityControlsClasses = tw(
  "justify-between bg-red-clr px-4 text-white",
);
const minusPlusBtnsClasses = tw(
  "grid h-5 w-5 cursor-pointer place-items-center rounded-full border border-white text-white transition-[color,background-color] duration-300 ease-in-out hover:bg-white hover:text-red-clr focus-visible:bg-white focus-visible:text-red-clr focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-white",
);
const minusPlusIconsSharedClasses = tw(
  "size-2.5 bg-current mask-contain mask-center mask-no-repeat",
);

// Element Creation
function createProductCard(product) {
  const productCardEl = document.createElement("article");

  const imgWrapperEl = document.createElement("div");
  const pictureEl = document.createElement("picture");
  const sourceDesktopEl = document.createElement("source");
  const sourceTabletEl = document.createElement("source");
  const productImgEl = document.createElement("img");

  const categoryEl = document.createElement("span");
  const nameEl = document.createElement("h2");
  const priceEl = document.createElement("span");

  const addToCartBtn = document.createElement("button");
  const addToCartIcon = document.createElement("img");

  productCardEl.append(imgWrapperEl, categoryEl, nameEl, priceEl);
  imgWrapperEl.append(pictureEl, addToCartBtn);
  pictureEl.append(sourceDesktopEl, sourceTabletEl, productImgEl);
  addToCartBtn.append(addToCartIcon, "Add to Cart");

  imgWrapperEl.className = tw("relative");
  sourceDesktopEl.srcset = product.image.desktop;
  sourceDesktopEl.media = "(min-width: 80rem)";
  sourceTabletEl.srcset = product.image.tablet;
  sourceTabletEl.media = "(min-width: 48rem)";
  productImgEl.src = product.image.mobile;
  productImgEl.alt = "";
  productImgEl.className = tw("w-full overflow-hidden rounded-xl");

  addToCartBtn.type = "button";
  addToCartBtn.ariaLabel = `Add to Cart: ${product.name}`;
  addToCartBtn.className = `${sharedControlClasses} ${addToCartClasses}`;
  addToCartIcon.src = "/assets/images/icon-add-to-cart.svg";
  addToCartIcon.alt = "";

  categoryEl.textContent = product.category;
  categoryEl.className = tw("mt-10 block text-sm text-rose-500-clr");

  nameEl.textContent = product.name;
  nameEl.className = tw("mt-1 font-semibold text-rose-900-clr");

  priceEl.textContent = formatPrice(product.price);
  priceEl.className = tw("mt-1 block font-semibold text-red-clr");

  return { productCardEl, addToCartBtn, productImgEl };
}

function createQuantityControls(productQuantity, productName) {
  const quantityControlsEl = document.createElement("div");
  const minusIcon = document.createElement("span");
  const plusIcon = document.createElement("span");
  const minusBtn = document.createElement("button");
  const plusBtn = document.createElement("button");
  const quantityEl = document.createElement("span");

  quantityControlsEl.append(minusBtn, quantityEl, plusBtn);
  minusBtn.appendChild(minusIcon);
  plusBtn.appendChild(plusIcon);

  minusIcon.className = tw(
    `${minusPlusIconsSharedClasses} mask-[url('/assets/images/icon-decrement-quantity.svg')]`,
  );
  minusBtn.className = minusPlusBtnsClasses;
  minusBtn.ariaLabel = `Decrease quantity for ${productName}`;
  minusBtn.type = "button";

  plusIcon.className = tw(
    `${minusPlusIconsSharedClasses} mask-[url('/assets/images/icon-increment-quantity.svg')]`,
  );
  plusBtn.className = minusPlusBtnsClasses;
  plusBtn.ariaLabel = `Increase quantity for ${productName}`;
  plusBtn.type = "button";

  quantityEl.textContent = productQuantity;

  quantityControlsEl.className = `${sharedControlClasses} ${quantityControlsClasses}`;

  return { quantityControlsEl, minusBtn, plusBtn, quantityEl };
}

function createCartItem(item) {
  const cartItemClone = cartItemTemplateEl.content.cloneNode(true);
  const cartItemEl = cartItemClone.firstElementChild;
  const itemQuantityEl = cartItemEl.querySelector(".item-quantity");
  const itemSubtotalEl = cartItemEl.querySelector(".item-subtotal");
  const removeBtn = cartItemEl.querySelector(".remove-btn");

  cartItemEl.querySelector("h3").textContent = item.name;
  cartItemEl.querySelector(".unit-price").textContent =
    "@ " + formatPrice(item.price);

  removeBtn.ariaLabel = "Remove " + item.name + " from cart";

  return { cartItemEl, itemQuantityEl, itemSubtotalEl, removeBtn };
}

function createOrderItem(item, itemQuantity) {
  const orderItemClone = orderItemTemplateEl.content.cloneNode(true);
  const orderItemEl = orderItemClone.firstElementChild;

  orderItemEl.querySelector("img").src = item.image.thumbnail;

  orderItemEl.querySelector("h3").textContent = item.name;
  orderItemEl.querySelector(".order-unit-price").textContent =
    "@ " + formatPrice(item.price);
  orderItemEl.querySelector(".order-quantity").textContent = itemQuantity + "x";
  orderItemEl.querySelector(".order-subtotal-price").textContent = formatPrice(
    item.price * itemQuantity,
  );
  return orderItemEl;
}

// Cart Calculations
function getTotalQuantity() {
  return productQuantities.reduce(
    (acc, productQuantity) => acc + productQuantity,
    0,
  );
}

function getOrderTotal() {
  return productQuantities.reduce(
    (acc, productQuantity, index) =>
      acc + productQuantity * products[index].price,
    0,
  );
}

//Cart UI Display
function updateTotalOrderDisplay() {
  totalQuantityEl.textContent = getTotalQuantity();
  orderTotalEl.textContent = formatPrice(getOrderTotal());
}

function updateCartState() {
  const isCartEmpty = getTotalQuantity() === 0;
  cartEmptyStateEl.hidden = !isCartEmpty;
  cartItemsEl.hidden = isCartEmpty;
  cartSummaryEl.hidden = isCartEmpty;
}

// Product Initialization
for (let i = 0; i < products.length; i++) {
  const { productCardEl, productImgEl, addToCartBtn } = createProductCard(
    products[i],
  );
  const { quantityControlsEl, minusBtn, plusBtn, quantityEl } =
    createQuantityControls(productQuantities[i], products[i].name);
  const { cartItemEl, itemQuantityEl, itemSubtotalEl, removeBtn } =
    createCartItem(products[i]);

  productsGridEl.appendChild(productCardEl);

  function updateProductDisplay() {
    quantityEl.textContent = productQuantities[i];
    itemQuantityEl.textContent = productQuantities[i] + "x";
    itemSubtotalEl.textContent = formatPrice(
      productQuantities[i] * products[i].price,
    );
  }

  function removeProductFromCart() {
    productQuantities[i] = 0;
    cartItemEl.remove();
    productImgEl.classList.remove(tw("border-2"), tw("border-red-clr"));
    quantityControlsEl.replaceWith(addToCartBtn);
    addToCartBtn.focus();
  }

  productControls.push({
    img: productImgEl,
    addToCartBtn,
    quantityControlsEl,
  });

  addToCartBtn.addEventListener("click", () => {
    productQuantities[i] = 1;
    updateProductDisplay();
    updateTotalOrderDisplay();
    addToCartBtn.replaceWith(quantityControlsEl);
    plusBtn.focus();
    productImgEl.classList.add(tw("border-2"), tw("border-red-clr"));
    cartItemsEl.append(cartItemEl);
    updateCartState();
  });

  plusBtn.addEventListener("click", () => {
    productQuantities[i]++;
    updateProductDisplay();
    updateTotalOrderDisplay();
  });

  minusBtn.addEventListener("click", () => {
    if (productQuantities[i] > 1) {
      productQuantities[i]--;
      updateProductDisplay();
    } else {
      removeProductFromCart();
    }
    updateTotalOrderDisplay();
    updateCartState();
  });

  removeBtn.addEventListener("click", () => {
    removeProductFromCart();
    updateTotalOrderDisplay();
    updateCartState();
  });
}

// Order Confirmation
confirmOrderBtn.addEventListener("click", () => {
  orderItemsEl.replaceChildren(orderItemTemplateEl);
  for (let i = 0; i < products.length; i++) {
    if (productQuantities[i]) {
      orderItemsEl.appendChild(
        createOrderItem(products[i], productQuantities[i]),
      );
    }
  }
  confirmedOrderTotalEl.textContent = formatPrice(getOrderTotal());
  orderConfirmationDialogEl.showModal();
});

// Order Reset
startNewOrderBtn.addEventListener("click", () => {
  orderConfirmationDialogEl.close();
  cartItemsEl.replaceChildren(cartItemTemplateEl);
  productQuantities.fill(0);
  updateTotalOrderDisplay();
  updateCartState();
  productControls.forEach((productControl) => {
    productControl.img.classList.remove(tw("border-2"), tw("border-red-clr"));
    productControl.quantityControlsEl.replaceWith(productControl.addToCartBtn);
  });
  productControls[0].addToCartBtn.focus();
});
