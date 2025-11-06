const quotes = [
    { text: "The only way to do great work is to love what you do.", author: "Steve Jobs" },
    { text: "Innovation distinguishes between a leader and a follower.", author: "Steve Jobs" },
    { text: "Life is what happens to you while you're busy making other plans.", author: "John Lennon" },
    { text: "The future belongs to those who believe in the beauty of their dreams.", author: "Eleanor Roosevelt" },
    { text: "It is during our darkest moments that we must focus to see the light.", author: "Aristotle" },
    { text: "The only impossible journey is the one you never begin.", author: "Tony Robbins" },
    { text: "In the middle of difficulty lies opportunity.", author: "Albert Einstein" },
    { text: "The way to get started is to quit talking and begin doing.", author: "Walt Disney" },
    { text: "Don't let yesterday take up too much of today.", author: "Will Rogers" },
    { text: "You learn more from failure than from success.", author: "Unknown" },
    { text: "If you are working on something exciting that you really care about, you don't have to be pushed. The vision pulls you.", author: "Steve Jobs" },
    { text: "People who are crazy enough to think they can change the world, are the ones who do.", author: "Rob Siltanen" }
];

const randomWords = [
    "Serendipity", "Mellifluous", "Ephemeral", "Quintessential", "Luminous",
    "Ethereal", "Resilient", "Eloquent", "Vibrant", "Mystical",
    "Harmonious", "Radiant", "Enigmatic", "Majestic", "Whimsical",
    "Pristine", "Transcendent", "Effervescent", "Sublime", "Magnificent",
    "Zenith", "Nebula", "Cascade", "Aurora", "Cosmic",
    "Prism", "Vortex", "Nebula", "Stellar", "Quantum"
];

function generateColor() {
    const randomColor = '#' + Math.floor(Math.random() * 16777215).toString(16).padStart(6, '0');
    const colorDisplay = document.getElementById('colorDisplay');
    const colorCode = document.getElementById('colorCode');
    
    colorDisplay.style.background = randomColor;
    colorCode.textContent = randomColor.toUpperCase();
    
    // Add animation
    colorDisplay.style.transform = 'scale(1.1)';
    setTimeout(() => {
        colorDisplay.style.transform = 'scale(1)';
    }, 200);
}

function generateNumber() {
    const min = parseInt(document.getElementById('minNum').value) || 1;
    const max = parseInt(document.getElementById('maxNum').value) || 100;
    const minVal = Math.min(min, max);
    const maxVal = Math.max(min, max);
    
    const randomNum = Math.floor(Math.random() * (maxVal - minVal + 1)) + minVal;
    const numberDisplay = document.getElementById('numberDisplay');
    
    numberDisplay.style.transform = 'scale(1.2)';
    numberDisplay.style.opacity = '0.5';
    
    setTimeout(() => {
        numberDisplay.textContent = randomNum;
        numberDisplay.style.transform = 'scale(1)';
        numberDisplay.style.opacity = '1';
    }, 150);
}

function generateQuote() {
    const randomQuote = quotes[Math.floor(Math.random() * quotes.length)];
    const quoteText = document.getElementById('quoteText');
    const quoteAuthor = document.getElementById('quoteAuthor');
    
    quoteText.style.opacity = '0';
    quoteAuthor.style.opacity = '0';
    
    setTimeout(() => {
        quoteText.textContent = `"${randomQuote.text}"`;
        quoteAuthor.textContent = `— ${randomQuote.author}`;
        quoteText.style.opacity = '1';
        quoteAuthor.style.opacity = '1';
    }, 200);
}

function generateWord() {
    const randomWord = randomWords[Math.floor(Math.random() * randomWords.length)];
    const wordDisplay = document.getElementById('wordDisplay');
    
    wordDisplay.style.transform = 'rotate(360deg) scale(0)';
    
    setTimeout(() => {
        wordDisplay.textContent = randomWord;
        wordDisplay.style.transform = 'rotate(0deg) scale(1)';
    }, 300);
}

function generateAll() {
    generateColor();
    setTimeout(() => generateNumber(), 100);
    setTimeout(() => generateQuote(), 200);
    setTimeout(() => generateWord(), 300);
}

// Initialize with random values
window.addEventListener('load', () => {
    generateAll();
});


