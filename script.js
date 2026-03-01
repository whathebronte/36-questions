// Questions extracted from "36 Questions That Lead to Love"
const QUESTION_SETS = [
    // LEVEL 1 (Index 0)
    [
        "Given the choice of anyone in the world, whom would you want as a dinner guest?",
        "Would you like to be famous? In what way?",
        "Before making a telephone call, do you ever rehearse what you are going to say? Why?",
        "What would constitute a 'perfect' day for you?",
        "When did you last sing to yourself? To someone else?",
        "If you were able to live to the age of 90 and retain either the mind or body of a 30-year-old for the last 60 years of your life, which would you want?",
        "Do you have a secret hunch about how you will die?",
        "Name three things you and your partner appear to have in common.",
        "For what in your life do you feel most grateful?",
        "If you could change anything about the way you were raised, what would it be?",
        "Take four minutes and tell your partner your life story in as much detail as possible.",
        "If you could wake up tomorrow having gained any one quality or ability, what would it be?"
    ],
    // LEVEL 2 (Index 1)
    [
        "If a crystal ball could tell you the truth about yourself, your life, the future or anything else, what would you want to know?",
        "Is there something that you've dreamed of doing for a long time? Why haven't you done it?",
        "What is the greatest accomplishment of your life?",
        "What do you value most in a friendship?",
        "What is your most treasured memory?",
        "What is your most terrible memory?",
        "If you knew that in one year you would die suddenly, would you change anything about the way you are now living? Why?",
        "What does friendship mean to you?",
        "What roles do love and affection play in your life?",
        "Alternate sharing something you consider a positive characteristic of your partner. Share a total of five items.",
        "How close and warm is your family? Do you feel your childhood was happier than most other people's?",
        "How do you feel about your relationship with your mother?"
    ],
    // LEVEL 3 (Index 2)
    [
        "Make three true 'we' statements each. For instance, 'We are both in this room feeling...'",
        "Complete this sentence: 'I wish I had someone with whom I could share...'",
        "If you were going to become a close friend with your partner, please share what would be important for him or her to know.",
        "Tell your partner what you like about them; be very honest this time, saying things that you might not say to someone you've just met.",
        "Share with your partner an embarrassing moment in your life.",
        "When did you last cry in front of another person? By yourself?",
        "Tell your partner something that you like about them already.",
        "What, if anything, is too serious to be joked about?",
        "If you were to die this evening with no opportunity to communicate with anyone, what would you most regret not having told someone? Why haven't you told them yet?",
        "Your house, containing everything you own, catches fire. After saving your loved ones and pets, you have time to safely make a final dash to save any one item. What would it be? Why?",
        "Of all the people in your family, whose death would you find most disturbing? Why?",
        "Share a personal problem and ask your partner's advice on how he or she might handle it. Also, ask your partner to reflect back to you how you seem to be feeling about the problem you have chosen."
    ]
];

const SET_INFO = [
    { title: "LEVEL 1", subtitle: "Getting to Know You" },
    { title: "LEVEL 2", subtitle: "Deepening Connection" },
    { title: "LEVEL 3", subtitle: "Vulnerability & Intimacy" }
];

// Constants
const FLIP_DURATION = 700; // ms
const HALFWAY_POINT = FLIP_DURATION / 2; // ms

// DOM Elements
const cardInner = document.getElementById('card-inner');
const tapArea = document.getElementById('card-tap-area');

// Face A Elements
const titleContentA = document.getElementById('title-content-a');
const setTitleText = document.getElementById('set-title-text');
const setSubtitleText = document.getElementById('set-subtitle-text');
const questionTextA = document.getElementById('question-text-a');
const deckStatusA = document.getElementById('deck-status-a');

// Face B Elements
const questionTextB = document.getElementById('question-text-b');
const deckStatusB = document.getElementById('deck-status-b');

// Finished State Elements
const finishedState = document.getElementById('finished-state');
const finishTitle = document.getElementById('finish-title');
const finishMessage = document.getElementById('finish-message');
const primaryActionButton = document.getElementById('primary-action-button');
const restartSetButton = document.getElementById('restart-set-button');

// Controls
const skipSetButton = document.getElementById('skip-set-button');
const resetAllButton = document.getElementById('reset-all-button');

// State Variables
let rotationY = 0;
let currentSetIndex = 0;
let deck = [];
let isAnimating = false;
let gameStatus = 'start'; // start, active, finished
let questionA = null;
let questionB = null;

// --- Core Functions ---

const initializeSet = (setIndex) => {
    currentSetIndex = setIndex;
    // Create a copy of the specific set questions
    deck = [...QUESTION_SETS[currentSetIndex]];

    // Update Title Screen for the new set
    setTitleText.textContent = SET_INFO[currentSetIndex].title;
    setSubtitleText.textContent = SET_INFO[currentSetIndex].subtitle;

    // Reset Game State
    gameStatus = 'start';
    questionA = null;
    questionB = null;

    // Hide finished state
    finishedState.classList.add('hidden');
    tapArea.style.opacity = '1';
    tapArea.style.transform = 'scale(1)';

    // Show/Hide Skip Button based on if it's the last set
    if (currentSetIndex < 2) {
        skipSetButton.classList.remove('hidden');
        skipSetButton.textContent = `Skip to LEVEL ${currentSetIndex === 0 ? '2' : '3'}`;
    } else {
        skipSetButton.classList.add('hidden');
    }

    renderCardContent(true);
    updateDeckStatus();
};

const updateDeckStatus = () => {
    const currentCardNumber = QUESTION_SETS[currentSetIndex].length - deck.length;
    const totalCards = QUESTION_SETS[currentSetIndex].length;

    // Status text logic
    let statusText = "";
    if (gameStatus === 'start') {
        statusText = `${SET_INFO[currentSetIndex].title} • ${totalCards} CARDS`;
    } else {
        statusText = `${SET_INFO[currentSetIndex].title} • CARD ${currentCardNumber}/${totalCards}`;
    }

    deckStatusA.textContent = statusText;
    deckStatusB.textContent = statusText;
};

const drawNextQuestion = (isSettingA) => {
    if (deck.length === 0) return null;

    const randomIndex = Math.floor(Math.random() * deck.length);
    const selected = deck[randomIndex];

    // Remove from deck
    deck = deck.filter((_, index) => index !== randomIndex);

    if (isSettingA) {
        questionA = selected;
        questionTextA.textContent = selected;
    } else {
        questionB = selected;
        questionTextB.textContent = selected;
    }

    updateDeckStatus();
    return selected;
};

const renderCardContent = (isFaceAVisible) => {
    if (isFaceAVisible) {
        if (gameStatus === 'start') {
            // Show Title
            titleContentA.style.display = 'block';
            questionTextA.style.display = 'none';
        } else {
            // Show Question
            titleContentA.style.display = 'none';
            questionTextA.style.display = 'block';
            questionTextA.textContent = questionA || '';
        }
    }
    questionTextB.textContent = questionB || '';
};

const configureFinishScreen = () => {
    if (currentSetIndex < 2) {
        // Not the last set
        finishTitle.textContent = `${SET_INFO[currentSetIndex].title} COMPLETE`;
        finishMessage.textContent = "Take a breath. Ready to go deeper?";
        primaryActionButton.textContent = `Begin ${SET_INFO[currentSetIndex + 1].title}`;
        primaryActionButton.onclick = () => {
            // Flip card back to 0 cleanly before starting next set
            resetCardRotation(() => initializeSet(currentSetIndex + 1));
        };
    } else {
        // Final Set Complete - No Instruction
        finishTitle.textContent = "ALL QUESTIONS COMPLETE";
        finishMessage.textContent = "You've finished all 36 questions. Well done.";
        primaryActionButton.textContent = "Start Over (Level 1)";
        primaryActionButton.onclick = () => {
            resetCardRotation(() => initializeSet(0));
        };
    }

    // Secondary button always restarts current set
    restartSetButton.textContent = `Replay ${SET_INFO[currentSetIndex].title}`;
    restartSetButton.onclick = () => {
        resetCardRotation(() => initializeSet(currentSetIndex));
    };
};

const transitionToFinished = () => {
    gameStatus = 'finished';
    tapArea.style.opacity = '0';
    tapArea.style.transform = 'scale(0.9)';
    configureFinishScreen();
    finishedState.classList.remove('hidden');
    skipSetButton.classList.add('hidden'); // Hide skip button when finished
};

const resetCardRotation = (callback) => {
    // Helper to flip card back to 0 degrees visually before resetting data
    isAnimating = true;
    rotationY = 0;
    cardInner.style.transform = `rotateY(0deg)`;

    // Wait for flip to finish
    setTimeout(() => {
        isAnimating = false;
        if (callback) callback();
    }, FLIP_DURATION);
};

const handleCardTap = () => {
    if (isAnimating || gameStatus === 'finished') return;
    isAnimating = true;

    const isFaceAVisible = rotationY % 360 === 0;
    const nextRotation = rotationY + 180;

    if (gameStatus === 'start') {
        // Start the set: Flip Title (A) -> Q1 (B)
        if (deck.length === 0) {
            transitionToFinished();
            isAnimating = false;
            return;
        }
        gameStatus = 'active';
        drawNextQuestion(false); // Load Q into B
        renderCardContent(isFaceAVisible);
        updateDeckStatus();

        rotationY = 180;
        cardInner.style.transform = `rotateY(${rotationY}deg)`;

        setTimeout(() => { isAnimating = false; }, FLIP_DURATION);
        return;
    }

    // Check if deck is empty BEFORE flipping
    if (deck.length === 0) {
        // Last card tapped -> Flip to Blank -> Show Finish
        rotationY = nextRotation;
        cardInner.style.transform = `rotateY(${rotationY}deg)`;

        questionA = null;
        questionB = null;
        renderCardContent(isFaceAVisible);

        setTimeout(transitionToFinished, FLIP_DURATION);
        return;
    }

    // Normal Flip
    rotationY = nextRotation;
    cardInner.style.transform = `rotateY(${rotationY}deg)`;

    setTimeout(() => {
        // Swap content on hidden face
        if (isFaceAVisible) {
            drawNextQuestion(false);
        } else {
            drawNextQuestion(true);
        }
        renderCardContent(!isFaceAVisible);

        setTimeout(() => { isAnimating = false; }, HALFWAY_POINT);
    }, HALFWAY_POINT);
    updateDeckStatus();
};

// Button Handlers
tapArea.addEventListener('click', handleCardTap);

resetAllButton.addEventListener('click', () => {
   resetCardRotation(() => initializeSet(0));
});

skipSetButton.addEventListener('click', () => {
    if (currentSetIndex < 2) {
        resetCardRotation(() => initializeSet(currentSetIndex + 1));
    }
});

// Boot
window.onload = () => {
    initializeSet(0);
}
