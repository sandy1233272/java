//console.log("hello");
//window.console.log("hello2");
//window.alert("hello3!");
//alert("apna college");
//console.dir(document.body);
//console.log(document.body);
//console.log(document.head);
//console.dir(document.head);
// console.dir(document.body.childNodes[1])
// document.body.childNodes[3].innerText = "abcd";
//console.dir(document.body);
//let heading = document.getElementById("heading");
//console.log(heading);
//console.dir(heading);

// let headings = document.getElementsByClassName("heading-class");
// console.dir(headings);
// console.log(headings);

// let button = document.getElementById("myid");
// console.dir(button);

// let parahs = document.getElementsByTagName("p");
// console.dir(parahs);

// let firstEl = document.querySelector(".heading-class");
// console.dir(firstEl);

// let allEL = document.querySelectorAll(".heading-class");
// console.dir(allEL);


// let firstEl = document.querySelector("#myid");
// console.dir(firstEl);

//console.dir(document.body.firstChild);
// let div = document.querySelector("div");
// console.dir(div);

// let heading = document.querySelector("h1");

// let h2 = document.querySelector(" h1 ");
// console.dir(h2.innerText);

// h2.innerText = h2.innerText + " from apna college Students ";

let divs = document.querySelectorAll(".box");
//console.log(divs[0]);


let idx = 1;
for(div of divs){
 //console.log(div.innerText);
 div.innerText =    `new unique value ${idx}`;
 idx++;
}
// divs[0].innerText = "new unique value 1";
// divs[1].innerText = "new unique value 2";
// divs[2].innerText = "new unique value 3"; 