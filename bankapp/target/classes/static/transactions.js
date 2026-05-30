const BASE_URL = "http://localhost:8081/account";

async function loadTransactions() {

    let accNo =
        localStorage.getItem("accNo");

    let response = await fetch(
        `${BASE_URL}/transactions/${accNo}`
    );

    let data = await response.json();

    let body =
        document.getElementById("txnBody");

    let filter =
        document.getElementById("typeFilter").value;

    body.innerHTML = "";

    data.forEach(txn => {

        if(filter !== "ALL" &&
           txn.type !== filter) {
            return;
        }

        body.innerHTML += `

        <tr>
            <td>${txn.id}</td>
            <td>${txn.name}</td>
            <td>${txn.type}</td>
            <td>₹ ${txn.amount}</td>
            <td>${txn.date}</td>
        </tr>

        `;
    });
}

loadTransactions();
async function downloadPDF() {

    const { jsPDF } = window.jspdf;

    let doc = new jsPDF();

    let accNo =
        localStorage.getItem("accNo");

    let response = await fetch(
        `${BASE_URL}/transactions/${accNo}`
    );

    let data = await response.json();

    // Title
    doc.setFontSize(22);
    doc.setTextColor(0, 102, 204);

    doc.text(
        "SMART BANK",
        75,
        20
    );

    doc.setFontSize(16);

    doc.text(
        "Transaction Statement",
        75,
        30
    );

    // Account Info
    doc.setFontSize(12);
    doc.setTextColor(0,0,0);
    
	const name=data[0].name;
    doc.text(
        `Account Number : ${accNo}`,
        20,
        50
    );
	
	
	doc.text(
	        `Account Holder : ${name}`,
	        20,
	        60
	    );

    doc.text(
        `Generated On : ${new Date().toLocaleString()}`,
        20,
        70
    );

    // Table Header
    let y = 80;

    doc.setFillColor(0, 102, 204);

    doc.rect(15, y-8, 180, 10, "F");

    doc.setTextColor(255,255,255);

    doc.text("ID", 20, y);

    doc.text("TYPE", 50, y);

    doc.text("AMOUNT", 95, y);

    doc.text("DATE", 140, y);

    y += 12;

    // Table Data
    doc.setTextColor(0,0,0);

    data.forEach(txn => {

        doc.text(
            String(txn.id),
            20,
            y
        );

        doc.text(
            txn.type,
            50,
            y
        );

        doc.text(
            `₹ ${txn.amount}`,
            95,
            y
        );

        doc.text(
            txn.date.substring(0,19),
            125,
            y
        );

        y += 10;

        // New page if needed
        if(y > 270) {

            doc.addPage();

            y = 20;
        }
    });

    // Footer
    doc.setFontSize(10);

    doc.setTextColor(120);

    doc.text(
        "Thank you for banking with Smart Bank",
        55,
        290
    );

    doc.save("SmartBankStatement.pdf");
}