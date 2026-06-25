
let container=document.getElementById("productsContainer")
let cartContainer=document.getElementById("cartContainer")
let cartTotal=document.getElementById("cartTotal")
let searchInput=document.getElementById("searchInput")

const products = [
  {
    id: 1,
    name: "Dell G15 Laptop",
    price: 25000,
    stock: 4,
    image:
      "https://images.unsplash.com/photo-1593642632823-8f785ba67e45?w=500&q=80",
  },
  {
    id: 2,
    name: "Wireless Mouse",
    price: 1200,
    stock: 1,
    image:
      "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=500&q=80",
  },
  {
    id: 3,
    name: "Mechanical Keyboard",
    price: 3000,
    stock: 5,
    image:
      "https://images.unsplash.com/photo-1595225476474-87563907a212?w=500&q=80",
  },
  {
    id: 4,
    name: "Gaming Headset",
    price: 4500,
    stock: 3,
    image:
      "https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?w=500&q=80",
  },
];
  
// page display
function pageCard(products){
  container.innerHTML=""
    products.forEach((e) => {
let card=document.createElement("div")
  card.className="product-card"
    card.innerHTML=
    `
    <img src="${e.image}" alt="photo" class="product-img"> 
    <h2>${e.name}</h2>
    <p>Price:${e.price}</p>
    <p class="stock-text" >stock:${e.stock}</p>
    <button  class="btn" onclick="addCard(${e.id})">Add to card</button>
    `
    let btn=card.querySelector(".btn")
    container.appendChild(card)
    if(e.stock===0){
      card.style.backgroundColor="rgba(232, 24, 24, 0.428)";
      btn.innerHTML="Out of stock"
      btn.disabled =true

    }
    else {
      card.style.backgroundColor="rgba(245, 235, 52, 0.497)";
    }
  })
}

pageCard(products)



// add array

  let cart = [];
  function addCard(id) {
    let item=products.find((e)=>e.id===id)
    let cartItems=cart.find((e)=>e.id===id)
    if(cartItems){
      cartItems.quantity++
    }
    else {
      cart.push({
        ...item,
        quantity:1
      })
    }
    item.stock--
    console.log(cart);
    pageCard(products)
    displayCards()
    total()
    // showTotal()

  }


// display card

  function displayCards() {
    let item="";
    cart.forEach((e)=>{
      item+=
      `
      <div class="cart-item"  >
      <div class="cart-item-info">
        <img src="${e.image}" alt="photo" class="cart-img">
        <div class="cart-item-info-text">
        <h4>${e.name}</h4>
        <p>${e.price}</p>
        <button type="plus" class="plus" onclick="increase(${e.id})">+</button>
        <span>${e.quantity}</span>
        <button type="btn" class="minus" onclick="decrease(${e.id})" >-</button>
        </div>
        </div>
        <button type="btn" class="remove-btn btn" onclick="remove(${e.id})">Remove</button>
      </div>   
      `
      // cartContainer.innerHTML=item;
      
    })
    cartContainer.innerHTML=item;
  }



// inc
  function increase(id){
    let find=cart.find((e)=>e.id===id)
    find.quantity++
    displayCards()
    total()
    // showTotal()

  }


//dec
  function decrease(id){
    let find=cart.find((e)=>e.id===id)
    find.quantity--
    if(find.quantity===0){
      remove(id)

    }
    displayCards()
    total()
    // showTotal()

  }

 

//remove
  function remove(id){
    let find=cart.findIndex((e)=>e.id===id)
    if(find!==-1){
      cart.splice(find,1)
    }
    displayCards()
    total()
    // showTotal()
    
  }   


// total
  function total(){
    let result=0;
    cart.forEach((e)=>{
      result+=e.price*e.quantity;
    })
    if(result!==0){
      cartTotal.innerHTML=`Total: ${result}`; 
    }
    else {
    cartTotal.innerHTML=""
    }
  }



// function showTotal(){
//   if(cart.length>=0){
//     cartTotal.classList.remove("hide")
//   }
//   else {
//     cartTotal.classList.add("hide")
//   }
// }

// filter

// filter
  function filtered(){
  searchInput.addEventListener("input",()=>{
  let input=searchInput.value.toLowerCase();
  // console.log(input);
  let filter=products.filter((e)=>e.name.toLowerCase().includes(input))
console.log(filter);
pageCard(filter)
    })
   
  }
  
filtered()














