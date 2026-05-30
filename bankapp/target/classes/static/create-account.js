const BASE_URL = "http://localhost:8081/account";

async function createAccount() {

    let account = {

        accountNumber:
            document.getElementById("accNo").value,

        name:
            document.getElementById("name").value,

        pin:
            document.getElementById("pin").value,

        balance:
            document.getElementById("balance").value,

        status: "ACTIVE"
    };

    let message =
        document.getElementById("message");

    try {

        let response = await fetch(
            `${BASE_URL}/create`,
            {
                method: "POST",

                headers: {
                    "Content-Type":
                    "application/json"
                },

                body: JSON.stringify(account)
            }
        );

        let result = await response.text();

        message.innerHTML = result;

        message.style.color = "lightgreen";

        document.getElementById("accNo").value = "";
        document.getElementById("name").value = "";
        document.getElementById("pin").value = "";
        document.getElementById("balance").value = "";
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