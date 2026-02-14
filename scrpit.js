let cart = JSON.parse(localStorage.getItem("cart")) || [];

function addtocart(productName, price, image) {

    let existingProduct = cart.find(item => item.name === productName);

    if (existingProduct) {
        existingProduct.qty += 1;
    } else {
        cart.push({
            name: productName,
            price: price,
            image: image,
            qty: 1
        });
    }

    localStorage.setItem("cart", JSON.stringify(cart));
    alert("Product added to cart 🛒");
}
