



document.getElementById("cashout").style.display="none";
document.getElementById("addmoney").style.display="block";
document.getElementById("transaction-history").style.display="none";



document.getElementById("add-money-box").addEventListener("click", 
    function(event) {
        console.log("Add Money Box clicked");
        handleToggle("addmoney", "block");
        handleToggle("cashout", "none");
        handleToggle("transaction-history", "none");
});



document.getElementById("cash-out-box").addEventListener("click",
    function(event) {
        console.log("Cash Out Box clicked");
        handleToggle("addmoney", "none");
        handleToggle("cashout", "block");
        handleToggle("transaction-history", "none");
});


