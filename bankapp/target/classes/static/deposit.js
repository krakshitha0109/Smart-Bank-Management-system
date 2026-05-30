const BASE_URL = "http://localhost:8081/account";

async function depositMoney() {

    let accNo = localStorage.getItem("accNo");

    let amount = document.getElementById("amount").value;

    let response = await fetch(
        `${BASE_URL}/deposit/${accNo}/${amount}`,
        {
            method: "PUT"
        }
    );

    let result = await response.text();

	showPopup(result, "#22c55e");
}
function showPopup(message, color) {

    let popup =
        document.createElement("div");

    popup.className = "popup";

    popup.style.background = color;

    popup.innerHTML = message;

    document.body.appendChild(popup);

    setTimeout(() => {

        popup.remove();

    }, 3000);
}
let tips = [

"Save money today for a better tomorrow 💰",

"Track your spending regularly 📊",

"Small deposits create big savings 🚀",

"Emergency funds are very important 🛡️",

"Invest wisely and grow steadily 📈"

];

let index = 0;

setInterval(() => {

    index++;

    if(index >= tips.length){
        index = 0;
    }

    document.getElementById("tipText").innerHTML =
    tips[index];

}, 3000);