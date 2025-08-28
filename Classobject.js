
// OBJECT METHOD

// const student  = {
//     fullname :"sandeep rajput" ,
//     marks : 76.3,
//     printmarks : function (){
//         console.log("marks = ", this.marks);
//     },
// };

// const employee = {
//     calctax1 () {
//         console.log("tax rated is 10%");
//     },
    // calctax2 : function () {
    //     console.log("tax rated is 10%");

    // }
//};

// const karanArjun1 = {
//     salary : 50000,
//      calctax1 () {
//         console.log("tax rated is 20%");
//      },
// } ;

// const karanArjun2 = {
//     salary : 50000,
// } ;
// const karanArjun3 = {
//     salary : 50000,
// } ;
// const karanArjun4 = {
//     salary : 50000,
// } ;

 // karanArjun1.__proto__ = employee;
// karanArjun2.__proto__ = employee;
// karanArjun3.__proto__ = employee;
// karanArjun4.__proto__ = employee;


// CLASS METHOD

// class Toyotacar  {
//     start ()  {
//         console.log("start")
//     }

//     stop ()  {
//         console.log("stop")
//     }
//     setbrand(brand) {
//         this.brandName = brand;
//     }
// }

// let fortuner = new Toyotacar();
// fortuner.setbrand("fortuner");
// let lexus = new Toyotacar();
// lexus.setbrand("lexus");



// CONSTRUCTOR

// class Toyotacar  {
//     constructor( brand, mileage) {
//         console.log("creating new object");
//         this.brand = brand ;
//         this.mileage = mileage;
//     }
//     start ()  {
//         console.log("start")
//     }

//     stop ()  {
//         console.log("stop")
//     }
//     // setbrand(brand) {
//     //     this.brandName = brand;
//     // }
// }


// let fortuner = new Toyotacar( "fortuner",10);  //constructor
//   console.log(fortuner);
// let lexus = new Toyotacar("lexus",12);  // CONSTRUCTOR
// console.log(lexus)


//INHERITANCE

// class Parent {
//     hello (){
//         console.log("hello");
//     }
// }

// class Child extends Parent {

// }

// let object = new Child();


// class Person {
//     constructor (name) {
       // console.log("enter the parent constructor");

    //     this.species = "homo spaiens";
    //     this.name = name;

    // }
    // eat () {
    //     console.log("food is very tasty");
    // }

    // Rose () {
    //     console.log("Flower is very beautiful");
    // }
    // work () {
    //     console.log("Do nothing");
    // }
 //}


 //class Engineer  extends Person {

   // constructor(name) {
       // console.log("enter the child constructor");
       // super(name) ;   // to invoke parent class constructor
       // this.branch = branch ;
       // console.log("exists the child constructor");
  //  }
    
//     work () {
//         super.eat();
//         console.log("some work , build something");
//     }
// }

// class Doctor  extends Person {

//     work () {
//         console.log(" Treats patients ");
//     }
//}


 //let sandeepobj = new Engineer();

 // let engobj = new Engineer ("sandeep");



 // PRACTICE QUESTIONS

//   let DATA = "secret information";

//   class user  {
//     constructor(name, email){
//         this.name = name ;
//         this.email = email;

//     }
//           viewDATA() {
//             console.log("data = ",DATA);
//         }
//     }

//         class Admin extends user {
//             constructor (name,email) {
//                 super(name,email) ;
//             }

//             editData() {
//                 DATA = "some new value"; 
//             }
//         }
  

//   let student1 = new user("sandeep" ,"sandy@email.com");
//   let student2 = new user("Rahul" ,"Rahul12@email.com");

//   let Teacher1 = new user("devil " , "devil@gmail.com");
//   let admin1 = new Admin("admin", "admin@college.com");



    // ERROR HANDLING TRY-CATCH 

    let a = 5;
    let b = 10;

    console.log("a = " ,a);
    console.log("b = ",b);
    console.log("a+b",a+b);
    console.log("a+b",a+b);
    console.log("a+b",a+b);
try{
    console.log("a+b",a+c); //error

} catch (err) {
    console.log(err);
}
    //  console.log("a+b",a+c); //error
    console.log("a+b",a+b);
    console.log("a+b",a+b);
    console.log("a+b",a+b);
    console.log("a+b",a+b);
    console.log("a+b",a+b);
    console.log("a+b",a+b);
    console.log("a+b",a+b);
    console.log("a+b",a+b);
    console.log("a+b",a+b);




