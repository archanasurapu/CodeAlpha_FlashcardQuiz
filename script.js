let cards = [
  { question: "What is HTML?", answer: "HyperText Markup Language — used to structure web pages" },
  { question: "What is CSS?", answer: "Cascading Style Sheets — used to style and layout web pages" },
  { question: "What is JavaScript?", answer: "A programming language that makes web pages interactive" },
  { question: "What is a variable?", answer: "A container that stores data values" },
  { question: "What is a function?", answer: "A reusable block of code that performs a specific task" },
  { question: "What is GitHub?", answer: "A platform for hosting and sharing code using Git version control" },
  { question: "What is an API?", answer: "Application Programming Interface — allows two apps to communicate" },
  { question: "What is a loop?", answer: "A programming concept that repeats a block of code multiple times" },
  { question: "What is an array?", answer: "A data structure that stores multiple values in a single variable" },
  { question: "What is DOM?", answer: "Document Object Model — represents the HTML page as a tree structure" },
  { question: "What is responsive design?", answer: "Designing websites that work on all screen sizes and devices" },
  { question: "What is a framework?", answer: "A pre-built collection of code that helps developers build apps faster" },
  { question: "What is React?", answer: "A JavaScript library for building user interfaces" },
  { question: "What is debugging?", answer: "The process of finding and fixing errors in code" },
  { question: "What is a database?", answer: "An organized collection of structured data stored electronically" },
  { question: "What is JSON?", answer: "JavaScript Object Notation — a lightweight data format for storing and transferring data" },
  { question: "What is a boolean?", answer: "A data type that can only be true or false" },
  { question: "What is Git?", answer: "A version control system that tracks changes in code" },
  { question: "What is an object in JavaScript?", answer: "A collection of key-value pairs that represent real-world entities" },
  { question: "What is localStorage?", answer: "A web API that allows storing data in the browser permanently" },
  { question: "What is a class in OOP?", answer: "A blueprint for creating objects with properties and methods" },
  { question: "What is inheritance?", answer: "A concept where a class gets properties and methods from another class" },
  { question: "What is an IDE?", answer: "Integrated Development Environment — software for writing and testing code" },
  { question: "What is Node.js?", answer: "A JavaScript runtime that allows running JS outside the browser" },
  { question: "What is npm?", answer: "Node Package Manager — used to install and manage JavaScript packages" },
  { question: "What is a callback function?", answer: "A function passed as an argument to another function" },
  { question: "What is async/await?", answer: "A way to handle asynchronous operations in JavaScript more cleanly" },
  { question: "What is a promise in JavaScript?", answer: "An object representing the eventual completion or failure of an async operation" },
  { question: "What is flexbox?", answer: "A CSS layout model that arranges elements in rows or columns easily" },
  { question: "What is a media query?", answer: "A CSS technique to apply styles based on screen size or device type" },
  { question: "What is a REST API?", answer: "An API that uses HTTP methods like GET, POST, PUT, DELETE to communicate" },
  { question: "What is a server?", answer: "A computer or program that provides data or services to other computers" },
  { question: "What is frontend development?", answer: "Building the visual and interactive parts of a website that users see" },
  { question: "What is backend development?", answer: "Building the server, database, and logic behind a website" },
  { question: "What is full stack development?", answer: "Development that covers both frontend and backend of an application" },
  { question: "What is a bug?", answer: "An error or flaw in a program that causes unexpected behavior" },
  { question: "What is an event listener?", answer: "A function that waits for a specific event to occur on an element" },
  { question: "What is the difference between == and ===?", answer: "== checks value only, === checks both value and data type" },
  { question: "What is a null value?", answer: "An intentional absence of any object value" },
  { question: "What is undefined in JavaScript?", answer: "A variable that has been declared but not assigned a value" },
  { question: "What is a string?", answer: "A data type used to represent text in programming" },
  { question: "What is an integer?", answer: "A whole number without a decimal point" },
  { question: "What is recursion?", answer: "A function that calls itself to solve a problem step by step" },
  { question: "What is a constructor?", answer: "A special method used to initialize objects in a class" },
  { question: "What is encapsulation?", answer: "Hiding internal details of a class and exposing only necessary parts" },
  { question: "What is polymorphism?", answer: "The ability of different objects to respond to the same method differently" },
  { question: "What is a module?", answer: "A reusable piece of code that can be imported into other files" },
  { question: "What is TypeScript?", answer: "A superset of JavaScript that adds static typing" },
  { question: "What is a CDN?", answer: "Content Delivery Network — servers that deliver web content faster to users" },
  { question: "What is HTTPS?", answer: "Secure version of HTTP that encrypts data between browser and server" }
];

let currentIndex = 0;
let isFlipped = false;

function updateCard() {
  const card = document.getElementById('card');
  if (isFlipped) { card.classList.remove('flipped'); isFlipped = false; }
  setTimeout(() => {
    document.getElementById('question-text').textContent = cards[currentIndex].question;
    document.getElementById('answer-text').textContent = cards[currentIndex].answer;
    document.getElementById('cardCount').textContent = `Card ${currentIndex + 1} of ${cards.length}`;
    const progress = ((currentIndex + 1) / cards.length) * 100;
    document.getElementById('progressFill').style.width = progress + '%';
  }, 100);
}

function flipCard() {
  const card = document.getElementById('card');
  isFlipped = !isFlipped;
  card.classList.toggle('flipped');
}

function nextCard() {
  currentIndex = (currentIndex + 1) % cards.length;
  updateCard();
}

function prevCard() {
  currentIndex = (currentIndex - 1 + cards.length) % cards.length;
  updateCard();
}

function toggleForm() {
  const form = document.getElementById('formBox');
  form.classList.toggle('active');
}

function addCard() {
  const q = document.getElementById('newQuestion').value.trim();
  const a = document.getElementById('newAnswer').value.trim();
  if (!q || !a) { alert('Please fill both fields!'); return; }
  cards.push({ question: q, answer: a });
  currentIndex = cards.length - 1;
  document.getElementById('newQuestion').value = '';
  document.getElementById('newAnswer').value = '';
  toggleForm();
  updateCard();
}

function deleteCard() {
  if (cards.length === 1) { alert('At least one card is required!'); return; }
  cards.splice(currentIndex, 1);
  if (currentIndex >= cards.length) currentIndex = cards.length - 1;
  updateCard();
}

updateCard();
let quizIndex = 0;
let score = 0;

function toggleQuiz() {
  const section = document.getElementById('quizSection');
  section.classList.toggle('active');
  if (section.classList.contains('active')) {
    quizIndex = 0;
    score = 0;
    loadQuiz();
  }
}

function loadQuiz() {
  const shuffled = [...cards].sort(() => Math.random() - 0.5);
  window.quizCards = shuffled;
  document.getElementById('quizQuestion').textContent = shuffled[quizIndex].question;
  document.getElementById('quizInput').value = '';
  document.getElementById('quizResult').textContent = '';
  document.getElementById('quizResult').className = 'quiz-result';
}

function checkAnswer() {
  const userAnswer = document.getElementById('quizInput').value.trim().toLowerCase();
  const correctAnswer = window.quizCards[quizIndex].answer.toLowerCase();
  const result = document.getElementById('quizResult');

  if (!userAnswer) { alert('Please type an answer!'); return; }

  if (correctAnswer.includes(userAnswer) || userAnswer.includes(userAnswer.split(' ')[0])) {
    result.textContent = '✅ Correct! Well done!';
    result.className = 'quiz-result correct';
    score++;
  } else {
    result.textContent = `❌ Wrong! Correct answer: ${window.quizCards[quizIndex].answer}`;
    result.className = 'quiz-result wrong';
  }
}

function nextQuiz() {
  quizIndex++;
  if (quizIndex >= window.quizCards.length) {
    document.getElementById('quizQuestion').textContent = `🎉 Quiz Complete! Score: ${score}/${window.quizCards.length}`;
    document.getElementById('quizInput').style.display = 'none';
    document.getElementById('quizResult').textContent = '';
    return;
  }
  document.getElementById('quizQuestion').textContent = window.quizCards[quizIndex].question;
  document.getElementById('quizInput').value = '';
  document.getElementById('quizResult').textContent = '';
  document.getElementById('quizResult').className = 'quiz-result';
}
function editCard() {
  const editBox = document.getElementById('editBox');
  editBox.classList.toggle('active');
  document.getElementById('editQuestion').value = cards[currentIndex].question;
  document.getElementById('editAnswer').value = cards[currentIndex].answer;
}

function saveEdit() {
  const q = document.getElementById('editQuestion').value.trim();
  const a = document.getElementById('editAnswer').value.trim();
  if (!q || !a) { alert('Please fill both fields!'); return; }
  cards[currentIndex].question = q;
  cards[currentIndex].answer = a;
  closeEdit();
  updateCard();
}

function closeEdit() {
  document.getElementById('editBox').classList.remove('active');
}