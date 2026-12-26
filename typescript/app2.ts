interface employee {
    id: number;
    name: string;
    salary: number;
    display(): void;
    CalculateSalary(): number;
}
interface Developer extends employee {
    writeCode(): void;
    debugCode(): void;
}
interface Tester extends employee {
    manualTesting(): void;
    findBugs(): void;
}
interface SeniorDeveloper extends Developer {
    reviewCode(): void;
    designSystem(): void;
}
interface AutomationTester extends Tester {
    writeTestScripts(): void;
    executeScripts(): void;
}
class ProjectLead implements SeniorDeveloper, AutomationTester {
    id:number = 101;
    name: string = "Navya";
    salary: number = 80000

    display(): void {
        console.log(`ID: ${this.id}, Name: ${this.name}, Salary: ${this.salary}`);
    }
    CalculateSalary(): number {
        return this.salary;
    }

    assignTasks(): void {
        console.log("Assigning tasks to team members");
    }
    monitorProject(): void {
        console.log("Monitoring project progress");
    }
    generateReports(): void {
        console.log("Generating project reports");

    }
    writeCode(): void {
    console.log("Writing code");
}

debugCode(): void {
    console.log("Debugging code");
}

reviewCode(): void {
    console.log("Reviewing code");
}

designSystem(): void {
    console.log("Designing system");
}

manualTesting(): void {
    console.log("Performing manual testing");
}

findBugs(): void {
    console.log("Finding bugs");
}

writeTestScripts(): void {
    console.log("Writing test scripts");
}

executeScripts(): void {
    console.log("Executing scripts");
}
}
let p= new ProjectLead();
p.display();
console.log("Salary: " + p.CalculateSalary());
