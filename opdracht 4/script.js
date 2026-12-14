// Stap 1: vraag het geboortejaar aan de gebruiker
let geboortejaar = prompt("In welk jaar ben je geboren?");

// Stap 2: bereken de leeftijd
let leeftijd = 2026 - geboortejaar;

// Stap 3: zoek het <p>-element op via zijn ID
let paragraaf = document.getElementById("leeftijd");

// Stap 4: zet de tekst in het <p>-element
paragraaf.textContent = "Je bent ongeveer " + leeftijd + " jaar oud.";