class Employee {
    constructor(n, s, q) {
        this.name = n;
        this.salary = s;
        this.q = q;
    }
    annualSalary() {
        return this.salary * 12;
    }
}

class Manager extends Employee {
    constructor(n, s, q, d) {
        super(n, s, q);
        this.d = d;
    }
    annualSalary() {
        return super.annualSalary() * 1.2;
    }
}

let m1 = new Manager("A", 50000, "MBA", "HR");
let m2 = new Manager("B", 60000, "MBA", "IT");

console.log(m1.annualSalary(), m2.annualSalary());