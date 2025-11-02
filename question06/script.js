const filterEvens = (ele) =>{
    return ele.filter(num => num % 2 == 0);
}

const ele = [1,2,3,4,5];

console.log(filterEvens(ele));