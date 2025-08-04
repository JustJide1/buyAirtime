let yourProvider = "";
let yourAmount = 0;

let pinGenerator = Math.ceil(Math.random() * 999999999999) + 999999999;

let providerArr = [];

function selectProvider(provider) {
  // providerArr = [];
  cardDisplay.value = "";
  yourProvider = provider;
  console.log(yourProvider);
  loadCard.value = "";
  yourAmount = "";

  // providerArr.push(yourProvider);
  console.log(providerArr);
}

function selectAmount(amount) {
  yourAmount = amount;
  console.log(yourAmount);
  // providerArr.push(yourAmount);
  console.log(providerArr);
  // console.log(providerArr.includes("mtn"));
  // console.log(providerArr.includes("50"));
  // console.log(yourProvider);
  // console.log(yourAmount);
}

// console.log(providerArr);

function generatePin() {
  let classCode = document.querySelector(".classCode");
  let tableBody = document.querySelector(".tableBody");
  // console.log(yourAmount);
  // console.log(yourProvider);
  let pinGenerator = Math.ceil(Math.random() * 999999999999) + 9999999999;
  cardDisplay.value = pinGenerator;
  console.log(pinGenerator);

  let serviceObj = {
    userProvider: yourProvider,
    userAmount: yourAmount,
    userPin: pinGenerator,
    userUsed: "true",
  };
  providerArr.push(serviceObj);

  if (!yourAmount || !yourProvider) {
    alert("please an amount and a provider");
  } else {
    cardDisplay.value = pinGenerator;
    classCode.innerHTML = ` <p>${pinGenerator}</p>
        <p>This is your code for N${yourAmount} ${yourProvider} card</p>`;
    tableBody.innerHTML = "";
    for (let i = 0; i < providerArr.length; i++) {
      const element = providerArr[i];
      tableBody.innerHTML += `
    <tr>
       <td>${i + 1}</td>
       <td>${element.userProvider}</td>
       <td>${element.userAmount}</td>
       <td>${element.userUsed}</td>
       <td>${element.userPin}</td>
     </tr>
    `;
    }
  }

  // console.log(providerArr);

  loadCard.value = `${cardDisplay.value}`;
  console.log(providerArr);
}

function loadPin() {
  loadCard.value = `${cardDisplay.value}`;
  alert("Successfully Loaded");
}
