


const cashOutForm=document.getElementById("cash-out-form");
const cashOutBtn=document.getElementById("cashout-btn");


cashOutBtn.addEventListener("click",
    function(event) {

        event.preventDefault();

        const accountNumber=document.getElementById("cashout-account-number").value;
        const pin=getInputValueById("cashout-pin");
        const amount=getInputValueById("cashout-amount");
        const mainBalance=getInnerTextById("main-balance");


        if(amount>mainBalance) {
            alert("Invalid Amount");
            return;
        }

        if (pin === 1234) {

            const difference = mainBalance - amount;
            setInnerTextByIdandValue("main-balance", difference);
        



            const container=document.getElementById("transaction-container")

            const div=document.createElement("div");
            div.classList.add("bg-red-400")
            div.classList.add("p-4")
            div.classList.add("border-b")
            div.innerHTML=`
                <h1> Cashed Out </h1>
                <h3> Amount : ${amount} </h3>
                <p> Time: ${getCurrentDateTime()} </p>
            `
            container.appendChild(div);

            alert("Cash Out successful");
            cashOutForm.reset();

        } 
        else {
            console.log("Incorrect PIN");
            alert("Incorrect PIN");
        }


    
});