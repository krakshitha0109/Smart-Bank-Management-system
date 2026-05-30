const BASE_URL = "http://localhost:8081/account";

async function transferMoney() {

    let fromAcc = localStorage.getItem("accNo");

    let toAcc = document.getElementById("receiverAcc").value;

    let amount = document.getElementById("amount").value;

    let message = document.getElementById("message");

    try {

        let response = await fetch(
            `${BASE_URL}/transfer/${fromAcc}/${toAcc}/${amount}`,
            {
                method: "PUT"
            }
        );

        let result = await response.text();

        message.innerHTML = result;

        if(result.includes("Successfully")) {

            message.style.color = "lightgreen";

            document.getElementById("receiverAcc").value = "";

            document.getElementById("amount").value = "";
        }
        else {

            message.style.color = "red";
        }

    }
    catch(error) {

        message.innerHTML = "Server Error";

        message.style.color = "red";

        console.log(error);
    }
}

function logout() {

    localStorage.clear();

    window.location.href = "index.html";
}
const tips = [

    "Verify account number before transfer 🔐",

    "Transfer wisely and securely 💳",

    "Avoid sharing banking details 🚫",

    "Use trusted accounts only 🏦",

    "Track transfers regularly 📊"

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