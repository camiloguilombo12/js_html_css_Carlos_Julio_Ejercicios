let nameImput = document.getElementById("name");
let emailImput = document.getElementById("email");
let balanceImput = document.getElementById("initialBalance");

let btnCreate = document.getElementById("btnCreate");

let result = document.getElementById("resultMessage");

let accounts = [];
let accountId = 1;

btnCreate.addEventListener("click", function(){

    let name = nameImput.value;
    let email = emailImput.value;
    let balance = Number(balanceImput.value);

    if(name === "" || email === "" || balanceImput.value === ""){
        result.innerHTML = "<span class='error'>Please complete all fields</span>";
        return;
    }

    let newAccount = {
        id: accountId,
        name: name,
        email: email,
        balance: balance
    }

     nameImput.value = "";
    emailImput.value = "";
    balanceImput.value = "";

    accounts.push(newAccount);
    accountId++;

    displayAccounts();

    result.innerHTML =
    "<span class='success'>Account created successfully</span><br>" +
    "Client: " + name +
    "<br> Balance: $" + balance;
});

let accountNameInput = document.getElementById("accountName");
let amountInput = document.getElementById("amount");

let btnDeposit = document.getElementById("btnDeposit");
let btnWithdraw = document.getElementById("btnWithdraw");
let btnCheck = document.getElementById("btnCheck");


btnDeposit.addEventListener("click", function(){

    let name = accountNameInput.value;
    let amount = Number(amountInput.value);

    if(amount <= 0){
        result.innerHTML = "<span class='error'>Amount must be greater than 0</span>";
        return;
    }

    let account = accounts.find(acc => acc.name === name);

    if(!account){
        result.innerHTML = "<span class='error'>Account not found</span>";
        return;
    }

    account.balance += amount;

    displayAccounts();

    result.innerHTML =
    "<span class='success'>Deposit successful</span><br>" +
    "Account: " + account.name +
    "<br> New Balance: $" + account.balance;

});


btnWithdraw.addEventListener("click", function(){

    let name = accountNameInput.value;
    let amount = Number(amountInput.value);

    if(amount <= 0){
        result.innerHTML = "<span class='error'>Amount must be greater than 0</span>";
        return;
    }

    let account = accounts.find(acc => acc.name === name);

    if(!account){
        result.innerHTML = "<span class='error'>Account not found</span>";
        return;
    }

    if(amount > account.balance){
        result.innerHTML = "<span class='error'>Insufficient funds</span>";
        return;
    }

    account.balance -= amount;

    displayAccounts();

    result.innerHTML =
    "<span class='success'>Withdraw successful</span><br>" +
    "Account: " + account.name +
    "<br> New Balance: $" + account.balance;

});


btnCheck.addEventListener("click", function(){

    let name = accountNameInput.value;

    let account = accounts.find(acc => acc.name === name);

    if(!account){
        result.innerHTML = "<span class='error'>Account not found. Please create an account</span>";
        return;
    }

    result.innerHTML =
    "<span class='success'>Account found</span><br>" +
    "Account: " + account.name +
    "<br> Balance: $" + account.balance;

});


let accountList = document.getElementById("accountList");


function displayAccounts(){

    accountList.innerHTML = "";

    accounts.forEach(function(acc){

        let li = document.createElement("li");

        li.innerText = acc.name + " - $ " + acc.balance;

        accountList.appendChild(li);

    });

}

function showSection(sectionId){

let sections = document.querySelectorAll("section");

sections.forEach(function(sec){

if(sec.id !== "result"){
sec.style.display = "none";
}

});

document.getElementById(sectionId).style.display = "block";

}

showSection("createAccount");