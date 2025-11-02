// 8. Find the Maximum
// Write a function findMax that takes an array of numbers and returns the largest number in the array. Use the spread operator.
// Example:
// findMax([3, 5, 7, 2, 8]); // Output: 8

const arr = [3,5,2,6,2,6,22]

const findMax = (...arr) => {
    return Math.max(...arr)
}

console.log("the max ele in the array is : ",findMax(...arr));
