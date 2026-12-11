"use strict";
class Employee {
    name;
    constructor(name) {
        this.name = name;
    }
    displayEmployee() {
        console.log("Employee:", this.name);
    }
}
class Developer extends Employee {
    writeCode() {
        console.log("Developer is writing code");
    }
}
class Manager extends Employee {
    manageTeam() {
        console.log("Manager is managing the team");
    }
}
class TechnicalManager extends Manager {
    generateReport() {
        console.log("Generating project report");
    }
    auditRecords() {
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
