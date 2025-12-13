const questions = [
    {
        question: "How many love letters did Sunil ji write during courtship period? 💌✍️",
        options: ["1 or 2 📝", "It was not required 🙅‍♂️", "Everyday one 📅", "Talk through 🗣️"],
        answer: "It was not required 🙅‍♂️"
    },
    {
        question: "In the first year of marriage, who was the champion of saying sorry? 🙇‍♂️🏆",
        options: ["Sunil ji 🙋‍♂️", "Shobha ji 🙋‍♀️", "Both equally ⚖️", "Sorry was not required only 🚫"],
        answer: "Sunil ji 🙋‍♂️"
    },
    {
        question: "What does Sunil ji like to get cooked when Shobha ji is not in the house? 🍳🏠",
        options: ["Kachori 🥟", "Aalu Vada 🥔", "Idli Sambhar 🍛", "Samosa 😋"],
        answer: "Idli Sambhar 🍛"
    },
    {
        question: "Who gives right advice to Shobha ji to buy jewellery? 💍💎",
        options: ["Sunil ji 🤵", "Palak ji 👩", "Dhadda ji ", "All of the above 👨‍👩‍👧‍👦"],
        answer: "All of the above 👨‍👩‍👧‍👦"
    },
    {
        question: "Which of the qualities best represent the true hospitality of Shobha ji? 🏡🤗",
        options: ["Welcoming guest with warmth ☀️", "Showing love, respect, and care ❤️", "Making comfortable and valued 🛋️", "All of the above ✨"],
        answer: "All of the above ✨"
    },
    {
        question: "When does Shobha ji get most impressed? 🤩✨",
        options: ["When Sunil ji helps 🤝", "When Sunil ji gives her a surprise 🎁", "When Sunil ji is quiet 🤐", "All of the above 💯"],
        answer: "All of the above 💯"
    },
    {
        question: "After 40 years of marriage, what is the most used dialogue? 🗣️⏳",
        options: ["Aji sunte Ho 👂", "Maine to pehle hi bola tha 🔮", "Theek hai tum jite 🏳️", "All of the above 😂"],
        answer: "All of the above 😂"
    },
    {
        question: "On Sundays, under which name is Gokul Vrindavan's Idli Sambhar delivery most often placed at 75 Shivaji Nagar? 🛵🍛",
        options: ["Shobha ji 👵", "Sunil ji 👴", "Shreyas ji 👨", "Palak ji 👩"],
        answer: "Sunil ji 👴"
    }
  ,   {
        question: "According to Sunil ji, what is the formula of a happy married life? 🧪💑",
        options: ["Yes Shobha ✅", "Okay Shobha 👌", "Theek hai Shobha 😌", "U r always right Shobha 👑"],
        answer: "U r always right Shobha"
    },
    {
        question: "Which 'K' series do you like the most? 🇰🤔",
        options: ["Khana kya banega 🥘", "Kapde kya pehenne hai function mein 👗", "Kinko ghar pe bulana hai 🏘️", "Kedar, Kafi, Khamaj raag ki practise kab karni hai 🎼🎤"],
        answer: "Kedar, Kafi, Khamaj raag ki practise kab karni hai"
    }
];

let currentQuestionIndex = 0;

const questionText = document.getElementById('question-text');
const optionsContainer = document.getElementById('options-container');
const resultMessage = document.getElementById('result-message');
const correctAudio = document.getElementById('correct');
const wrongAudio = document.getElementById('wrong');
const questionBox = document.querySelector('.question-box');
// Get the sprinkle container from the HTML
const sprinkleContainer = document.getElementById('sprinkle-container');

function showQuestion() {
    if (currentQuestionIndex >= questions.length) {
        questionText.textContent = "Congratulations! You have completed the game.";
        optionsContainer.innerHTML = '';
        resultMessage.textContent = '';
        questionBox.classList.add('fade-in');
        return;
    }

    // Add fade-out animation
    questionBox.classList.add('fade-out');
    optionsContainer.classList.add('fade-out');

    // Wait for fade-out to finish before changing content
    setTimeout(() => {
        const currentQuestion = questions[currentQuestionIndex];
        questionText.textContent = currentQuestion.question;
        optionsContainer.innerHTML = '';
        resultMessage.textContent = '';

        currentQuestion.options.forEach(option => {
            const optionDiv = document.createElement('div');
            optionDiv.classList.add('option');

            // Create the letter span (A, B, C, D)
            const optionKey = document.createElement('span');
            optionKey.classList.add('option-key');
            // This part is a bit manual; you might want a more robust way to get A, B, C, D
            optionKey.textContent = String.fromCharCode(65 + currentQuestion.options.indexOf(option));

            // Create the text span
            const optionText = document.createElement('span');
            optionText.classList.add('option-text');
            optionText.textContent = option;

            optionDiv.appendChild(optionKey);
            optionDiv.appendChild(optionText);

            // Add data attribute if this is the correct answer
            if (option === currentQuestion.answer) {
                optionDiv.dataset.correct = 'true';
            }

            optionDiv.addEventListener('click', handleOptionClick);
            optionsContainer.appendChild(optionDiv);
        });

        // Remove old classes and add fade-in animation
        questionBox.className = 'question-box fade-in';
        optionsContainer.className = 'options-grid fade-in';
    }, 400); // This duration should match the CSS animation time
}

function handleOptionClick(event) {
    const selectedOption = event.currentTarget;

    // Mark the selected option as correct, and others as wrong.
    const allOptions = optionsContainer.querySelectorAll('.option');
    allOptions.forEach(opt => {
        if (opt === selectedOption) {
            opt.classList.add('correct'); // The clicked option is always correct
        } else {
            opt.classList.add('wrong');
        }
        // Disable further clicks
        opt.style.pointerEvents = 'none';
    });
    
    // Always treat the answer as correct
    resultMessage.textContent = "Correct!";
    resultMessage.style.color = 'lime';
    correctAudio.play();
    triggerSprinkles();
    advancePrizeLadder();
    // Move to the next question after a delay
    setTimeout(() => {
        currentQuestionIndex++;
        showQuestion();
    }, 3000); // 2-second delay before the next question
}
/**
 * Updates the prize ladder to the next level.
 */
function advancePrizeLadder() {
    const moneyTreeItems = document.querySelectorAll('#money-tree li');
    const currentPrizeElement = document.querySelector('#money-tree li.current');

    if (!currentPrizeElement) {
        console.error("Could not find the current prize element.");
        return;
    }

    // Find the index of the current prize
    const currentIndex = Array.from(moneyTreeItems).indexOf(currentPrizeElement);

    // Check if we are not already at the top prize
    if (currentIndex > 0) {
        const nextPrizeElement = moneyTreeItems[currentIndex - 1];
        currentPrizeElement.classList.remove('current');
        nextPrizeElement.classList.add('current');
    }
}

// This function creates the sprinkle effect
function triggerSprinkles() {
    for (let i = 0; i < 100; i++) {
        const sprinkle = document.createElement('div');
        sprinkle.className = 'sprinkle';
        sprinkle.style.left = `${Math.random() * 100}vw`;
        sprinkle.style.animationDelay = `${Math.random() * 2}s`;
        sprinkleContainer.appendChild(sprinkle);
        setTimeout(() => sprinkle.remove(), 5000); // Clean up DOM
    }
}

// Function to initialize the prize ladder to the "heart" (lowest prize)
function initializePrizeLadder() {
    const moneyTreeItems = document.querySelectorAll('#money-tree li');
    // Remove 'current' class from any existing elements to ensure a clean start
    moneyTreeItems.forEach(item => item.classList.remove('current'));

    // Add 'current' class to the last item (assuming it's the "heart" or lowest prize)
    if (moneyTreeItems.length > 0) {
        moneyTreeItems[moneyTreeItems.length - 1].classList.add('current');
    }
}

// Start the game
initializePrizeLadder(); // Initialize the prize ladder before showing the first question
// Setup lifeline button behavior
function setupLifelines() {
    const expertBtn = document.getElementById('lifeline-expert');
    const pollBtn = document.getElementById('lifeline-poll');

    [expertBtn, pollBtn].forEach(btn => {
        if (!btn) return;
        btn.addEventListener('click', () => {
            if (btn.classList.contains('used')) return;
            btn.classList.add('used');
            btn.disabled = true;
            btn.setAttribute('aria-disabled', 'true');
        });
    });
}

setupLifelines();

showQuestion();

