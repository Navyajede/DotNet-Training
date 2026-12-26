"use strict";
class BankNotification {
    sendEmail(message) {
        console.log("Email sent:", message);
    }
    sendSMS(message) {
        console.log("SMS sent:", message);
    }
}
let notification = new BankNotification();
notification.sendEmail("Your transaction was successful");
notification.sendSMS("Rs. 5000 credited to your account");
