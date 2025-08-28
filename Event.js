//let btn = document.querySelector("#btn1");
// btn1.onclick = (evt) => {
//     console.log(evt);
//     console.log(evt.type);
//     console.log(evt.target);
//     console.log(evt.clientX , evt.clientY);

    // console.log("HANDLER1");
    // let a = 25;
    // a++;
    // console.log(a);
//};
// btn1.addEventListener("click",(evt) => {
//     console.log("button was clicked handler 1 ");
   // console.log(evt);
      //  console.log(evt.type);

//});


// btn1.addEventListener("click",() => {
//     console.log("button was clicked  handler 2");
// });

// const handler3 = () => {
//     console.log("button was clicked  handler 3");
// }
// btn1.addEventListener("click",handler3)


// btn1.addEventListener("click",() => {
//     console.log("button was clicked  handler 4");
// });

// btn1.removeEventListener("click",handler3)
 




// btn1.onclick = () => {
//     console.log("HANDLER2")
// };

//let div = document.querySelector("div");
// div.onmouseover = (evt) => {
//     console.log("inside in div");
//     console.log(evt);
//     console.log(evt.type);
//     console.log(evt.target);
//     console.log(evt.clientX , evt.clientY);

// };

//practice question

let modebtn = document.querySelector("#mode");
let body = document.querySelector("body");
let currmode = "light";

modebtn.addEventListener("click",() => {
    if(currmode === "light"){
        currmode = "dark";
       // document.querySelector("body").style.backgroundColor = "black";
       body.classList.add("dark");
       body.classList.remove("light");

    }else {
        currmode = "light";
       // document.querySelector("body").style.backgroundColor = "white";
       body.classList.add("light");
       body.classList.remove("dark");


    }

    //console.log("you are trying to change mode")
    console.log(currmode);
});