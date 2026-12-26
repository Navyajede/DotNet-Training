"use strict";
class Demo {
    title = "demo class";
    display() {
        console.log("this is super class's super class");
    }
}
class Test extends Demo {
    test_method() {
        console.log("this is super class");
    }
}
class project extends Test {
    project_properties() {
        console.log("this is the sub class");
        this.display();
        this.test_method();
    }
}
let p = new project();
p.project_properties();
