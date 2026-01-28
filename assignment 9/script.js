function scopeExample() {
  var a = 10;      
  let b = 20;      
  const c = 30;    

  if (true) {
    var a = 100;   
    let b = 200;   
    const c = 300; 

    console.log("Inside block:", a, b, c);
  }

  console.log("Outside block:", a, b, c);
}

scopeExample();


const fruits = ["Apple", "Banana", "Mango", "Orange", "Grapes"];

function getSecondFruit(arr) {
  return arr[1];
}

console.log("\nSecond fruit:", getSecondFruit(fruits));



function modifyArray(arr) {
  arr.push("New Item"); 
  arr.pop();            
  return arr;
}

console.log("\nModified array:", modifyArray([1, 2, 3]));



const numbers = [1, 2, 3, 4, 5];

function squareNumbers(arr) {
  return arr.map(num => num * num);
}

console.log("\nSquared numbers:", squareNumbers(numbers));



function getOddNumbers(arr) {
  return arr.filter(num => num % 2 !== 0);
}

console.log("\nOdd numbers:", getOddNumbers(numbers));



const person = {
  name: "Kenisha",
  age: 22,
  occupation: "Scientist"
};

function greetPerson(p) {
  console.log(
    `\nHello, my name is ${p.name}. I am ${p.age} years old and I work as a ${p.occupation}.`
  );
}

greetPerson(person);



function rectangleArea(rect) {
  return rect.width * rect.height;
}

console.log("\nRectangle area:", rectangleArea({ width: 10, height: 5 }));



function getObjectKeys(obj) {
  return Object.keys(obj);
}

console.log("\nObject keys:", getObjectKeys(person));



function mergeObjects(obj1, obj2) {
  return Object.assign({}, obj1, obj2);
}

console.log(
  "\nMerged object:",
  mergeObjects({ a: 1, b: 2 }, { c: 3, d: 4 })
);



function sumArray(arr) {
  return arr.reduce((sum, num) => sum + num, 0);
}

console.log("\nSum of numbers:", sumArray(numbers));