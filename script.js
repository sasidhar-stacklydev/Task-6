// ================================
// Employee Management Tasks
// ================================

// Employee Data
let employees = [
    {
        name: "Sasidhar",
        id: 101,
        salary: 30000
    },
    {
        name: "sai",
        id: 102,
        salary: 60000
    },
    {
        name: "Dhana",
        id: 103,
        salary: 45000
    }
];

// =====================================
// Task 1 - Find the Highest Salary
// =====================================

console.log("\n===== Task 1 : Highest Salary =====");

let highestEmployee = employees[0];

for (let i = 1; i < employees.length; i++) {

    if (employees[i].salary > highestEmployee.salary) {
        highestEmployee = employees[i];
    }

}

console.log("Highest Salary :", highestEmployee.salary);
console.log("Employee Name :", highestEmployee.name);

// ====================================
// Task 2 - Find Employee by ID
// ====================================

console.log("\n===== Task 2 : Find Employee =====");

let searchId = 103;
let found = false;

for (let i = 0; i < employees.length; i++) {

    if (employees[i].id == searchId) {

        console.log("Employee Found");
        console.log("Name :", employees[i].name);
        console.log("Salary :", employees[i].salary);

        found = true;
        break;
    }
}

if (found == false) {
    console.log("Employee Not Found");
}

// ==================================
// Task 3 - Salary After Bonus
// ==================================

console.log("\n===== Task 3 : Salary After Bonus =====");

let bonus = 5000;

for (let i = 0; i < employees.length; i++) {

    let newSalary = employees[i].salary + bonus;

    console.log(employees[i].name + " : " + newSalary);

}

// ==================================
// Task 4 - Experience Check
// ==================================

console.log("\n===== Task 4 : Experience Check =====");

let employeeExperience = [
    {
        name: "Sasidhar",
        experience: 2
    },
    {
        name: "John",
        experience: 7
    },
    {
        name: "Bhanu",
        experience: 5
    }
];

for (let i = 0; i < employeeExperience.length; i++) {

    if (employeeExperience[i].experience >= 5) {
        console.log(employeeExperience[i].name + " - Senior Employee");
    }
    else {
        console.log(employeeExperience[i].name + " - Junior Employee");
    }

}

// =====================================
// Task 5 - Display Employee Names
// =====================================

console.log("\n===== Task 5 : Employee Names =====");

for (let i = 0; i < employees.length; i++) {

    console.log(employees[i].name);

}

// =======================================
// Task 6 - Display Employee IDs
// =======================================

console.log("\n===== Task 6 : Employee IDs =====");

for (let i = 0; i < employees.length; i++) {

    console.log(employees[i].id);

}

// ============================
// Task 7 - Total Salary
// ============================

console.log("\n===== Task 7 : Total Salary =====");

let totalSalary = 0;

for (let i = 0; i < employees.length; i++) {

    totalSalary = totalSalary + employees[i].salary;

}

console.log("Total Salary :", totalSalary);

// ===========================================
// Task 8 - Salary Greater Than 40000
// ===========================================

console.log("\n===== Task 8 : Salary > 40000 =====");

for (let i = 0; i < employees.length; i++) {

    if (employees[i].salary > 40000) {
        console.log(employees[i].name);
    }

}

// ======================================
// Task 9 - Increase Salary
// ======================================

console.log("\n===== Task 9 : Increase Salary =====");

for (let i = 0; i < employees.length; i++) {

    let increasedSalary = employees[i].salary + 5000;

    console.log(employees[i].name + " : " + increasedSalary);

}

// =====================================
// Task 10 - Employee Report
// =====================================

console.log("\n===== Task 10 : Employee Report =====");

for (let i = 0; i < employees.length; i++) {

    console.log(`
Employee Name : ${employees[i].name}
Employee ID   : ${employees[i].id}
Salary        : ${employees[i].salary}
`);

}

// ======================
// Challenge Task
// ======================

console.log("\n===== Challenge Task =====");

// Total Employees
console.log("Total Employees :", employees.length);

// Highest Salary
let highest = employees[0];

for (let i = 1; i < employees.length; i++) {

    if (employees[i].salary > highest.salary) {
        highest = employees[i];
    }

}

console.log("Highest Salary :", highest.salary);
console.log("Employee :", highest.name);

// Lowest Salary
let lowest = employees[0];

for (let i = 1; i < employees.length; i++) {

    if (employees[i].salary < lowest.salary) {
        lowest = employees[i];
    }

}

console.log("Lowest Salary :", lowest.salary);
console.log("Employee :", lowest.name);

// Total Salary
let total = 0;

for (let i = 0; i < employees.length; i++) {

    total = total + employees[i].salary;

}

console.log("Total Salary :", total);

// Employees earning more than 40000
console.log("\nEmployees Earning More Than 40000");

for (let i = 0; i < employees.length; i++) {

    if (employees[i].salary > 40000) {
        console.log(employees[i].name);
    }

}

// Search Employee by ID
console.log("\nSearch Employee");

let employeeId = 102;
let check = false;

for (let i = 0; i < employees.length; i++) {

    if (employees[i].id == employeeId) {

        console.log("Employee Found");
        console.log("Name :", employees[i].name);
        console.log("Salary :", employees[i].salary);

        check = true;
        break;
    }

}

if (check == false) {
    console.log("Employee Not Found");
}

// Add Bonus
console.log("\nSalary After Bonus");

for (let i = 0; i < employees.length; i++) {

    let salaryAfterBonus = employees[i].salary + 5000;

    console.log(employees[i].name + " : " + salaryAfterBonus);

}

// Professional Employee Report
console.log("\nProfessional Employee Report");

for (let i = 0; i < employees.length; i++) {

    console.log(`
------------------------------
Employee Name : ${employees[i].name}
Employee ID   : ${employees[i].id}
Salary        : ${employees[i].salary}
------------------------------
`);
}