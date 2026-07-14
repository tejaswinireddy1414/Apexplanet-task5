let products=[


{
id:1,
name:"Floral Dress",
category:"fashion",
price:1200,
image:"images/dress.jpg"
},


{
id:2,
name:"Short Kurti",
category:"fashion",
price:900,
image:"images/short kurti.jpg"
},


{
id:3,
name:"Casual Hoodie",
category:"fashion",
price:1500,
image:"images/casual hoodie.jpg"
},


{
id:4,
name:"Winter Jacket",
category:"fashion",
price:2000,
image:"images/winterjacket.jpg"
},


{
id:5,
name:"Running Shoes",
category:"fashion",
price:2500,
image:"images/running shoes.jpg"
},


{
id:6,
name:"Leather Handbag",
category:"accessories",
price:1800,
image:"images/leather handbag.jpg"
},


{
id:7,
name:"Sunglasses",
category:"accessories",
price:700,
image:"images/sunglasses.jpg"
},


{
id:8,
name:"Smart Watch",
category:"electronics",
price:3000,
image:"images/smart watch.jpg"
},


{
id:9,
name:"Smart Phone",
category:"electronics",
price:15000,
image:"images/smart phone.jpg"
},


{
id:10,
name:"Camera",
category:"electronics",
price:25000,
image:"images/camera.jpg"
},


{
id:11,
name:"Bluetooth Speaker",
category:"electronics",
price:2000,
image:"images/bluetooth speaker.jpg"
},


{
id:12,
name:"Backpack",
category:"accessories",
price:1200,
image:"images/backpack.jpg"
}


];



let cart=[];
let wishlist=[];
let orders=[];




function displayProducts(list){


let container=document.getElementById("productContainer");

container.innerHTML="";


list.forEach(p=>{


container.innerHTML+=`

<div class="card">

<img src="${p.image}">

<h3>${p.name}</h3>

<p>₹${p.price}</p>


<button onclick="addCart(${p.id})">
Add Cart
</button>


<button onclick="addWish(${p.id})">
❤️ Wishlist
</button>


</div>

`;


});


}



displayProducts(products);





function addCart(id){

let product=products.find(p=>p.id==id);

cart.push(product);

alert("Added to Cart");

}





function addWish(id){

let product=products.find(p=>p.id==id);

wishlist.push(product);

alert("Added to Wishlist");

}




function showSection(id){


document.querySelectorAll("section")
.forEach(s=>s.classList.add("hide"));


document.getElementById(id)
.classList.remove("hide");



if(id=="cart")
displayCart();


if(id=="wishlist")
displayWishlist();


if(id=="orders")
displayOrders();


}





function displayCart(){


let div=document.getElementById("cartItems");

div.innerHTML="";

let total=0;


cart.forEach(p=>{

total+=p.price;


div.innerHTML+=`

<div class="item">

${p.name}<br>

₹${p.price}

</div>

`;

});


document.getElementById("total").innerHTML=
"Total : ₹"+total;


}





function displayWishlist(){


let div=document.getElementById("wishItems");

div.innerHTML="";


wishlist.forEach(p=>{


div.innerHTML+=`

<div class="item">

${p.name}<br>
₹${p.price}

</div>

`;


});


}
function placeOrder(){


let name=document.getElementById("name").value;

let email=document.getElementById("email").value;

let address=document.getElementById("address").value;



if(name=="" || email=="" || address==""){

alert("Please enter all details");

return;

}



orders.push({

customer:name,

email:email,

address:address,

products:[...cart]

});



cart=[];


alert("Order Placed Successfully");


}
function displayOrders(){


let div=document.getElementById("orderItems");


div.innerHTML="";


orders.forEach(order=>{


div.innerHTML+=`

<div class="item">

<h3>${order.customer}</h3>

<p>Email: ${order.email}</p>

<p>Address: ${order.address}</p>


<h4>Products:</h4>


${order.products.map(p=>

p.name+" - ₹"+p.price

).join("<br>")}



<p>Status: Delivered ✅</p>


</div>

`;

});


}
function searchProducts(){


let value=document
.getElementById("search")
.value
.toLowerCase();



let result=products.filter(p=>

p.name.toLowerCase()
.includes(value)

);


displayProducts(result);


}

function filterProducts(){


let cat=document.getElementById("category").value;



if(cat=="all"){

displayProducts(products);

}

else{


let result=products.filter(p=>
p.category==cat
);


displayProducts(result);

}


}