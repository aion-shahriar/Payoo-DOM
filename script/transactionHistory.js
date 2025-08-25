


document.getElementById("transaction-box").addEventListener("click",
    function(event) {

    event.preventDefault();

    console.log("transaction history clicked");


    handleToggle("addmoney", "none");
    handleToggle("cashout", "none");
    handleToggle("transaction-history", "block");

    });