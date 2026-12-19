"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
// Error 1: Fixed type mismatch
let price = 1000;
console.log("Price:", price);
// Error 2: Fixed missing argument
function calculateDiscount(price, discountPercent) {
    return price - (price * discountPercent / 100);
}
console.log("Discounted Price:", calculateDiscount(1000, 10));
