let total = 0;

function addToCart(item, price) {
    let li = document.createElement("li");
    li.textContent = item + " - ₹" + price;
    document.getElementById("cartItems").appendChild(li);

    total += price;
    document.getElementById("total").innerText = total;
}

function clearCart() {
    document.getElementById("cartItems").innerHTML = "";
    total = 0;
    document.getElementById("total").innerText = total;
}

function submitReview() {
    let name = document.getElementById("name").value;
    let rating = document.getElementById("rating").value;
    let text = document.getElementById("reviewText").value;

    if (name === "" || text === "") {
        alert("Please fill all fields");
        return;
    }

    let div = document.createElement("div");
    div.className = "review";
    div.innerHTML = `
        <strong>${name}</strong><br>
        Rating: ${"⭐".repeat(rating)}<br>
        ${text}
    `;

    document.getElementById("reviewList").prepend(div);

    document.getElementById("name").value = "";
    document.getElementById("reviewText").value = "";
}
