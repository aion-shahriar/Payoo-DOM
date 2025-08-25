


function getInputValueById(id) {
    const value=document.getElementById(id).value;
    const convertedValue=Number(value);
    return convertedValue;
}


function getInnerTextById(id) {
    const value=document.getElementById(id).innerText;
    const convertedValue=Number(value);
    return convertedValue;
}

function setInnerTextByIdandValue(id, value) {
    const convertedValue=Number(value);
    document.getElementById(id).innerText=convertedValue;
}

function handleToggle(id,status) {
    document.getElementById(id).style.display=status;
}


function getCurrentDateTime() {
    let now=new Date();

    let options = {
        day: "numeric",
        month: "long",
        year: "numeric",
        hour: "numeric",
        minute: "numeric",
        hour12: true
    };

    return now.toLocaleString("en-US", options)
}