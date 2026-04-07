const memories = [
    "Our first date when I got home from taking my entrance exam at TUP.",
    "The time we went to festival mall for our first monthsary and we ate at Mang Inasal.",
    "I still remember how happy you were while walking to Dr Santos station on the way to Baclaran church.",
    "And for my most favorite memory is every passing day with you."
];

function revealMemory() {
    // This picks a random number based on the length of your list
    const randomIndex = Math.floor(Math.random() * memories.length);
    
    // This targets the <p> tag in your HTML and changes the text
    document.getElementById('message').innerText = memories[randomIndex];
}