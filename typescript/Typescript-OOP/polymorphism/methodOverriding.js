"use strict";
class Payment {
    processPayment(amount) {
        console.log("Processing payment:", amount);
    }
}
class UPIPayment extends Payment {
    processPayment(amount) {
        console.log("UPI payment successful:", amount);
    }
}
class CardPayment extends Payment {
    processPayment(amount) {
        console.log("Card payment successful:", amount);
    }
}
class NetBankingPayment extends Payment {
    processPayment(amount) {
        console.log("Net banking payment successful:", amount);
    }
}
// Runtime polymorphism
let payment;
payment = new UPIPayment();
payment.processPayment(5000);
payment = new CardPayment();
payment.processPayment(10000);
payment = new NetBankingPayment();
payment.processPayment(15000);
