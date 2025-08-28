const URL = "https://cat-fact.herokuapp.com/#/";
const Factpara =document.querySelector("#fact");
const btn = document.querySelector("#btn");

let promise = fetch(URL)
console.log(promise);


//  Async method

const getFacts = async () => {
console.log("getting data.......");
let response = await fetch(URL);
console.log(response);   // jason format
  
let data = await response.json();
console.log(data);   //useable data
};


//Promise chain method
function getFacts()  {
fetch(URL)
.then((response) => {
return response.json()
})
.then((data) => {
    console.log(data)
  //  Factpara.innerText = data[2].text;
});
}


btn.addEventListener("click" ,getFacts);