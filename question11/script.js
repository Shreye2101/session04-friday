// 11. Default Parameter
//  const fun = (name = "abc") => {
//         if (name) {
//           console.log("if", name);
//         } else {
//           console.log("else", name);
//         }
//       };
	  
// fun(""); 
// Output ?

const fun = (name = "abc") => {
        if (name) {
          console.log("if", name);
        } else {
          console.log("else", name);
        }
      };

console.log(fun(""));


