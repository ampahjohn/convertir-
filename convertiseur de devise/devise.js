function convertCurrency() {
    // Récupère le montant saisi, la devise d'origine et la devise de destination
    const amount = parseFloat(document.getElementById("amount").value);
    const fromCurrency = document.getElementById("from").value;
    const toCurrency = document.getElementById("to").value;

    // Définit les taux de change dans un objet
    const exchangeRates = {
        usd: {
            eur: 0.85,
            cfa: 550
        },
        eur: {
            usd: 1.18,
            cfa: 655
        },
        cfa: {
            usd: 0.0018,
            eur: 0.0015
        }
    };

    // Vérifie si le montant saisi est un nombre
    if (isNaN(amount)) {
        alert("Veuillez entrer un montant valide.");
        return;
    }

    // Vérifie si les devises d'origine et de destination sont les mêmes
    if (fromCurrency === toCurrency) {
        alert("Sélectionnez des devises différentes pour la conversion.");
        return;
    }

    // Vérifie si le taux de change est disponible pour la conversion
    if (!exchangeRates[fromCurrency] || !exchangeRates[fromCurrency][toCurrency]) {
        alert("Taux de change non disponibles pour cette conversion.");
        return;
    }

    // Effectue la conversion et affiche le résultat
    const convertedAmount = amount * exchangeRates[fromCurrency][toCurrency];
    document.getElementById("result").innerHTML = `${amount} ${fromCurrency.toUpperCase()} équivaut à ${convertedAmount.toFixed(2)} ${toCurrency.toUpperCase()}.`;
}
