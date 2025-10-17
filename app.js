const BASE_URL =  "http://data.fixer.io/api/latest?access_key=fdcce938231f189955d5e8df4b22ba95";

let dropdowns = document.querySelectorAll(".dropdown select");
const btn = document.querySelector("form button");
let fromCurr = document.querySelector(".from select");
let toCurr = document.querySelector(".to select");

updateExRate = async () => {
    let amount = document.querySelector(".amount input");
    let amtval = amount.value;
    if (amtval === "" || amtval < 1){
        amount = "1";
        amtval = 1;
    }
    console.log(amtval);

    const URL = `${BASE_URL}`;
    let response = await fetch(URL);
    let data = await response.json();
    let fromRate = data.rates[fromCurr.value];
    let toRate = data.rates[toCurr.value];
    let convertedRate = (amtval/fromRate)*toRate;
    let msg = document.querySelector(".msg");
    msg.innerText = `${amtval} ${fromCurr.value} = ${convertedRate} ${toCurr.value}`;
}

for (let select of dropdowns){
    for (currCode in countryList){
        let newOption = document.createElement("option");
        if(select.name==="from" && currCode==="USD"){
            newOption.selected = "selected";
        }
        if(select.name==="to" && currCode==="INR"){
            newOption.selected = "selected";
        }
        newOption.innerText = currCode;
        newOption.value = currCode;
        select.append(newOption);
    }

    select.addEventListener("change",(evt) => {
        updateFlag(evt.target);
    });
}

updateFlag = (element) => {
    let currCode = element.value;
    let countryCode = countryList[currCode];
    newSrc = `https://flagsapi.com/${countryCode}/flat/64.png`;
    let img = element.parentElement.querySelector("img");
    img.src = newSrc;
}

btn.addEventListener("click", async(evt) => {
    evt.preventDefault();
    updateExRate();
});

window.addEventListener("load", ()=>{
    updateExRate();
});