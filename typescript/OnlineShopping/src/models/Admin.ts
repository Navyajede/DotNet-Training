
import { User } from "./User";
import { Product } from "./Product";
import { ProductOperations } from "../Interaces/ProductOperations";
export class Admin extends User implements ProductOperations {

    private products: Product[] = [];

    constructor(userId: number, name: string, email: string) {
        super(userId, name, email);
    }

    public displayRole(): void {
        console.log(this.name + " is an Admin");
    }

    // Add product
    public addProduct(product?: Product): void {

        if (product === undefined) {
            console.log("Please provide product details");
            return;
        }

        this.products.push(product);

        console.log(product.getProductName() + " added successfully");
    }

    // Update product
    public updateProduct(
        productId?: number,
        newName?: string,
        newPrice?: number
    ): void {

        const product = this.products.find(
            p => p.getProductId() === productId
        );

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
    public deleteProduct(productId?: number): void {

        const index = this.products.findIndex(
            p => p.getProductId() === productId
        );

        if (index !== -1) {

            const deleted = this.products.splice(index, 1);

            console.log(deleted[0].getProductName() + " deleted successfully");
        }
        else {
            console.log("Product not found");
        }
    }

    public getProducts(): Product[] {
        return this.products;
    }
}
