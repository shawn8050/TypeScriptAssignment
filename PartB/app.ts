// Product Interface
interface Product {
    id: number;
    name: string;
    price: number;
    inStock: boolean;
    tags?: string[];
}

// Extended Interface
interface DiscountedProduct extends Product {
    discountPercent: number;
}

// Sample Products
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
        inStock: false,
        tags: ["Accessories"]
    },
    {
        id: 104,
        name: "Mouse",
        price: 500,
        inStock: true,
        tags: ["Accessories"]
    }
];

// Load Saved Products
const savedProducts = localStorage.getItem("inventoryProducts");

if (savedProducts) {
    try {
        products = JSON.parse(savedProducts);
    } catch {
        console.log("Unable to load saved products.");
    }
}

let editingId: number | null = null;

// HTML Elements
const productForm = document.getElementById("productForm") as HTMLFormElement;
const productId = document.getElementById("productId") as HTMLInputElement;
const productName = document.getElementById("productName") as HTMLInputElement;
const price = document.getElementById("price") as HTMLInputElement;
const tags = document.getElementById("tags") as HTMLInputElement;
const inStock = document.getElementById("inStock") as HTMLInputElement;

const productTable = document.getElementById("productTable") as HTMLTableSectionElement;
const searchInput = document.getElementById("searchInput") as HTMLInputElement;
const stockFilter = document.getElementById("stockFilter") as HTMLSelectElement;

const submitButton = document.getElementById("submitButton") as HTMLButtonElement;
const cancelEdit = document.getElementById("cancelEdit") as HTMLButtonElement;
const formTitle = document.getElementById("formTitle") as HTMLElement;

const discountInput = document.getElementById("discountPercent") as HTMLInputElement;
const discountButton = document.getElementById("applyDiscount") as HTMLButtonElement;

// Save Products
function saveProducts(): void {
    localStorage.setItem(
        "inventoryProducts",
        JSON.stringify(products)
    );
}

// Calculate Discount
function calculateDiscount(
    price: number,
    discountPercent: number = 10
): number {
    return Number(
        (price - price * discountPercent / 100).toFixed(2)
    );
}

// Apply Bulk Discount
function applyBulkDiscount(
    prices: number[],
    discountRate: number
): number[] {
    return prices.map(price =>
        calculateDiscount(price, discountRate)
    );
}

// Get Available Products
function getAvailableProducts(
    products: Product[]
): Product[] {
    return products.filter(product => product.inStock);
}

// Apply Discount to Products
function applyDiscountToProducts(
    products: Product[],
    discountPercent: number = 10
): DiscountedProduct[] {
    const discountedPrices = applyBulkDiscount(
        products.map(product => product.price),
        discountPercent
    );

    return products.map((product, index) => ({
        ...product,
        price: discountedPrices[index],
        discountPercent: discountPercent
    }));
}

// Format Currency
function formatPrice(price: number): string {
    return price.toLocaleString("en-IN", {
        style: "currency",
        currency: "INR"
    });
}

// Update Dashboard
function updateDashboard(): void {

    const available = getAvailableProducts(products).length;

    const totalValue = products.reduce(
        (total, product) => total + product.price,
        0
    );

    document.getElementById("totalProducts")!.textContent =
        String(products.length);

    document.getElementById("availableProducts")!.textContent =
        String(available);

    document.getElementById("outOfStock")!.textContent =
        String(products.length - available);

    document.getElementById("totalValue")!.textContent =
        formatPrice(totalValue);
}

// Display Products
function displayProducts(): void {

    const search = searchInput.value.toLowerCase();
    const filter = stockFilter.value;

    let filteredProducts = products.filter(product =>
        product.name.toLowerCase().includes(search) ||
        String(product.id).includes(search) ||
        (product.tags || []).join(" ").toLowerCase().includes(search)
    );

    if (filter === "available") {
        filteredProducts = getAvailableProducts(filteredProducts);
    }

    if (filter === "unavailable") {
        filteredProducts = filteredProducts.filter(
            product => !product.inStock
        );
    }

    productTable.innerHTML = "";

    filteredProducts.forEach(product => {

        const row = document.createElement("tr");
        row.className = "border-b border-slate-700";

        const values = [
            String(product.id),
            product.name,
            formatPrice(product.price),
            product.tags?.join(", ") || "-",
            product.inStock ? "In Stock" : "Out of Stock"
        ];

        values.forEach((value, index) => {
            const cell = document.createElement("td");
            cell.className = "p-3";
            cell.textContent = value;

            if (index === 4) {
                cell.classList.add(
                    product.inStock
                        ? "text-green-400"
                        : "text-red-400"
                );
            }

            row.appendChild(cell);
        });

        const actions = document.createElement("td");
        actions.className = "p-3 whitespace-nowrap";

        const editButton = document.createElement("button");
        editButton.textContent = "Edit";
        editButton.className =
            "bg-blue-600 px-3 py-2 rounded mr-2";

        editButton.onclick = () => editProduct(product.id);

        const deleteButton = document.createElement("button");
        deleteButton.textContent = "Delete";
        deleteButton.className =
            "bg-red-600 px-3 py-2 rounded";

        deleteButton.onclick = () => deleteProduct(product.id);

        actions.append(editButton, deleteButton);
        row.appendChild(actions);
        productTable.appendChild(row);
    });

    document.getElementById("emptyMessage")!
        .classList.toggle("hidden", filteredProducts.length > 0);

    updateDashboard();
}

// Add or Update Product
productForm.addEventListener("submit", event => {

    event.preventDefault();

    const id = Number(productId.value);
    const name = productName.value.trim();
    const productPrice = Number(price.value);

    if (
        !Number.isInteger(id) ||
        id <= 0 ||
        name === "" ||
        !Number.isFinite(productPrice) ||
        productPrice < 0 ||
        price.value === ""
    ) {
        alert("Please enter valid product details.");
        return;
    }

    const duplicate = products.some(product =>
        product.id === id && product.id !== editingId
    );

    if (duplicate) {
        alert("Product ID already exists!");
        return;
    }

    const newProduct: Product = {
        id: id,
        name: name,
        price: productPrice,
        inStock: inStock.checked,
        tags: tags.value.split(",")
            .map(tag => tag.trim())
            .filter(tag => tag !== "")
    };

    if (editingId !== null) {

        products = products.map(product =>
            product.id === editingId
                ? newProduct
                : product
        );

    } else {
        products.push(newProduct);
    }

    saveProducts();
    resetForm();
    displayProducts();
});

// Edit Product
function editProduct(id: number): void {

    const product = products.find(
        product => product.id === id
    );

    if (!product) return;

    editingId = id;

    productId.value = String(product.id);
    productName.value = product.name;
    price.value = String(product.price);
    tags.value = product.tags?.join(", ") || "";
    inStock.checked = product.inStock;

    formTitle.textContent = "Edit Product";
    submitButton.textContent = "Update Product";

    cancelEdit.classList.remove("hidden");

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}

// Delete Product
function deleteProduct(id: number): void {

    if (!confirm("Are you sure you want to delete this product?")) {
        return;
    }

    products = products.filter(product => product.id !== id);

    if (editingId === id) {
        resetForm();
    }

    saveProducts();
    displayProducts();
}

// Reset Form
function resetForm(): void {

    editingId = null;

    productForm.reset();
    inStock.checked = true;

    formTitle.textContent = "Add New Product";
    submitButton.textContent = "+ Add Product";

    cancelEdit.classList.add("hidden");
}

// Cancel Editing
cancelEdit.addEventListener("click", resetForm);

// Search and Filter
searchInput.addEventListener("input", displayProducts);
stockFilter.addEventListener("change", displayProducts);

// Apply Discount
discountButton.addEventListener("click", () => {

    const discount = Number(discountInput.value);

    if (
        discountInput.value === "" ||
        !Number.isFinite(discount) ||
        discount < 0 ||
        discount > 100
    ) {
        alert("Enter a discount between 0 and 100.");
        return;
    }

    if (!confirm(`Apply ${discount}% discount to all products?`)) {
        return;
    }

    products = applyDiscountToProducts(products, discount);

    saveProducts();
    resetForm();
    displayProducts();

    alert("Discount applied successfully!");
});

// Initial Display
displayProducts();