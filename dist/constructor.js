"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class Student {
    id;
    name;
    age;
    email;
    cgpa;
    constructor(id, name, age, email, cgpa) {
        this.id = id;
        this.name = name;
        this.age = age;
        this.email = email;
        this.cgpa = cgpa;
    }
}
const sabbir = new Student(121, "sabbir", 26, "sabbir@gmail.com", 3.50);
const hossain = new Student(122, "hossain", 25, "hossain@gmail.com", 3.70);
console.log(sabbir.name, hossain.name);
//# sourceMappingURL=constructor.js.map