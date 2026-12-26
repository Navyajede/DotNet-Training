"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Admin = void 0;
const User_1 = require("./User");
class Admin extends User_1.User {
    constructor(userId, name, email) {
        super(userId, name, email);
        this.products = [];
    }
    displayRole() {
        console.log(this.name + " is an Admin");
    }
    // Add product
    addProduct(product) {
        if (product === undefined) {
            console.log("Please provide product details");
            return;
        }
        this.products.push(product);
        console.log(product.getProductName() + " added successfully");
    }
    // Update product
    updateProduct(productId, newName, newPrice) {
        const product = this.products.find(p => p.getProductId() === productId);
        if (product) {
            if (newName !== undefined) {
                product.setProductName(newName);
            }
            if (newPrice !== undefined) {
                product.setPrice(newPrice);
            }
            console.log("Product updated successfully");
        }
        else {
            console.log("Product not found");
        }
    }
    // Delete product
    deleteProduct(productId) {
        const index = this.products.findIndex(p => p.getProductId() === productId);
        if (index !== -1) {
            const deleted = this.products.splice(index, 1);
            console.log(deleted[0].getProductName() + " deleted successfully");
        }
        else {
            console.log("Product not found");
        }
    }
    getProducts() {
        return this.products;
    }
}
exports.Admin = Admin;
