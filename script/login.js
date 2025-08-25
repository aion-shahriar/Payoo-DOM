const loginBtn=document.getElementById("login-btn")

loginBtn.addEventListener("click", 
function(event) {
    event.preventDefault(); // Prevent default form submission

    const accountNumber= document.getElementById("account-number").value;
    const pinNumber = document.getElementById("pin-number").value;

    if(accountNumber.length===11) {
        if(Number(pinNumber)===1234) {
            window.location.href = "./main.html";
        }
        else {
            alert("Incorrect PIN");
        }
    }
    else {
        alert("Incorrect Account Number");
    }
});