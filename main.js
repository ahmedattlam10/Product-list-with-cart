import "./style.css";
import products from "./data.json";

const productsGrid = document.querySelector("#products-grid");

const tw = (classes) => classes;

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

  const cartIcon = document.createElement("img");

  productsGrid.appendChild(productCard);
  productCard.append(imgWrapper, category, name, price);
  imgWrapper.append(pictureTag, addToCartBtn);
  pictureTag.append(sourceDesktopTag, sourceTabletTag, img);
  addToCartBtn.append(cartIcon, "Add to Cart");

  imgWrapper.className = tw("relative");

  sourceDesktopTag.srcset = products[i].image.desktop;
  sourceDesktopTag.media = "(min-width: 80rem)";
  sourceTabletTag.srcset = products[i].image.tablet;
  sourceTabletTag.media = "(min-width: 48rem)";
  img.src = products[i].image.mobile;
  img.alt = "";
  img.className = tw("w-full rounded-xl");

  addToCartBtn.type = "button";
  addToCartBtn.className = tw(
    "absolute bottom-0 left-1/2 flex w-max -translate-x-1/2 translate-y-1/2 cursor-pointer items-center gap-1 rounded-4xl border border-rose-400-clr bg-white px-8 py-3 text-sm font-semibold text-rose-900-clr transition-[border-color,color] duration-400 ease-in-out hover:border-red-clr hover:text-red-clr focus-visible:outline-3 focus-visible:outline-offset-3 focus-visible:outline-red-clr focus-visible:outline-dashed",
  );
  cartIcon.src = "./assets/images/icon-add-to-cart.svg";
  cartIcon.alt = "";

  category.textContent = products[i].category;
  category.className = tw("mt-10 block text-sm text-rose-500-clr");

  name.textContent = products[i].name;
  name.className = tw("mt-1 font-semibold text-rose-900-clr");

  price.textContent = "$" + products[i].price.toFixed(2);
  price.className = tw("mt-1 block font-semibold text-red-clr");
}
