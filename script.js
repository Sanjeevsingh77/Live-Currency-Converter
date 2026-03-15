async function convertCurrency(){

let amount = document.getElementById("amount").value
let fromCurrency = document.getElementById("fromCurrency").value
let toCurrency = document.getElementById("toCurrency").value

if(amount === ""){
alert("Please enter amount")
return
}

let url = `https://open.er-api.com/v6/latest/${fromCurrency}`

try{

let response = await fetch(url)
let data = await response.json()

let rate = data.rates[toCurrency]

let convertedAmount = amount * rate

document.getElementById("result").innerText =
amount + " " + fromCurrency + " = " + convertedAmount.toFixed(2) + " " + toCurrency

}
catch(error){
document.getElementById("result").innerText = "Error fetching exchange rates"
}

}