"use strict";
// Question 1: Basic Types and Variables
let productName = "Laptop";
let price = 45000;
let inStock = true;
let tags = ["Electronics", "Computer"];
let productId = 101;
// Question 2: Print Product Information
function printProductInfo() {
    console.log(`Product ID: ${productId}, Name: ${productName}, Price: Rs.${price}, In Stock: ${inStock}, Tags: ${tags.join(", ")}`);
}
printProductInfo();
// Question 3: Any and Specific Types
let quantity = 10;
console.log("Using any:", quantity);
// Refactored version
let productQuantity = 10;
console.log("Using number:", productQuantity);
// Using number is safer because it prevents
// assigning values of incompatible data types.
