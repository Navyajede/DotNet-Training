class Demo{
    title:string="demo class"
    display():void{
        console.log("this is super class's super class");
    }
}
class Test extends Demo{
    test_method():void{
        console.log("this is super class")
    }
}
class project extends Test{
    CalculateSalary() {
        throw new Error("Method not implemented.");
    }
    project_properties():void{
        console.log("this is the sub class")
        this.display()
        this.test_method()
    }
}
let p = new project();

p.project_properties();
