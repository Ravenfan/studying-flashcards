const spanishFlashcards = [
  {
    term: "Cabaña",
    options: ["Cabin", "Car", "House", "Hotel", "Tent"],
    answer: "Cabin",
    hint: "Small wooden house",
  },
  {
    term: "Habitación",
    options: ["Bedroom", "Bathroom", "Kitchen", "Garden", "Living room"],
    answer: "Bedroom",
    hint: "Where you sleep",
  },
  {
    term: "Cuarto",
    options: ["Room", "Street", "Chair", "Dog", "Hall"],
    answer: "Room",
    hint: "Can also mean bedroom",
  },
  {
    term: "Piso",
    options: ["Floor/Apartment", "Book", "Shirt", "Tree", "Ground"],
    answer: "Floor/Apartment",
    hint: "Can also mean apartment in Spain or ground",
  },
];

const englishFlashcards = [
  {
    term: "abstemious",
    options: ["not self-indulgent", "greedy", "lazy", "funny", "tired"],
    answer: "not self-indulgent",
    hint: "Moderate in eating/drinking",
  },
  {
    term: "bemused",
    options: ["confused", "angry", "excited", "happy", "sad"],
    answer: "confused",
    hint: "Perplexed or bewildered",
  },
  {
    term: "benighted",
    options: ["ignorant", "wise", "friendly", "curious", "brave"],
    answer: "ignorant",
    hint: "In a state of moral or intellectual darkness",
  },
  {
    term: "dogmatic",
    options: ["stubbornly opinionated", "flexible", "shy", "happy", "excited"],
    answer: "stubbornly opinionated",
    hint: "Expressing opinions as if they were facts",
  },
];

function createFlashcard(card, container) {
  const cardDiv = document.createElement("div");
  cardDiv.className = "flashcard";

  const termDiv = document.createElement("div");
  termDiv.className = "term";
  termDiv.textContent = card.term;
  cardDiv.appendChild(termDiv);

  const optionsDiv = document.createElement("div");
  optionsDiv.className = "options";

  const shuffledOptions = card.options.sort(() => Math.random() - 0.5);
  shuffledOptions.forEach((opt) => {
    const btn = document.createElement("button");
    btn.textContent = opt;
    btn.onclick = () => {
      const answerDiv = cardDiv.querySelector(".answer");
      if (opt === card.answer) {
        answerDiv.textContent = `Correct! ${card.hint}`;
        answerDiv.className = "answer correct";
      } else {
        answerDiv.textContent = `Wrong! Correct answer: ${card.answer}. Hint: ${card.hint}`;
        answerDiv.className = "answer incorrect";
      }
    };
    optionsDiv.appendChild(btn);
  });

  cardDiv.appendChild(optionsDiv);

  const answerDiv = document.createElement("div");
  answerDiv.className = "answer";
  cardDiv.appendChild(answerDiv);

  container.appendChild(cardDiv);
}

// Load Spanish
const spanishContainer = document.getElementById("spanish-container");
spanishFlashcards.forEach((card) => createFlashcard(card, spanishContainer));

// Load English
const englishContainer = document.getElementById("english-container");
englishFlashcards.forEach((card) => createFlashcard(card, englishContainer));

// CSV upload
const uploadBtn = document.getElementById("uploadBtn");
const csvInput = document.getElementById("csvInput");

uploadBtn.onclick = () => csvInput.click();

csvInput.addEventListener("change", (event) => {
  const file = event.target.files[0];
  const reader = new FileReader();
  reader.onload = (e) => {
    const lines = e.target.result.split("\n");
    lines.forEach((line) => {
      const [term, answer] = line.split(",");
      const section = prompt(
        `Should "${term}" go in Spanish or English?`
      ).toLowerCase();
      const newCard = { term, options: [answer], answer, hint: "" };
      if (section === "spanish") createFlashcard(newCard, spanishContainer);
      else if (section === "english")
        createFlashcard(newCard, englishContainer);
    });
  };
  reader.readAsText(file);
});
