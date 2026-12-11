class BankAccount {
    constructor(public balance: number) {}

    deposit(amount: number): void {
        this.balance += amount;
        console.log("Balance:", this.balance);
    }
}

class SavingsAccount extends BankAccount {
    calculateInterest(): void {
        console.log("Savings interest calculated");
    }
}

class CurrentAccount extends BankAccount {
    withdraw(amount: number): void {
        this.balance -= amount;
        console.log("Withdrawn:", amount);
    }
}

class SalaryAccount extends BankAccount {
    checkSalary(): void {
        console.log("Salary account checked");
    }
}

let savings = new SavingsAccount(50000);
let current = new CurrentAccount(100000);
let salary = new SalaryAccount(40000);

savings.deposit(5000);
savings.calculateInterest();

current.withdraw(10000);
salary.checkSalary();