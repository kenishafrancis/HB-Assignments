// Q1
console.log("q1");
const states = ["Andhra Pradesh", "Bihar", "Goa", "Gujarat", "Haryana", "Odisha", "Uttar Pradesh", "Sikkim"];
const nonVowelStates = states.filter(state => {
    const firstChar = state[0].toLowerCase();
    return !['a', 'e', 'i', 'o', 'u'].includes(firstChar);
});
console.log(nonVowelStates);

// Q2
console.log("\nq2");
let str = 'I love my India';
let reversedWords = str.split(' ').reverse().join(' ');
console.log(reversedWords);

// Q3
console.log("\nq3");
let stringArray = 'INDIA'.split('');
stringArray.splice(4, 1, 'O', 'N', 'E', 'S', 'I', 'A');
console.log(stringArray.join(''));

// Q4
console.log("\nq4");
let longStr = "JavaScript is a versatile programming language.";
let vowelsCount = 0;
let consonantsCount = 0;
const vowelsList = "aeiouAEIOU";

for (let char of longStr) {
    if (/[a-zA-Z]/.test(char)) { 
        if (vowelsList.includes(char)) vowelsCount++;
        else consonantsCount++;
    }
}
console.log(`Vowels: ${vowelsCount}, Consonants: ${consonantsCount}`);

// Q5
console.log("\nq5");
function correctfn(string, wrong, correct) {
    return string.replace(wrong, correct);
}
console.log(correctfn("I love apple juice", "apple", "mango"));

// Q6
console.log("\nq6");
const inputArr = [1, 2, 3, 9, 10, 7, 5, 4, 3];
const greaterThanFive = inputArr.filter(num => num > 5);
console.log(greaterThanFive);

// Q7
console.log("\nq7");
const students = [
    { name: "Ram", scores: [80, 70, 60] },
    { name: "Mohan", scores: [80, 70, 90] },
    { name: "Sai", scores: [60, 70, 80] },
    { name: "Hemang", scores: [90, 90, 80, 80] },
];

const studentAverages = students.map(student => {
    const sum = student.scores.reduce((acc, curr) => acc + curr, 0);
    return { name: student.name, average: sum / student.scores.length };
});
console.log(studentAverages);

// Q8
console.log("\nq8");
function singleDigitSum(num) {
    while (num >= 10) {
        num = num.toString().split('').reduce((acc, digit) => acc + parseInt(digit), 0);
    }
    return num;
}
console.log("Sum of 456:", singleDigitSum(456));

// Q9
console.log("\nq9");
function countWords(para) {
    return para.trim().split(/\s+/).length;
}
console.log("Word count:", countWords("This is a sample paragraph."));

// Q10
console.log("\nq10");
function reverseString(s) {
    return s.split('').reverse().join('');
}
console.log(reverseString("Hello"));

// Q11
console.log("\nq11");
const inputData = [
    {
        student1: { subject1: 44, subject2: 56, subject3: 87, subject4: 97, subject5: 37 },
        student2: { subject1: 44, subject2: 56, subject3: 87, subject4: 97, subject5: 37 },
        student3: { subject1: 44, subject2: 56, subject3: 87, subject4: 97, subject5: 37 }
    }
];

const outputData = inputData.map(obj => {
    let result = {};
    Object.keys(obj).forEach(student => {
        let scores = Object.values(obj[student]);
        let avg = scores.reduce((a, b) => a + b, 0) / scores.length;
        result[student] = { average: avg };
    });
    return result;
});
console.log(outputData);