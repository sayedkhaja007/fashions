// ================= SKC FASHION CART SYSTEM =================


// Load Cart
let cart = JSON.parse(localStorage.getItem("cart")) || [];



// Create Cart Button
const cartButton = document.createElement("button");

cartButton.innerHTML = "🛒 Cart (0)";

Object.assign(cartButton.style,{
    position:"fixed",
    top:"20px",
    right:"20px",
    padding:"12px 25px",
    background:"#111",
    color:"#fff",
    border:"none",
    borderRadius:"10px",
    cursor:"pointer",
    zIndex:"9999"
});


document.body.appendChild(cartButton);




// Create Cart Box

const cartBox = document.createElement("div");


Object.assign(cartBox.style,{
    position:"fixed",
    top:"80px",
    right:"20px",
    width:"350px",
    maxHeight:"500px",
    overflow:"auto",
    background:"#fff",
    padding:"20px",
    borderRadius:"15px",
    boxShadow:"0 10px 30px rgba(0,0,0,.3)",
    zIndex:"9999",
    display:"none"
});


document.body.appendChild(cartBox);





// Open Cart

cartButton.addEventListener("click",()=>{

    cartBox.style.display =
    cartBox.style.display==="none"
    ? "block"
    : "none";

});






// Save Cart

function saveCart(){

    localStorage.setItem(
        "cart",
        JSON.stringify(cart)
    );

}







// Add Product

function addToCart(product){


let exist = cart.find(
item=>item.name===product.name
);



if(exist){

    exist.quantity++;

}
else{

    cart.push(product);

}


saveCart();

displayCart();


}







// Product Buttons

const buttons = document.querySelectorAll(".card button");


buttons.forEach(button=>{


button.addEventListener("click",()=>{


let card = button.closest(".card");



let product={


name:
card.querySelector("h2").innerText,


price:
Number(
card.querySelector("h3")
.innerText
.replace("$","")
),


image:
card.querySelector("img").src,


quantity:1


};



addToCart(product);


alert(product.name+" added to cart 🛒");



});


});







// Display Cart

function displayCart(){


cartBox.innerHTML=`


<h2>My Cart 🛒</h2>

<hr>


`;



let total=0;



if(cart.length===0){


cartBox.innerHTML+=`

<p>Your cart is empty</p>

`;

}



cart.forEach((item,index)=>{


total += item.price * item.quantity;



cartBox.innerHTML+=`


<div style="
display:flex;
gap:10px;
align-items:center;
margin:15px 0;
border-bottom:1px solid #ddd;
padding-bottom:10px;
">


<img src="${item.image}"

width="60"

height="60"

style="
border-radius:10px;
object-fit:cover;
">


<div>


<h4>${item.name}</h4>


<p>
$${item.price}
</p>


<p>
Qty : ${item.quantity}
</p>


<button onclick="increase(${index})">
+
</button>


<button onclick="decrease(${index})">
-
</button>


<button onclick="removeItem(${index})">
❌
</button>


</div>


</div>


`;


});





cartBox.innerHTML+=`


<hr>

<h3>
Total : $${total.toFixed(2)}
</h3>


<button onclick="checkout()"

style="
width:100%;
padding:12px;
background:#e5c641;
border:none;
border-radius:8px;
font-weight:bold;
">

Checkout

</button>


`;



cartButton.innerHTML=
`🛒 Cart (${cart.length})`;



}







// Increase Quantity

function increase(index){


cart[index].quantity++;


saveCart();

displayCart();


}







// Decrease Quantity

function decrease(index){



if(cart[index].quantity>1){

cart[index].quantity--;

}

else{

cart.splice(index,1);

}


saveCart();

displayCart();


}







// Remove Product

function removeItem(index){


cart.splice(index,1);


saveCart();

displayCart();


}







// Checkout

function checkout(){


if(cart.length===0){

alert("Your cart is empty");

return;

}



alert("Order placed successfully 🎉");


cart=[];


saveCart();

displayCart();


}







// Load Cart

displayCart();