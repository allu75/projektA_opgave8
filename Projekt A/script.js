// Liste af byer med hints
const byer = [
    { bynavn: "Paris", hints: ["Den kaldes ofte 'Lysets by'", "Her finder du Eiffeltårnet", "Frankrigs hovedstad"] },
    { bynavn: "London", hints: ["Her kan du se Big Ben", "Floden Thames løber igennem byen", "Storbritanniens hovedstad"] },
    { bynavn: "Rom", hints: ["Her ligger Colosseum", "En by med Vatikanstaten", "Italiens hovedstad"] }
];

// DOM-elementer
const hintDisplay = document.getElementById("hint");
const guessInput = document.getElementById("gæt");
const feedbackDisplay = document.getElementById("result");
const guessButton = document.getElementById("gætKnappen");
const hintButton = document.getElementById("hintKnappen");
const tryAgainButton = document.getElementById("prøvIgenKnappen");

// Vælg en tilfældig by (uden at gentage samme som sidst)
let sidsteBy = null;
function vælgTilfældigBy() {
    let nyBy;
    do {
        nyBy = byer[Math.floor(Math.random() * byer.length)];
    } while (byer.length > 1 && nyBy === sidsteBy);
    sidsteBy = nyBy;
    nyBy.hints = [...nyBy.hints]; // kopi af hints
    return nyBy;
}

// Spillets state
let by = vælgTilfældigBy();
let brugteHints = 0;

// Enter-tast på input
guessInput.addEventListener("keydown", function (e) {
    if (e.key === "Enter") checkGæt();
});

// Knap events
guessButton.addEventListener("click", checkGæt);
hintButton.addEventListener("click", næsteHint);
tryAgainButton.addEventListener("click", prøvIgen);

// Funktioner
function næsteHint() {
    if (by.hints.length > 0) {
        const index = Math.floor(Math.random() * by.hints.length);
        hintDisplay.textContent = by.hints[index];
        by.hints.splice(index, 1);
        brugteHints++;
    } else {
        hintDisplay.textContent = "Der er ikke flere hints!";
    }
}

function checkGæt() {
    const gæt = guessInput.value.trim();
    if (gæt === "") {
        feedbackDisplay.textContent = "Vær venlig at indtaste et bynavn i tekstfeltet!";
        return;
    }
    if (gæt.toLowerCase() === by.bynavn.toLowerCase()) {
        feedbackDisplay.textContent = `Korrekt! Du gættede byen ${by.bynavn} med ${brugteHints} hint(s).`;
    } else {
        feedbackDisplay.textContent = "Forkert gæt, prøv igen!";
    }
}

function prøvIgen() {
    by = vælgTilfældigBy();
    brugteHints = 0;
    guessInput.value = "";
    hintDisplay.textContent = "";
    feedbackDisplay.textContent = "";
}
