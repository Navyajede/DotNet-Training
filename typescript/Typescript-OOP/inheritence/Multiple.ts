
interface EmailNotification {
    sendEmail(message: string): void;
}

interface SMSNotification {
    sendSMS(message: string): void;
}

class BankNotification implements EmailNotification, SMSNotification {

    sendEmail(message: string): void {
        console.log("Email sent:", message);
    }

    sendSMS(message: string): void {
        console.log("SMS sent:", message);
    }
}

let notification = new BankNotification();

notification.sendEmail("Your transaction was successful");
notification.sendSMS("Rs. 5000 credited to your account");
