let count = 0;
let total = 0;

let result = document.getElementById("result");
let buttons = document.querySelectorAll(".cartBtn");

buttons.forEach(function(btn) {
    btn.onclick = function() {
        let name = btn.getAttribute("data-name");
        let price = parseInt(btn.getAttribute("data-price"));

        count++;
        total += price;

        result.textContent = count + " items | Total ₹" + total;
    };
});

function clearCart() {
    count = 0;
    total = 0;
    result.textContent = "Cart is empty";
}