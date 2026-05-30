const BASE_URL = "http://localhost:8081/account";

async function loginAccount() {

    let acc = document.getElementById("loginAcc").value;

    let pin = document.getElementById("loginPin").value;

    let message = document.getElementById("message");

    try {

        let response = await fetch(
            `${BASE_URL}/login/${acc}/${pin}`
        );

        let result = await response.text();

        if(result === "SUCCESS") {

            localStorage.setItem("accNo", acc);

            message.innerHTML = "Login Successful";

            message.style.color = "lightgreen";

            setTimeout(() => {

                window.location.href = "dashboard.html";

            }, 1000);

        }
        else {

            message.innerHTML = result;

            message.style.color = "red";
        }

    }
    catch(error) {

        message.innerHTML = "Server Error";

        message.style.color = "red";

        console.log(error);
    }
}
function togglePassword() {

    let pinField =
        document.getElementById("loginPin");

    if(pinField.type === "password") {

        pinField.type = "text";
    }
    else {

        pinField.type = "password";
    }
}