const BASE_URL =
    "http://localhost:8081/account";

async function resetPin() {

    let accNo =
        document.getElementById("accNo").value;

    let name =
        document.getElementById("name").value;

    let newPin =
        document.getElementById("newPin").value;

    let response = await fetch(
        `${BASE_URL}/reset-pin/${accNo}/${name}/${newPin}`,
        {
            method: "PUT"
        }
    );

    let result =
        await response.text();

    document.getElementById("msg").innerHTML =
        result;

    if(result.includes("Successfully")) {

        setTimeout(() => {

            window.location.href =
                "index.html";

        }, 2000);
    }
}