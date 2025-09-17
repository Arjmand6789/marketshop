import { cart  } from "./app.js";
import { cartAdd } from "./app.js";

export function addToCart(id, containerPhoto) {
  const result = containerPhoto.filter((item) => item.id == id)[0];

  cart.push(result);
  console.log(result);
  cartAdd();
}