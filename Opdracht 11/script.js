// Hier maken we de variabelen aan voor budget en product
let budget = 100;
let product = 60;

// Haal het element op budget op uit het HTML document
let resultaat = document.getElementById("budget"); 

if (budget >= product){ 
   resultaat.innerHTML = "U heeft genoeg geld"; 
   resultaat.style.color = "green"; 
}

else{
   resultaat.innerHTML = "Helaas, U heeft niet genoeg geld"; 
   resultaat.style = "red"; 
}