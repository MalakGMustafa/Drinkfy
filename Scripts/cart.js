let cart = JSON.parse(localStorage.getItem("cart")) || [];
let total = JSON.parse(localStorage.getItem("total")) || 0;

function addToCart(name, price){
    cart.push({name, price});
    total += price;

    localStorage.setItem("cart", JSON.stringify(cart));
    localStorage.setItem("total", total);

    alert("Added to cart!");
}

function loadCart(){

    let container = document.getElementById("cart-items");

    if(!container) return;

        container.innerHTML = "";

            cart.forEach((item, index)=>{
            container.innerHTML += `
            <div>
                ${item.name} - $${item.price}
                <button onclick="removeItem(${index})">X</button>
            </div>
        `;
    });

    document.getElementById("total").innerText = total;
}

function removeItem(index){
    total -= cart[index].price;
    cart.splice(index,1);

    localStorage.setItem("cart", JSON.stringify(cart));
    localStorage.setItem("total", total);

    loadCart();
}

function clearCart(){
    cart = [];
    total = 0;

    localStorage.clear();
    loadCart();
}

loadCart();