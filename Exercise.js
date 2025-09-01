// Create a JavaScript Promise that, after a delay of 2 seconds, either resolves with the message “Hello World” or rejects with the error message “Error occurred”.

// The outcome (resolve or reject) should be determined by a random condition, ensuring a 50/50 chance of either occurring each time the code runs.
// const randomPromise = new Promise((resolve,reject) => {
//     setTimeout(()=>
//     {
//         const shouldResolve = Math.random() > 0.5;
//         if(shouldResolve){
//             resolve("Hello");
        
//         }
//         else{
//             reject("Error Occured")
//         }
//     },2000);
// })

// randomPromise
// .then((message)=> {
//     console.log(message)
// })
// .catch((err) => {
//     console.log(err)
// })
// const val =5;
// const double = (value) => new Promise((resolve)=> resolve(value *2));
// const addTen = (value) => new Promise((resolve) =>resolve(value + 10));
// const mulByThree = (value) => new Promise((resolve)=> resolve(value *3));

// double(val)
// .then(addTen)
// .then(mulByThree)
// .then((result) => {
//     console.log(result);
// })


// const delays = [800,1000,1200];

// const fetchSim = (url,delay) => {
//     return new Promise(resolve =>setTimeout(() => resolve (`Data from ${url}`),delay));

// }

// const data1 = fetchSim('https://crocoder.dev/data1', delays[0]);
// const data2 = fetchSim('https://crocoder.dev/data2', delays[1]);
// const data3 = fetchSim('https://crocoder.dev/data3', delays[2]);

// Promise.all([data1,data2,data3])
// .then((response) => {
//     console.log(response)
// })


// const delays = [800,1000,1200];

// const fetchSim = (url,delay) => {
//     return new Promise(resolve =>setTimeout(() => resolve (`Data from ${url}`),delay));

// }

// const data1 = fetchSim('https://crocoder.dev/data1', delays[0]);
// const data2 = fetchSim('https://crocoder.dev/data2', delays[1]);
// const data3 = fetchSim('https://crocoder.dev/data3', delays[2]);

// Promise.race([data1,data2,data3])
// .then((response) => {
//     console.log(response)
// })




// Cancel a running Promise


function createCancellationToken() {
    let cancel;
    const token = new Promise((_,reject)=>{
        cancel = () => reject(new Error('Cancelled'));
    });
    return{token,cancel};
}

function fetchData(cancellationToken)
{
    return new Promise((resolve,reject) => {
        const timerId = setTimeout(() =>{
            resolve("Data fetched");
        },3000);

        cancellationToken.token.catch(() =>{
            clearTimeout(timerId);
            reject(new Error('Operation failed'));
        });
    });
}

const {token, cancel} = createCancellationToken();

const fetchPromise = fetchData({token});
setTimeout(() => {
    cancel() ;
},1500);

fetchPromise.then(data => console.log(data))
.catch((err) => console.log(err));