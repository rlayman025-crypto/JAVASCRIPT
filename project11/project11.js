const person = document.querySelector(".person");
const quote = document.querySelector(".quote")
const btn = document.querySelector("#new-quote")
const quotes = [
  {
    quote: "We are what we repeatedly do. Excellence, then, is not an act, but a habit. The small actions you take every day shape the person you become over time.",
    owner: "Aristotle"
  },
  {
    quote: "You have power over your mind, not outside events. Realize this, and you will find strength. In that understanding lies a kind of freedom most people never reach.",
    owner: "Marcus Aurelius"
  },
  {
    quote: "The greatest glory in living lies not in never falling, but in rising every time we fall. True strength is built in moments when no one is watching you struggle.",
    owner: "Nelson Mandela"
  },
  {
    quote: "Do not go where the path may lead, go instead where there is no path and leave a trail. The world remembers those who create, not those who follow blindly.",
    owner: "Ralph Waldo Emerson"
  },
  {
    quote: "It is not death that a man should fear, but he should fear never beginning to live. Too many people exist without ever truly experiencing life deeply.",
    owner: "Marcus Aurelius"
  },
  {
    quote: "Success usually comes to those who are too busy to be looking for it. Focus on building, improving, and learning, and results will follow naturally.",
    owner: "Henry David Thoreau"
  },
  {
    quote: "The only limit to our realization of tomorrow will be our doubts of today. Doubt is often the silent enemy that kills more dreams than failure ever could.",
    owner: "Franklin D. Roosevelt"
  },
  {
    quote: "A man who has committed a mistake and doesn't correct it is committing another mistake. Growth is not about being perfect, but about improving constantly.",
    owner: "Confucius"
  },
  {
    quote: "In three words I can sum up everything I've learned about life: it goes on. No matter how hard things get, time moves forward and so must you.",
    owner: "Robert Frost"
  },
  {
    quote: "He who has a why to live can bear almost any how. When your purpose is strong enough, obstacles become just challenges instead of stopping points.",
    owner: "Friedrich Nietzsche"
  }
];



btn.addEventListener("click" ,function(e) {
    let randomQuote = quotes[Math.floor(Math.random() * quotes.length)];
    quote.innerText = randomQuote.quote
    person.innerText = randomQuote.owner

});

