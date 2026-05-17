let cart = [];

function addToCart(foodName){

    cart.push(foodName);

    document.getElementById("cart-count").innerText =
        "Cart: " + cart.length;

    alert(foodName + " Added To Cart");

    console.log(cart);

}