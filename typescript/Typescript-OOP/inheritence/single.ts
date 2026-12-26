class BankAccount{
    accountNumber:number;
    balance:number;

    constructor(accountNumber:number,balance:number){
        this.accountNumber=accountNumber;
        this.balance=balance;
    }

    deposit(amount:number): void{
        this.balance+=amount;
        console.log("Deposited:",amount);
    }

    displayBalance():void{
        console.log("Balance:",this.balance);
    }

}
class SavingsAccount extends BankAccount{
    interestRate: number;

    constructor(accountNumber:number,balance : number,interestRate:number){
        super(accountNumber,balance);
        this.interestRate=interestRate;

    }
    CalculateInterest():void{
        console.log("Interest:",this.balance*this.interestRate/100);
    }
}
let savings = new SavingsAccount(101,50000,5);
savings.deposit(5000);
savings.CalculateInterest();
savings.displayBalance();