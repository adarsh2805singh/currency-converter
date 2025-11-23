const Base_URl="https://2024-03-06.currency-api.pages.dev/v1/currencies/usd.json";

const dropdown=document.querySelectorAll(".dropdown select");



for(let select of dropdown){
    for(code in countryList){
        let newOption=document.createElement("option");
        newOption.value=code;
        newOption.innerText=code;
        if(select.name=="from" && code=="USD"){
            newOption.selected=true;
        }
        if(select.name=="to" && code=="INR"){
            newOption.selected=true;
        }
        select.append(newOption);
    }
    select.addEventListener("change",e=>{
        updateFlag(e.target);
    });
}

const updateFlag =(element) =>{
    let code=element.value;
    let countryCode=countryList[code];
    let newSrc=`https://flagsapi.com/${countryCode}/flat/64.png`;
    let img=element.parentElement.querySelector("img");
    img.src=newSrc;

};