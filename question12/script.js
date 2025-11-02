// Write a function deepClone that creates a deep copy of a given object. Ensure that nested objects and arrays are properly cloned without retaining references to the original object.
// Example:
// const obj = { a: 1, b: { c: 2 } };
// const clonedObj = deepClone(obj);
// clonedObj.b.c = 42;
// console.log(obj.b.c); // Output: 2

function deepcopy(obj){
    if(typeof obj !== 'object' || obj === null){
        return obj;
    }

    var copy = Array.isArray(obj) ? [] : {} ;
    var keys = Object.keys(obj)

    for(let i=0; i<keys.length; i++){
        copy[keys[i]] = deepcopy(obj[keys[i]]);
    }
    return copy;
}

var obj1 = {
    a:{
        name: "shreyash",
        age : 23
    },
    b:2
}

var obj2 = deepcopy(obj1);

obj2.a.name = "yash"

console.log(obj1)
console.log(obj2)




