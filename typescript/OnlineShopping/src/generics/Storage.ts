
export class Storage<T> {

    private items: T[] = [];

    public addItem(item: T): void {

        this.items.push(item);

        console.log("Item added to storage");
    }

    public getItem(index: number): T {

        return this.items[index];
    }

    public getAllItems(): T[] {

        return this.items;
    }
}
