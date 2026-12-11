
class Payment {
    processPayment(amount: number): void {
        console.log("Processing payment:", amount);
    }
}

class UPIPayment extends Payment {
    override processPayment(amount: number): void {
        console.log("UPI payment successful:", amount);
    }
}

class CardPayment extends Payment {
    override processPayment(amount: number): void {
        console.log("Card payment successful:", amount);
    }
}

class NetBankingPayment extends Payment {
    override processPayment(amount: number): void {
        console.log("Net banking payment successful:", amount);
    }
}

// Runtime polymorphism

let payment: Payment;

payment = new UPIPayment();
payment.processPayment(5000);

payment = new CardPayment();
payment.processPayment(10000);

payment = new NetBankingPayment();
payment.processPayment(15000);
