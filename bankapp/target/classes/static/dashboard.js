const BASE_URL = "http://localhost:8081/account";

async function loadDashboard() {

    let acc = JSON.parse(localStorage.getItem("accNo"));

    let response = await fetch(
        `${BASE_URL}/details/${acc}`
    );

    let data = await response.json();

    console.log(data);

    document.getElementById("welcome").innerHTML =
        `Welcome Back ${data.name} 👋`;

    document.getElementById("balance").innerHTML =
        `₹ ${data.balance}`;
		document.getElementById("status").innerHTML =
		    data.status;
}

function logout() {

    localStorage.clear();

    window.location.href = "index.html";
}

loadDashboard();
async function depositMoney() {

    let acc = JSON.parse(localStorage.getItem("accNo"));

    let amount = document.getElementById("depositAmount").value;

    let message = document.getElementById("depositMessage");

    let response = await fetch(
        `${BASE_URL}/deposit/${acc}/${amount}`,
        {
            method : "PUT"
        }
    );

    let result = await response.text();

    message.innerHTML = result;

    loadDashboard();
}
async function loadChart() {

    let accNo =
        JSON.parse(localStorage.getItem("accNo"));

    let response = await fetch(
        `${BASE_URL}/transactions/${accNo}`
    );

    let data = await response.json();

    let deposit = 0;
    let withdraw = 0;

    data.forEach(txn => {

        if(txn.type === "DEPOSIT") {

            deposit += txn.amount;
        }

        if(txn.type === "WITHDRAW") {

            withdraw += txn.amount;
        }
    });

    new Chart(
        document.getElementById("bankChart"),
        {
            type: "bar",

            data: {

                labels: [
                    "Deposits",
                    "Withdraws"
                ],

                datasets: [{

                    label: "Amount",

                    data: [
                        deposit,
                        withdraw
                    ],

                    backgroundColor: [
                        "#22c55e",
                        "#ef4444"
                    ],

                    borderRadius: 10
                }]
            }
        }
    );
}

loadChart();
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
function toggleTheme(){

    document.body.classList.toggle("light-mode");

    let btn =
        document.getElementById("themeBtn");

    if(document.body.classList.contains("light-mode")){

        btn.innerHTML = "☀️ Light Mode";
    }

    else{

        btn.innerHTML = "🌙 Dark Mode";
    }
}