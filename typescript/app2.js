"use strict";
class ProjectLead {
    id = 101;
    name = "Navya";
    salary = 80000;
    display() {
        console.log(`ID: ${this.id}, Name: ${this.name}, Salary: ${this.salary}`);
    }
    CalculateSalary() {
        return this.salary;
    }
    assignTasks() {
        console.log("Assigning tasks to team members");
    }
    monitorProject() {
        console.log("Monitoring project progress");
    }
    generateReports() {
        console.log("Generating project reports");
    }
    writeCode() {
        console.log("Writing code");
    }
    debugCode() {
        console.log("Debugging code");
    }
    reviewCode() {
        console.log("Reviewing code");
    }
    designSystem() {
        console.log("Designing system");
    }
    manualTesting() {
        console.log("Performing manual testing");
    }
    findBugs() {
        console.log("Finding bugs");
    }
    writeTestScripts() {
        console.log("Writing test scripts");
    }
    executeScripts() {
        console.log("Executing scripts");
    }
}
let p = new ProjectLead();
p.display();
console.log("Salary: " + p.CalculateSalary());
