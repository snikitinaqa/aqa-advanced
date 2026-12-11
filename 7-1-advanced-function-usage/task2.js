//рекурсивний лічильник з домшнього завдання

function countdown(num) {
  if (num > 0) {
    console.log(num);
    countdown(num-1);
  }
}

countdown(5);


//адаптація рекурсії для тесту очищення кошика

// function clearCart(itemCount) {
//   if (itemCount < 0) {
//     throw new Error("Invalid item count");
//   }
//   if (itemCount > 0) {
//     console.log("Removed 1 item from cart. " + (itemCount - 1) + " items left in cart");
//     clearCart(itemCount - 1);
//   } else {
//     console.log("🛒 Cart is empty");
//   }
// }

// try {
//   clearCart(3);
// } catch (error) {
//   console.log(error.message);
// }

// try {
//   clearCart(0);
// } catch (error) {
//   console.log(error.message);
// }

// try {
//   clearCart(-1);
// } catch (error) {
//   console.log(error.message);
// }