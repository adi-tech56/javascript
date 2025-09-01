//  Promise 
// const promiseOne = new Promise(function(resolve,reject){
//     setTimeout(function(){
//         console.log('Async Task is complete');
//         resolve()
//     },1000)

// })

// promiseOne.then(function(){
//     console.log("promise")
// })
// new Promise(function(resolve,reject){
//     setTimeout(function(){
//         console.log("Async task2");
//         resolve()
//     },1000)
// }).then(function(){
//     console.log("Async 2 resolved");
// })
class User{
    constructor(username,email,password){
        this.username = username;
        this.email = email;
        this.password = password
    }
     encryptPassword(){
        return `${this.password}.abc`

     }
     changeUsername(){
        return `${this.username.toUpperCase()}`
     }
}

const chai = new User("Adi","adi@email.com","123")
console.log(chai.encryptPassword())
console.log(chai.changeUsername())