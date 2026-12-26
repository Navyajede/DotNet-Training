"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Customer = void 0;
const User_1 = require("./User");
const ShoppingUtils_1 = require("../utils/ShoppingUtils");
class Customer extends User_1.User {
    constructor(userId, name, email) {
        super(userId, name, email);
    }
    displayRole() {
        console.log(this.name + " is a Customer");
    }
    // View products
    viewProducts(products) {
        console.log("\nAvailable Products:");
        products.forEach(product => {
            product.displayProduct();
            console.log("----------------");
        });
    }
    // Actual implementation
    placeOrder(productName, quantity = 1, couponCode) {
        let price = 1000;
        let total = ShoppingUtils_1.ShoppingUtils.calculateTotal(price, quantity);
        if (couponCode !== undefined) {
            total = ShoppingUtils_1.ShoppingUtils.calculateDiscount(total, 10);
            console.log("Coupon Applied:", couponCode);
        }
        const order = {
            orderId: ShoppingUtils_1.ShoppingUtils.generateOrderId(),
            productName: productName,
            quantity: quantity,
            totalAmount: total
        };
        console.log("\nOrder Placed Successfully!");
        console.log("Order ID:", order.orderId);
        console.log("Product:", order.productName);
        console.log("Quantity:", order.quantity);
        console.log("Total Amount:", order.totalAmount);
        return order;
    }
}
exports.Customer = Customer;
