const num = [1,2,3,4,5]
const sumAll = (...rest) =>{
    let ans = rest.reduce((acc,curr)=>{return acc+curr})
    console.log(rest);
    console.log(ans);
    return ans;
}

sumAll(1,2,3,4,5)


