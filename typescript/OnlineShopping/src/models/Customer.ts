
import { User } from "./User";
import { Product } from "./Product";
import { ShoppingUtils } from "../utils/ShoppingUtils";

export interface Order {
    orderId: string;
    productName: string;
    quantity: number;
    totalAmount: number;
}

export class Customer extends User {

    constructor(userId: number, name: string, email: string) {
        super(userId, name, email);
    }

    public displayRole(): void {
        console.log(this.name + " is a Customer");
    }

    // View products
    public viewProducts(products: Product[]): void {

        console.log("\nAvailable Products:");

        products.forEach(product => {
            product.displayProduct();
            console.log("----------------");
        });
    }

    // Method overloading

    public placeOrder(productName: string): Order;

    public placeOrder(productName: string, quantity: number): Order;

    public placeOrder(
        productName: string,
        quantity: number,
        couponCode: string
    ): Order;

    // Actual implementation

    public placeOrder(
        productName: string,
        quantity: number = 1,
        couponCode?: string
    ): Order {

        let price = 1000;

        let total = ShoppingUtils.calculateTotal(price, quantity);

        if (couponCode !== undefined) {

            total = ShoppingUtils.calculateDiscount(total, 10);

            console.log("Coupon Applied:", couponCode);
        }

        const order: Order = {
            orderId: ShoppingUtils.generateOrderId(),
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
