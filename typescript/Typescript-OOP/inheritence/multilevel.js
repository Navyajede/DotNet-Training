"use strict";
class Person {
    name;
    constructor(name) {
        this.name = name;
    }
    displayDetails() {
        console.log("Name:", this.name);
    }
}
class BankEmployee extends Person {
    employeeId;
    constructor(name, employeeId) {
        super(name);
        this.employeeId = employeeId;
    }
    displayEmployee() {
        console.log("Employee ID:", this.employeeId);
    }
}
class BankManager extends BankEmployee {
    approveLoan() {
        console.log("Loan approved by manager");
    }
}
let manager = new BankManager("Rahul", 501);
manager.displayDetails();
manager.displayEmployee();
manager.approveLoan();
