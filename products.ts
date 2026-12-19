// Question 1: Product Interface

interface Product {
    id: number;
    name: string;
    price: number;
    inStock: boolean;
    tags?: string[];
}

// Question 2: Array of Product Objects

let products: Product[] = [
    {
        id: 101,
        name: "Laptop",
        price: 45000,
        inStock: true,
        tags: ["Electronics"]
    },
    {
        id: 102,
        name: "Mobile",
        price: 20000,
        inStock: true,
        tags: ["Electronics"]
    },
    {
        id: 103,
        name: "Keyboard",
        price: 1500,
        inStock: false
    },
    {
        id: 104,
        name: "Mouse",
        price: 500,
        inStock: true
    }
];

console.log("All Products:");
console.table(products);

// Question 3: Get Available Products

function getAvailableProducts(products: Product[]): Product[] {
    return products.filter(product => product.inStock === true);
}

console.log("Available Products:");
console.table(getAvailableProducts(products));

// Question 4: Interface Extension

interface DiscountedProduct extends Product {
    discountPercent: number;
}

function applyDiscountToProducts(
    products: Product[]
): DiscountedProduct[] {

    const discountPercent: number = 10;

    return products.map(product => ({
        ...product,
        price: product.price - (product.price * discountPercent / 100),
        discountPercent: discountPercent
    }));
}

console.log("Discounted Products:");
console.table(applyDiscountToProducts(products));