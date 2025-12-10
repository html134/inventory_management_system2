// Part 1: Base Class - ProductProperties
// ==============================================

class ProductProperties {
    constructor(name, price, quantity) {
        this.name = name;
        this.price = price;
        this.quantity = quantity;
    }

    // Total value (price * quantity)
    getTotalValue() {
        return this.price * this.quantity;
    }

    // String representation
    toString() {
        return `Product: ${this.name}, Price: $${this.price.toFixed(2)}, Quantity: ${this.quantity}`;
    }

    // ==========================================
    // Part 3: Static Method
    // ==========================================
    static applyDiscount(products, discount) {
        products.forEach(product => {
            product.price -= product.price * discount;
        });
    }
}

// ==============================================
// Part 2: Subclass - PerishableProductProperties
// ==============================================

class PerishableProductProperties extends ProductProperties {
    constructor(name, price, quantity, expirationDate) {
        super(name, price, quantity);
        this.expirationDate = expirationDate;
    }

    // Override to include expiration date
    toString() {
        return `Product: ${this.name}, Price: $${this.price.toFixed(2)}, Quantity: ${this.quantity}, Expiration Date: ${this.expirationDate}`;
    }
}

// Two sample perishable product instances
const milk = new PerishableProductProperties("Milk", 1.50, 10, "2024-12-31");
const yogurt = new PerishableProductProperties("Yogurt", 2.25, 20, "2025-01-10");


// ==============================================
// Part 4: Store Class
// ==============================================

class Store {
    constructor() {
        this.inventory = [];
    }

    // Add product
    addProduct(product) {
        this.inventory.push(product);
    }

    // Total inventory value
    getInventoryValue() {
        return this.inventory.reduce((total, product) => {
            return total + product.getTotalValue();
        }, 0);
    }

    // Find product by name
    findProductByName(name) {
        return this.inventory.find(p => p.name.toLowerCase() === name.toLowerCase()) || null;
    }
}


// ==============================================
// Part 5: Testing the System
// ==============================================

// Create store
const myStore = new Store();

// Create products
const apple = new ProductProperties("Apple", 0.50, 100);
const cereal = new ProductProperties("Cereal", 4.99, 30);
const juice = new ProductProperties("Juice", 3.49, 25);

// Add all products to store
myStore.addProduct(apple);
myStore.addProduct(cereal);
myStore.addProduct(juice);
myStore.addProduct(milk);
myStore.addProduct(yogurt);

// Display inventory value BEFORE discount
console.log("Total Inventory Value (Before Discount): $" +
    myStore.getInventoryValue().toFixed(2));

// Apply 15% discount
ProductProperties.applyDiscount(myStore.inventory, 0.15);

// Display inventory value AFTER discount
console.log("Total Inventory Value (After 15% Discount): $" +
    myStore.getInventoryValue().toFixed(2));

// Search for a specific product
const searchProduct = myStore.findProductByName("Cereal");

console.log(searchProduct
    ? "Product Found: " + searchProduct.toString()
    : "Product not found.");