const BASE_URL = "http://localhost:8081/account";

async function withdrawMoney() {

    let accNo = localStorage.getItem("accNo");

    let amount = document.getElementById("amount").value;

    let response = await fetch(
        `${BASE_URL}/withdraw/${accNo}/${amount}`,
        {
            method: "PUT"
        }
    );

    let result = await response.text();

	showPopup(result, "#ef4444");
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
const tips = [

    "Withdraw only what you need 💸",

    "Track your expenses regularly 📊",

    "Avoid unnecessary spending 🚫",

    "Save before you spend 💰",

    "Keep emergency funds ready 🏦"

];

let index = 0;

function changeTip(){

    document.getElementById("tip-slider")
    .innerHTML = tips[index];

    index++;

    if(index >= tips.length){

        index = 0;
    }
}

changeTip();

setInterval(changeTip, 3000);