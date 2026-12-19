// Question 1: Basic Types and Variables

let productName: string = "Laptop";
let price: number = 45000;
let inStock: boolean = true;
let tags: string[] = ["Electronics", "Computer"];
let productId: number | string = 101;

// Question 2: Print Product Information

function printProductInfo(): void {
    console.log(`Product ID: ${productId}, Name: ${productName}, Price: Rs.${price}, In Stock: ${inStock}, Tags: ${tags.join(", ")}`);
}

printProductInfo();

// Question 3: Any and Specific Types

let quantity: any = 10;
console.log("Using any:", quantity);

// Refactored version
let productQuantity: number = 10;
console.log("Using number:", productQuantity);

// Using number is safer because it prevents
// assigning values of incompatible data types.