const cart =["pant","Tie","socks"];
const promise = createOrder(cart);

promise
.then(function (orderId){
    console.log(orderId);
})
.catch(function(err) {
    console.log(err)
});


function createOrder(cart){
    const pr = new Promise(function(resolve,reject){
        if(!validateCart(cart)){
            const err= new Error("cart is not valid")
            reject(err);
        }
const orderId = 12435;
if(orderId){
    setTimeout(function(){
        resolve(orderId);
    },5000);
}
    });
    return pr;
}
function validateCart(cart){
return false;
}