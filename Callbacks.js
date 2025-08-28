// console.log("one");
// console.log("two");
// console.log("Three");
// console.log("four");
// console.log("five");

// function Hello() {
//     console.log("hello");
// }

// setTimeout(Hello,4000);



// console.log("one")
// console.log("two")
    
// setTimeout(() => {
//     console.log("hello");
// }, 4000);

// console.log("three")
// console.log("four")


//CALLBACKS METHOD

// function sum (a,b){
//     console.log(a+b);

// }

// function calculator(a,b , sumCallbacks) {
//     sumCallbacks(a,b);
// }

// // calculator(1,2,sum);
// calculator(1,2, (a,b) => {
//     console.log(a+b);
// });

//callbacks also
// const hello =  () => {
// console.log("hello");
// }

// setTimeout(hello,3000);

// Nesting method

// let age = 19;
// if(age >= 18){
//     if(age >= 60){
//         console.log("senior");
//     } else{
//         console.log("middle");
//     }
// }else {
//     console.log("chid");
// }


//NESTED LOOP
// for(let i=0; i<5; i++){
//     let str = " ";
//     for(let j=0; j<5; j++){
//         str = str +j;
//     }
//     console.log(i, str);
// }


  //   function getData(dataId , getNextData) {

  //       setTimeout( () => {
  //     console.log("data", dataId);
  //     resolve("success");
  //     if(getNextData){
  //       getNextData();
  // }
  //    getNextData();
  //  },2000 );
  //      console.log("data", dataId);
  //  }

    // getData(1);
    // getData(2);
    // getData(3);


    // CALLBACKS HELL METHOD
    // getData(1, () => {
    //   console.log("getting data1.......");
    //   getData(2,() => {
    //     console.log("getting data2.....");
    //     getData(3, () => {
    //       console.log("getting data3......");
    //       getData(4)
    //   });
    //   });
    // } );


    // PROMISE METHOD

   // let promise = new Promise(( resolve,reject) => {
    //  console.log("hey everyone");
     // resolve("success");
   //  reject("some error occured");
  //  });


    // function getData(dataId ,getNextData)  {
    //   return new Promise((resolve, reject) => {
    //     setTimeout( () => {
          //  console.log("data", dataId);
           // resolve("success");
    //        reject("error");
    //         if(getNextData){
    //            getNextData();
    //      }
    //      } , 5000);
    //   });
    // }

    // const getPromise = () => {
    //  return  new Promise(( resolve,reject) => {
    //       console.log("I am promise");
    //       resolve("success");
    //     // reject(" network error");
    //     });
    // }

    //PROMISE THEN METHOD
    // let promise =  getPromise();
    // promise.then( (res) => {
    //   console.log("promise fullfield",res);
    //  });

     //PROMISE CATCH METHOD
    //  promise.catch((err) => {
    //   console.log("rejected",err);
    //  });


   
   
    //PROMISE CHAIN example;
//     function asyncFun1() {
//       return new Promise((resolve,reject) => {
//         setTimeout( () => {
//           console.log("data1");
//            resolve("success");
//         },4000);
//    });
//  }

//  function asyncFun2() {
//   return new Promise((resolve,reject) => {
//     setTimeout( () => {
//       console.log("data2");
//      resolve("success");
//     },4000);
// });
// }

 // FIRST METHOD
//  console.log("fetching data1.........");
//   asyncFun1().then((res) => {
//  // console.log(res);
//   console.log("fetching data2.......");
//    asyncFun2().then((res) => {});
//  });


//  SECOND METHOD
//  console.log("fetching data1.........");
//  let p1 = asyncFun1();
//  p1.then((res) => {
//  // console.log(res);
//   console.log("fetching data2.......");
//   let p2 = asyncFun2();
//   p2.then((res) => {});
//  });




// REVERSE TOPIC 

// function getData(dataId) {
// return new Promise((resolve,reject) => {
//       setTimeout( () => {
//       console.log("data", dataId);
//       resolve("success");
//       // if(getNextData){
//       //   getNextData();
//       // }
//    },2000 )
//   });
// }


// getData(1, () => {
//     console.log("getting data1.......");
//     getData(2,() => {
//       console.log("getting data2.....");
//       getData(3, () => {
//         console.log("getting data3......");
//         getData(4)
//     });
//     });
//   } );


// PROMISE CHAIN METHOD
//  getData(1).then((res) => {
//   console.log(res);
//   getData(2).then((res) => {
//     console.log(res);
//   });
// });


//PROMISE CHAIN METHOD

// console.log("fetching data1...''");
// getData(1)
// .then((res) => {
//   console.log("fetchinng data2....");
//   return getData(2);
// })
// .then((res) =>{
//  // console.log(res);
//  console.log("fetching data3......");
//  return getData(3);
// })
// .then((res) => {
//   console.log(res);
// });


// callback  hell

// getData(1, () => {
//     console.log("getting data1.......");
//     getData(2,() => {
//       console.log("getting data2.....");
//       getData(3, () => {
//         console.log("getting data3......");
//         getData(4)
//     });
//     });
//   } );




// async function hello() {
//   console.log("hello");
// }


// function api() {
//   return new Promise(( resolve, reject) => {
//      setTimeout(() => {
//       console.log("weather Data")
//       resolve(200)
//      } , 2000);
//   })
// }

//  async function getweatherData() {
//   await api();
//   await api();
//  }


function getData(dataId) {
  return new Promise((resolve,reject) => {
        setTimeout( () => {
        console.log("data", dataId);
        resolve("success");
     },2000 )
    });
  }


  // ASYNC-AWAIT
  async function getAllData () {
    console.log("Getting data1.....")
    await getData(1);
    console.log("Getting data2.....")
   await getData(2);
    console.log("Getting data3.....")
   await getData(3);
    console.log("Getting data4.....")
   await getData(4);
    console.log("Getting data5.....")
   await getData(5);
 }



// IIFC METHOD

//  (async function  () {
//   console.log("Getting data1.....")
//   await getData(1);
//   console.log("Getting data2.....")
//  await getData(2);
//   console.log("Getting data3.....")
//  await getData(3);
//   console.log("Getting data4.....")
//  await getData(4);
//   console.log("Getting data5.....")
//  await getData(5);
// })()

 