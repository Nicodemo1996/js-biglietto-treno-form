document.getElementById('ticketForm').addEventListener('submit', function (e) {
  e.preventDefault();

  const nome = document.getElementById('nome').value;
  const km = parseFloat(document.getElementById('km').value);
  const eta = document.getElementById('eta').value;

  const prezzoBase = km * 0.21;
  let prezzoFinale = prezzoBase;

  if (eta === "minorenne") {
    prezzoFinale *= 0.8; // sconto 20%
  } else if (eta === "over65") {
    prezzoFinale *= 0.6; // sconto 40%
  }

  // Mostriamo il risultato in pagina con due decimali
  const resultDiv = document.getElementById('result');
  resultDiv.textContent = `Ciao ${nome}, il prezzo del tuo biglietto è €${prezzoFinale.toFixed(2)}`;
});