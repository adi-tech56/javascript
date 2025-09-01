// const ar1 = [1,9,0,3,2,4];
// console.log(ar1)
// console.log("A",ar1);
// const ar2 = ar1.slice(1,3)
// console.log("B",ar1);
// console.log(ar2)
// const ar3= ar1.splice(1,3)
// console.log("C",ar1);
// // console.log(ar3)
// const ar3 = [12,32];
// const ar4 = ar1.concat(ar3);
// console.log(ar4)
// spread operation
// const ar5 = [...ar1,...ar3]
// console.log(ar5)

// const n1 = [1,2,[2,3],[2,5,[0,1]]];
// flat operation 
// const n2 = n1.flat(3)
// console.log(n2)
// const user = {
//     "name":"Adi",
//     email:"user@gmail.com"
// }
// console.log(user.email)
// console.log(user["name"]) //more better to access the data 

// user.greeting = function(){
//     console.log("hello")
// }
async function getData() {
    console.log("Hii");
    
  const url = "https://example.org/products.json";
  try {
    const response = await fetch(url);
    if (!response.ok) {
      throw new Error(`Response status: ${response.status}`);
    }

    const result = await response.json();
    console.log(result);
  } catch (error) {
    console.error(error.message);
  }
}