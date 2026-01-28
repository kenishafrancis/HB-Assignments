const readline = require("readline");

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});


function displayEvenNumbers() {
    console.log("\nEven numbers from 1 to 100:");
    for (let i = 1; i <= 100; i++) {
        if (i % 2 === 0) {
            console.log(i);
        }
    }
}


function calculator(callback) {
    rl.question("\nEnter first number: ", (num1) => {
        rl.question("Enter second number: ", (num2) => {
            rl.question("Enter operator (+, -, *, /): ", (operator) => {

                num1 = parseFloat(num1);
                num2 = parseFloat(num2);
                let result;

                switch (operator) {
                    case '+':
                        result = num1 + num2;
                        break;
                    case '-':
                        result = num1 - num2;
                        break;
                    case '*':
                        result = num1 * num2;
                        break;
                    case '/':
                        result = num2 !== 0 ? num1 / num2 : "Cannot divide by zero";
                        break;
                    default:
                        result = "Invalid operator";
                }

                console.log("Result:", result);
                callback();
            });
        });
    });
}

function findTax(callback) {
    rl.question("\nEnter salary: ", (salary) => {
        salary = parseFloat(salary);
        let taxRate;

        switch (true) {
            case (salary > 0 && salary <= 500000):
                taxRate = 0;
                break;
            case (salary > 500000 && salary <= 1000000):
                taxRate = 0.10;
                break;
            case (salary > 1000000 && salary <= 1500000):
                taxRate = 0.20;
                break;
            case (salary > 1500000):
                taxRate = 0.30;
                break;
            default:
                console.log("Invalid salary");
                callback();
                return;
        }

        console.log("Tax Amount:", salary * taxRate);
        callback();
    });
}


function sumOfProducts(callback) {
    rl.question("\nEnter first number (n1): ", (n1) => {
        rl.question("Enter second number (n2): ", (n2) => {

            n1 = parseInt(n1);
            n2 = parseInt(n2);
            let sum = 0;

            while (n1 > 0 || n2 > 0) {
                let d1 = n1 % 10;
                let d2 = n2 % 10;

                sum += d1 * d2;

                n1 = Math.floor(n1 / 10);
                n2 = Math.floor(n2 / 10);
            }

            console.log("Sum of products:", sum);
            callback();
        });
    });
}


displayEvenNumbers();

calculator(() => {
    findTax(() => {
        sumOfProducts(() => {
            console.log("\nSuccessfull");
            rl.close();
        });
    });
});
