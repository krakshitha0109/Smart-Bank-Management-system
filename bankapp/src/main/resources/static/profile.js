const BASE_URL = "http://localhost:8081/account";

async function loadProfile() {

    let accNo =
        localStorage.getItem("accNo");

    let response = await fetch(
        `${BASE_URL}/details/${accNo}`
    );

    let data = await response.json();

    document.getElementById("name").innerHTML =
        data.name;

    document.getElementById("custName").innerHTML =
        data.name;
		
		document.getElementById("email").innerHTML =
		    data.email;

    document.getElementById("accNo").innerHTML =
        data.accountNumber;

    document.getElementById("balance").innerHTML =
        data.balance;

    document.getElementById("status").innerHTML =
        data.status;
}

loadProfile();
function showPinBox() {

    document.getElementById("pinSection")
        .style.display = "block";

    document.getElementById("showPinBtn")
        .style.display = "none";
}
async function changePin() {

    let accNo =
        localStorage.getItem("accNo");

    let oldPin =
        document.getElementById("oldPin").value;

    let newPin =
        document.getElementById("newPin").value;

    let response = await fetch(
        `http://localhost:8081/account/change-pin/${accNo}/${oldPin}/${newPin}`,
        {
            method: "PUT"
        }
    );

    let result = await response.text();

    document.getElementById("pinMsg").innerHTML =
        result;
}