// Function 

// function Myfunction() {
// console.log(" Wecome to apna college");
// }

// Myfunction();
// Myfunction();
// Myfunction();
// Myfunction();
// Myfunction();

// function Myfunction(msg){
//     //Parameter->input
//     console.log(msg)
// }

// Myfunction("i love js");  //argument


// function sum(x,y) {
//     console.log(x+y);
// }

//sum();


// function Sum(x,y) {
//     console.log("before return");
//  s = x+y;
//  return s;
// }

// let val = Sum(3,4);
// console.log(val);


// Arrow function 
// function sum(a,b){
//     return a+b;
// }

// // modern js
// const Arrowsum = (a,b) => {
//     console.log(a+b);
// };

//multi function
// function mul(a,b){
//     return a*b;
// }
// const Arrowmul = (a,b) => {
//     //console.log(a*b);
//     return a*b;
// }

// const printhello = () => {
//     console.log("hello how are you");
// }


// practice question
// function countVowels(str) {
//     let count = 0;
//     for(const  char of str ){
//         if(char === "a" || char === "e" || char ==="i" || char === "o" || char === "u"){
//             count++;
//         }
//     }
//    // console.log(count);
//    return count;
// }


//practice question
// const countVow = (str)  => {
//     let count = 0;
//     for(const  char of str ){
//         if(char === "a" || char === "e" || char ==="i" || char === "o" || char === "u"){
//             count++;
//         }
//     }
   
//    return count;
// }


// for each loop

//let arr = [1,2,3,4,5];
//let arr = ["pune","delhi", "mumbai" ,"goa"];

// arr.forEach(function printVal(val) {
// console.log(val);
// });

// arr.forEach( (val ,idx,arr) => {
// console.log(val.toUpperCase() ,idx ,arr);
// });

// let nums = [67 ,52,39];

// let calcSquare = (num) => {
//     console.log(num*num);
//      }
//  nums.forEach(calcSquare);

//  MAP METHOD

//  let nums = [67 ,52,39];
// let newArr =  nums.map((val) => {
// // console.log(val*);
// return val*2;
//  });
//  console.log(newArr);

// FILTER METHOD

// let arr = [1,2,3,4,5,6,7];

// let evenArr = arr.filter((val) =>{
//   //  return val % 2 !== 0;
//   return val > 3  ;
// })
// console.log(evenArr);



// REDUCE METHOD

// let arr = [1,2,9,4];

// const output = arr.reduce((res, curr) => {
//    // return res + curr;
//    return res < curr ? res : curr;
// });

// console.log(output);


// Practice question

// let marks = [97 ,64 ,32, 49 ,99 , 96,86];
//  let toppers = marks.filter((val) => {
//    return val> 90;
//  });
//  console.log(toppers);


 // practice question

 let n = prompt(" Enter the number");

 let arr = [];

 for(let i=1; i<=n; i++){
   arr[i-1] = i;
 }

 console.log(arr);

 let sum = arr.reduce((res,curr) => {
 return res + curr;
 });
 console.log( "sum = " ,sum);

 let Factorial = arr.reduce((res,curr) => {
   return res * curr;
   });
   console.log("fac = " ,Factorial);