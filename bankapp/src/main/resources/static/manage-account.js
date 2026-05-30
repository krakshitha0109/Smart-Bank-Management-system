const BASE_URL = "http://localhost:8081/account";

async function blockAccount() {

    let accNo =
        document.getElementById("accNo").value;

    let response = await fetch(
        `${BASE_URL}/block/${accNo}`,
        {
            method:"PUT"
        }
    );

    let result = await response.text();

    showMessage(result);
}

async function activateAccount() {

    let accNo =
        document.getElementById("accNo").value;

    let response = await fetch(
        `${BASE_URL}/activate/${accNo}`,
        {
            method:"PUT"
        }
    );

    let result = await response.text();

    showMessage(result);
}

async function closeAccount() {

    let accNo =
        document.getElementById("accNo").value;

    let response = await fetch(
        `${BASE_URL}/close/${accNo}`,
        {
            method:"PUT"
        }
    );

    let result = await response.text();

    showMessage(result);
}

function showMessage(msg){

    let message =
        document.getElementById("message");

    message.innerHTML = msg;

    if(msg.includes("✅"))
        message.style.color = "lightgreen";

    else
        message.style.color = "red";
}

function logout(){

    localStorage.clear();

    window.location.href = "index.html";
}