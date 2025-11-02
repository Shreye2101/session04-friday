// 7. Array Mapping
// Write a function doubleValues that takes an array of numbers and returns a new array where each number is doubled. Use the map method.
// Example:
// doubleValues([1, 2, 3]); // Output: [2, 4, 6]
const doubleValues = (arr) =>{
    return arr.map((ele)=>ele*2)
}

console.log(doubleValues([1,2,3,4,5]))