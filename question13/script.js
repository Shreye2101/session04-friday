// Write a function flattenArray that takes a nested array and returns a flattened array. Use recursion and/or ES6 methods to solve this problem.
// Example:
// flattenArray([1, [2, [3, [4, 5]]]]); // Output: [1, 2, 3, 4, 5]


const arr = [1, [2, [3, [4, 5]]]];
const result = []

const stack = [...arr]

while(stack.length){
    let ele = stack.pop();
    if(Array.isArray(ele)){
        stack.push(...ele)
    }else{
        result.push(ele);
    }
}

console.log("wuifhiu : " ,result.reverse())

