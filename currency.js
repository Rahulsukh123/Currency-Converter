const base_url = "https://cdn.jsdelivr.net/gh/fawazahmed0/currency-api@1/latest/currencies";

const dropDwns = document.querySelectorAll(".dropDwn select");
const btn= document.querySelector(" form button");
const fromCurr=document.querySelector(".from select");
const toCurr=document.querySelector(".to select");
const msg= document.querySelector(".msg");

for (let select of dropDwns) {
    for (currCode in countryList) {
        let newOpt = document.createElement("option");
        newOpt.innerText = currCode;
        newOpt.value = currCode;
        if (select.name === "from" && currCode === "USD") {
            newOpt.selected = "selected";
        } else if (select.name === "To" && currCode === "INR") {
            newOpt.selected = "selected";
        }
        select.append(newOpt);

    }
    select.addEventListener("change",(evt) =>{
        uptFlag(EventTarget);
    })
}

// const uptFlag= (element) =>{
//   let currCode=element.value;
//   let countryCode=countryList[currCode];
//   let newSrc= `https://flagsapi.com/${countryCode}/flat/64.png`;
//   let img = element.parentElement.querySelector("img");
//   img.src=newSrc;
// }

const uptFlag = (element) => {
    let currCode = element.value;
    let countryCode = countryList[currCode];
    let newSrc = `https://flagsapi.com/${countryCode}/flat/64.png`;
    let img = element.parentElement.querySelector("img");
    img.src = newSrc;
  };



  btn.addEventListener("click",async (evt) =>{
       evt.preventDefault();
    let amt= document.querySelector(".amount input");
    let amtValue=amt.value;
   
     if(amtValue==="" || amtValue<1){
        amtValue=1;
        amt.value=1;
     }
    //   console.log(fromCurr.value,toCurr.value)
    //  const URL =`${base_url}/${fromCurr.value.toLowerCase}/${toCurr.value.toLowerCase}.json`;
    const URL = `${base_url}/${fromCurr.value.toLowerCase()}/${toCurr.value.toLowerCase()}.json`;
     let response= await fetch(URL);
     console.log(response);
     let data=await response.json();
     let rate=data[toCurr.value.toLowerCase()];

     let finalAmt= amtValue*rate;
     msg.innerText=`${amtValue}${fromCurr.value} = ${finalAmt} ${toCurr.value}`;
  });
