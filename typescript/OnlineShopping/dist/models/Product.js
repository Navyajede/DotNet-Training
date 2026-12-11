"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Product = void 0;
class Product {
    constructor(productId, productName, price) {
        this.productId = productId;
        this.productName = productName;
        this.price = price;
    }
    // Getter methods
    getProductId() {
        return this.productId;
    }
    getProductName() {
        return this.productName;
    }
    getPrice() {
        return this.price;
    }
    // Setter methods
    setProductName(name) {
        this.productName = name;
    }
    setPrice(price) {
        if (price < 0) {
            console.log("Price cannot be negative");
        }
        else {
            this.price = price;
        }
    }
    displayProduct() {
        console.log("Product ID:", this.productId);
        console.log("Product Name:", this.productName);
        console.log("Price:", this.price);
    }
}
exports.Product = Product;
