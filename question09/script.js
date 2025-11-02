// 9. Object and Array Destructuring
// Given the following data:
// const data =[
//   {
//     name: "Bob",
//     age: 24
//   },
//   {
//     name: "Alice",
//     age: 21
//   }
// ]

// Write a function that extracts the age as  “24”  and name as “Alice” and returns a sentence: "Alice’s age is 24."

const data =[
  {
    name: "Bob",
    age: 24
  },
  {
    name: "Alice",
    age: 21
  }

]

const [obj1 , obj2] = data;

function call(obj1,obj2){
    return `
    my name is ${obj2.name} and age is ${obj1.age}`
}

console.log(call(obj1,obj2));

