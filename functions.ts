// Question 1: Calculate Discount

function calculateDiscount(
    price: number,
    discountPercent: number = 10
): number {
    return price - (price * discountPercent / 100);
}

console.log("Original Price:", 1000);
console.log("Default Discount (10%):", calculateDiscount(1000));
console.log("Custom Discount (20%):", calculateDiscount(1000, 20));

// Question 2: Apply Bulk Discount

function applyBulkDiscount(
    prices: number[],
    discountRate: number
): number[] {
    return prices.map(price => calculateDiscount(price, discountRate));
}

let prices: number[] = [1000, 2000, 3000, 4000];

console.log("Original Prices:", prices);
console.log("Discounted Prices:", applyBulkDiscount(prices, 10));

// Question 3: Block Scope and Function Scope

function demonstrateScope(): void {

    // Block Scope using let
    for (let i = 1; i <= 3; i++) {
        console.log("Block Scope:", i);
    }

    // console.log(i);
    // Error: Cannot find name 'i'.
    // let cannot be accessed outside the loop.

    // Function Scope using var
    for (var j = 1; j <= 3; j++) {
        console.log("Function Scope:", j);
    }

    // var can be accessed outside the loop
    console.log("Outside Loop:", j);
}

demonstrateScope();