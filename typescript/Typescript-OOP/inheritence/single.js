"use strict";
class BankAccount {
    accountNumber;
    balance;
    constructor(accountNumber, balance) {
        this.accountNumber = accountNumber;
        this.balance = balance;
    }
    deposit(amount) {
        this.balance += amount;
        console.log("Deposited:", amount);
    }
    displayBalance() {
        console.log("Balance:", this.balance);
    }
}
class SavingsAccount extends BankAccount {
    interestRate;
    constructor(accountNumber, balance, interestRate) {
        super(accountNumber, balance);
        this.interestRate = interestRate;
    }
    CalculateInterest() {
        console.log("Interest:", this.balance * this.interestRate / 100);
    }
}
let savings = new SavingsAccount(101, 50000, 5);
savings.deposit(5000);
savings.CalculateInterest();
savings.displayBalance();
