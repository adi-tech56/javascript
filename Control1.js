// const userEmail = "shree@email"
// if(userEmail){
//     console.log("Got user email");
// }
// else{
//     console.log("Don't have email");
// }

// false values
// 0,false,-0,""
// truthy values
// "0",'false'," ",[],{}

// for checking the array valid
// if(userEmail.length === 0){
//     console.log("Hii")
// }

// for checcking the object empty or Not
// if(Object.keys(emptyObj).length === 0){
//     console.log("object is empty")
// }

// Nullish Coalescing Operator(??)
// let val1;
// val1 = 5 ?? 10
// val1 = null ?? 10 //for the null handling
// val1 = undefined ??  15
// console.log(val1);

// for(let i = 0 ;  i <10;i++){
//     if(i=== 5){
//         console.log(`Detected ${i}`);
//         break;
//         // continue;
//     }
//     console.log(i)
// }
// 


// for of loop 
const arr = [1,2,3,4,5]
for(const num of arr){
    // console.log(num)

}
// Maps

const map = new Map()
map.set('USA',"United States of America")
map.set('IN',"India")
// give unique values
// console.log(map);
for(const key of map ){
    // console.log(key)
}
// maps tthis key value is iterable in for of loop
for(const [key,value] of map ){
    // console.log(key, ":",value)
}

const myObj = {
    js : 'Javascript',
    cpp:"c++",
    rb :"ruby"
}

// for in loop for object
for(const key in myObj){
    // console.log(`${key} is for ${myObj[key]}`);
    
}

// for each loop
const c = ['A','B','C','H']
c.forEach( function (item){
    // console.log(item);
    
})

c.forEach((item) => {
    // console.log(item);
    
})


// Filter map reduce
  const num1 = [1,2,3,4,5,6,7]
//   const newNum = num1.filter((num) => num > 5)
//   console.log(newNum)


//   Map method

const myNum = [1,2,3,4,5,6,7,8,9,10]
// const newMyNum = myNum.map((num) => num + 10 )
const newMyNum  = myNum
                     .map((num) => num + 10)
                     .map((num) => num + 1)
                     .filter((num) => num < 16)
console.log(newMyNum)