// Register
function register(){
  let name=document.getElementById("name").value;
  let email=document.getElementById("email").value;
  let pass=document.getElementById("pass").value;

  if(name=="" || email=="" || pass==""){
    alert("Fill all fields");
    return;
  }

  localStorage.setItem(email,pass);
  alert("Registered Successfully");
  window.location="login.html";
}

// Login
function login(){
  let email=document.getElementById("email").value;
  let pass=document.getElementById("pass").value;

  let savedPass=localStorage.getItem(email);

  if(savedPass==pass){
    localStorage.setItem("user",email);
    window.location="index.html";
  }else{
    alert("Invalid Login");
  }
}

// Add to cart
function add(name,price){
 let cart=JSON.parse(localStorage.getItem("cart")) || [];
 cart.push({name,price});
 localStorage.setItem("cart",JSON.stringify(cart));
 alert("Added to Cart");
}

// Show Cart
function showCart(){
 let cart=JSON.parse(localStorage.getItem("cart")) || [];
 let output="";
 let total=0;

 cart.forEach(item=>{
   output+=item.name+" - ₹"+item.price+"<br>";
   total+=item.price;
 });

 document.getElementById("cart").innerHTML=output;
 document.getElementById("total").innerHTML="Total: ₹"+total;
}
