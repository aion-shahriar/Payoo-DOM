

const addMoneyBtn=document.getElementById("add-money-btn");
const cashInform=document.getElementById("add-money-form")

addMoneyBtn.addEventListener("click",
function(event) {
    event.preventDefault(); // Prevent default form submission



    const accountNumber=document.getElementById("account-number").value;

    const amount=getInputValueById("amount");
    const pinNumber=getInputValueById("pin-number"); 

    const mainBalance=getInnerTextById("main-balance");

    const selectedBank=document.getElementById("allBank").value;
    console.log(selectedBank)



    if(amount<=0) {
        alert("Please enter a positive amount");
        return;
    }
    console.log(selectedBank)

    if(selectedBank!='Bkash' && selectedBank!='Nagad' && selectedBank!='Rocket') {
        alert("Select a Bank")
        return;
    }
    
  

    if (accountNumber.length === 11) {
        if (pinNumber === 1234) {
            
            

            const sum=mainBalance+amount;
            setInnerTextByIdandValue("main-balance", sum);


            const container=document.getElementById("transaction-container")

            const div=document.createElement("div");
            div.classList.add("bg-green-400");
            div.classList.add("p-4");
            div.classList.add("border-b");
            div.innerHTML=`
                <h1> Added Money from ${selectedBank} </h1>
                <h3> Amount : ${amount} </h3>
                <p> Account number: ${accountNumber} </p>
                <p> Time: ${getCurrentDateTime()} </p>
            `
            container.appendChild(div);

            cashInform.reset()
            alert("Add Money successful");

        } 
        else {
            alert("Incorrect PIN");
        }
    } 
    else {
        alert("Incorrect Account Number");
    }
});