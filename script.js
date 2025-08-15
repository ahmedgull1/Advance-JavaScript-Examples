
// Arrow functions

// const add = (a, b) => a + b;
// console.log(add(15, 10))

// let square1 = num=> num*num;
// console.log(square1(4))

// let square = (num)=> num*num;
// console.log(square(8))

// let user = (email, password)=>({email ,password})
// console.log(user("ahmedgull3575@gmail.om", "ahmed/123"))


// Multi-line Function
// var a = (x, y) => {
//     var result = x * y;
//     return result;
// }
// console.log(a(5, 4))




// Variables

// var =   redeclear and updated  this is function scoped ///////////////////////
// var a = 10;
// var b = 20;
// var result = a + b
// console.log(result)


// let = cannot be redeclear but can be updated  this is block scoped ///////////////////////////////////
// let age = 25
// console.log('Age', age)

// age = 40;
// console.log('Age', age);


// const = cannot be redeclear and also cannot updated this is block scoped   ///////////////////
// const country = 'country';
// console.log(country)





// Arrays 

// // push method

// let Days =["sunday", 'monday', 'tusday', ];
// Days.push("wednessday","thirsday", "friday","saturday")
// console.log(Days)




// map method 

// let num = [1,2,3,4]

// let result = num.map(a=> a*2)
// console.log(result)


// filter method
// let ages = [12, 18, 25, 0, 1, 30];
// let result = ages.filter(age => age >= 18);
// console.log(result);

// let students = [
//   { id: 1, name: "Abdullah",    semester: 2, age: 20 },
//   { id: 2, name: "Ahmed",  semester: 4, age: 22 },
//   { id: 3, name: "saad",   semester: 2, age: 19 },
//   { id: 4, name: "muneeb",  semester: 6, age: 30 }
// ];

// let semestertwoStudents = students.filter(student => student.semester === 2);

// console.log("2nd Semester Students:", semestertwoStudents);

// let age20Plus = students.filter(student => student.age >= 20);

// console.log("Age 21+ Students:", age20Plus);


// reduce method 
// let sum = [1, 2, 3, 4]
// let total = sum.reduce((acc, val) => acc + val);
// console.log(total); 

// let product = [2, 3, 4]
// let result = sum.reduce((acc, val) => acc * val);
// console.log(result); 


// Objects
// const person = {  name: "Ahmed",  age: 25,  city: "Lahore" };
// console.log(person);

// let car = new Object();
// car.brand = "Toyota";
// car.model = 2022;
// car.color = "black";
// console.log("Brand",car.brand, "model",car.model,"color",car.color);   




// Destructuring, spread/rest

// array Destructturing
//  let  number = [10,20,3,100]
//  let [a,b,d]= number;
//  console.log(a,b,d)


//  object destructuring 
// let student = { name: "Ahmed khan", dept: "BSCS", Age: 24, semester: 8 }
// let { name, dept, Age, semester } = student;

// console.log(name,dept, Age, semester)


// Array Spread
// let arr = [1,2,3,4,5]
// let array = [...arr ]
// console.log(arr)

// let arr1 = [1,2,3,4,5]
// let arr2 = [...arr1,6,7,8,9,10 ]
// console.log(arr2)


// Object Spread ...................................this object special for you dear sir 
// let object1 = { name: "Muneeb", age: 50 };
// let object2 = { ...object1, city: "Lahore" };
// console.log(object2)



// Callback Functions
// function greet(name, callback) {
//   console.log("Hello " + name);
//   callback();
// }

// function sayBye() {
//   console.log("Goodbye!");
// }

// greet("Ahmed", sayBye);
