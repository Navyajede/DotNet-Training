class Person {
    constructor(public name: string) {}

    displayDetails(): void {
        console.log("Name:", this.name);
    }
}

class BankEmployee extends Person {
    constructor(name: string, public employeeId: number) {
        super(name);
    }

    displayEmployee(): void {
        console.log("Employee ID:", this.employeeId);
    }
}

class BankManager extends BankEmployee {
    approveLoan(): void {
        console.log("Loan approved by manager");
    }
}

let manager = new BankManager("Rahul", 501);

manager.displayDetails();
manager.displayEmployee();
manager.approveLoan();