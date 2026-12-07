const quotes = [
    {
        text: "Believe you can and you're halfway there.",
        author: "Theodore Roosevelt"
    },
    {
        text: "Dream big and dare to fail.",
        author: "Norman Vaughan"
    },
    {
        text: "The secret of getting ahead is getting started.",
        author: "Mark Twain"
    },
    {
        text: "Great things are done by a series of small things brought together.",
        author: "Vincent van Gogh"
    },
    {
        text: "Success is not final, failure is not fatal.",
        author: "Winston Churchill"
    },
    {
        text: "Your limitation—it's only your imagination.",
        author: "Unknown"
    }
];

const quoteElement = document.getElementById("quote");
const authorElement = document.getElementById("author");
const button = document.getElementById("new-quote");

let lastQuoteIndex = -1;

function generateQuote() {
    let randomIndex;

    do {
        randomIndex = Math.floor(Math.random() * quotes.length);
    } while (randomIndex === lastQuoteIndex);

    lastQuoteIndex = randomIndex;

    quoteElement.textContent =
        '"' + quotes[randomIndex].text + '"';

    authorElement.textContent =
        "- " + quotes[randomIndex].author;
}

button.addEventListener("click", generateQuote);

// Display a random quote when the app opens
generateQuote();
//copy quote
document.getElementById("copy-quote").addEventListener("click", function() {
    const text= quoteElement.textContent + " " + authorElement.textContent;
    navigator.clipboard.writeText(text).then(() =>alert("Quote copied to successfully!")).catch(() => alert("Unable to copy quote."));
});
//share quote
document.getElementById("share-quote").addEventListener("click", function() {
    const text = quoteElement.textContent + " " + authorElement.textContent;
    if (navigator.share) {
        navigator.share({
            title: 'Inspirational Quote',
            text: text
        });
    }else{
        window.open("https://wa.me/?text="+encodeURIComponent(text), "_blank");
    }
});