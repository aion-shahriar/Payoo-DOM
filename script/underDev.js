


const payBill=document.getElementById("payBill");

const transferMoney=document.getElementById("transferMoney");

const getBonus=document.getElementById("getBonus");


const elements = [payBill, transferMoney, getBonus];

elements.forEach(element => {
    element.addEventListener("click", function() {
        window.location.href = "./underDev.html";
    });
});




