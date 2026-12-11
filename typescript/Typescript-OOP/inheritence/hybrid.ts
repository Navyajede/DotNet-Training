
class Employee {
    constructor(public name: string) {}

    displayEmployee(): void {
        console.log("Employee:", this.name);
    }
}

class Developer extends Employee {
    writeCode(): void {
        console.log("Developer is writing code");
    }
}

class Manager extends Employee {
    manageTeam(): void {
        console.log("Manager is managing the team");
    }
}

interface ReportGenerator {
    generateReport(): void;
}

interface Auditor {
    auditRecords(): void;
}

class TechnicalManager extends Manager
    implements ReportGenerator, Auditor {

    generateReport(): void {
        console.log("Generating project report");
    }

    auditRecords(): void {
        console.log("Auditing project records");
    }
}

let developer = new Developer("Arun");
let manager = new TechnicalManager("Priya");

developer.displayEmployee();
developer.writeCode();

manager.displayEmployee();
manager.manageTeam();
manager.generateReport();
manager.auditRecords();
