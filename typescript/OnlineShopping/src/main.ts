
import { Admin } from "./models/Admin";
import { Customer } from "./models/Customer";
import { Product } from "./models/Product";
import { Order } from "./models/Customer";
import { Storage } from "./generics/Storage";
import { ShoppingUtils } from "./utils/ShoppingUtils";

// Creating Admin and Customer objects

const admin = new Admin(101, "Navya", "admin@gmail.com");

const customer = new Customer(201, "Bhavya", "customer@gmail.com");

console.log("===== USER DETAILS =====");

// Login
admin.login();
customer.login();

// Display roles
admin.displayRole();
customer.displayRole();

// Accessing public property
console.log("Admin ID:", admin.userId);

// Accessing private email using getter
console.log("Admin Email:", admin.getEmail());

// Creating Products

const product1 = new Product(1, "Laptop", 50000);

const product2 = new Product(2, "Mobile", 20000);

const product3 = new Product(3, "Headphones", 3000);

console.log("\n===== ADMIN OPERATIONS =====");

// Admin adding products

admin.addProduct(product1);
admin.addProduct(product2);
admin.addProduct(product3);

// Updating product
admin.updateProduct(2, "Samsung Mobile", 25000);

// Display products
customer.viewProducts(admin.getProducts());

// Deleting product
admin.deleteProduct(3);

// Display products after deletion
customer.viewProducts(admin.getProducts());

// Creating Generic Storage

const productStorage = new Storage<Product>();

const customerStorage = new Storage<Customer>();

const orderStorage = new Storage<Order>();

console.log("\n===== GENERIC STORAGE =====");

// Store products
productStorage.addItem(product1);
productStorage.addItem(product2);

// Store customers
customerStorage.addItem(customer);

// Store orders

console.log("\n===== CUSTOMER ORDERS =====");

// First format
const order1 = customer.placeOrder("Laptop");

// Second format
const order2 = customer.placeOrder("Mobile", 2);

// Third format
const order3 = customer.placeOrder(
    "Headphones",
    3,
    "SAVE10"
);

// Store orders
orderStorage.addItem(order1);
orderStorage.addItem(order2);
orderStorage.addItem(order3);

// Display stored data

console.log("\n===== STORAGE DETAILS =====");

console.log("Total Products:", productStorage.getAllItems().length);

console.log("Total Customers:", customerStorage.getAllItems().length);

console.log("Total Orders:", orderStorage.getAllItems().length);

// Shopping Utility Methods

console.log("\n===== SHOPPING UTILITIES =====");

console.log(
    "Total:",
    ShoppingUtils.calculateTotal(1000, 3)
);

console.log(
    "After Discount:",
    ShoppingUtils.calculateDiscount(3000, 10)
);

console.log(
    "Generated Order ID:",
    ShoppingUtils.generateOrderId()
);
