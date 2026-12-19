export {};

// Error 1: Fixed type mismatch

let price: number = 1000;

console.log("Price:", price);

// Error 2: Fixed missing argument

function calculateDiscount(
    price: number,
    discountPercent: number
): number {
    return price - (price * discountPercent / 100);
}

console.log("Discounted Price:", calculateDiscount(1000, 10));