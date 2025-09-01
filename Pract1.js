
// let a = 2;
// console.log(a);
// function greet(message) {
//   console.log(message + ' ' + this.name);
// }

// const person = {
//   name: 'Abhi',
// };

// const boundGreet = greet.bind(person, 'Hello');

// boundGreet(); // Output: Hello undefined
// const person = {
//   name: 'Abhi',
//   greet: function() {
//     console.log(`Hello, my name is ${this.name}.`);
//   }
// };

// const anotherPerson = {
//   name: 'John',
// };

// const boundGreet = person.greet.bind(anotherPerson);

// boundGreet();

// const radius = [2,1,3,4];
// const area = function(radius){
//     return Math.PI * radius * radius;
// }
// const perimeter = function(radius){
//     return Math.PI * radius * 2;
// }

// const calculate = function (radius, logic){
//     const output = [];
//     for(let i = 0;i < radius.length; i++){
//         output.push(logic(radius[i]));
//     }
//     return output;
// }

// console.log(calculate(radius,area));
// console.log(calculate(radius,perimeter));
const users = [
    {fn: "ak",ln:"sn",age:24},
    {fn: "adk",ln:"sdn",age:33},
    {fn: "awk",ln:"swn",age:28},
    {fn: "aek",ln:"sen",age:24},
]

const output = users.reduce(function(acc,curr){
    if(curr.age > 25){
        acc = curr ;
    }
    return acc;
})

const output2 = users.reduce(function(acc,curr){
    if(acc[curr.age] ){
        acc[curr.age] = ++acc[curr.age] ;
    }
    else{
        acc[curr.age] =1;
    }
    return acc;
},{})

const output3 = users.filter((x) => x.age > 24)
.map((x)=> x.fn + " " +x.ln)
console.log(output3);
console.log(output2);