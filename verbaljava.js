    let totalSeconds = 32 * 60; // 32 minutes

    function updateTimer() {
        let minutes = Math.floor(totalSeconds / 60);
        let seconds = totalSeconds % 60;

        seconds = seconds < 10 ? "0" + seconds : seconds;

        document.getElementById("timer-time").innerText = minutes + ":" + seconds;
        if (totalSeconds <= 300) {
            document.getElementById("timer-time").style.color = "red";
        }

        if (totalSeconds > 0) {
            totalSeconds--;
        } else {
            // When timer reaches 00:00 → redirect to next section
            window.location.href = "verbal2-section.html";
        }
    }

    // Start timer immediately
    let timerInterval = setInterval(updateTimer, 1000);


function openDirections() {
    document.getElementById("directions-modal").style.display = "flex";
}

function closeDirections() {
    document.getElementById("directions-modal").style.display = "none";
}

// Close when clicking outside the modal box
window.onclick = function(e) {
    const modal = document.getElementById("directions-modal");
    if (e.target === modal) {
        modal.style.display = "none";
    }
}

function hideTimer() {
    document.getElementById("timer-time").style.display = "none";
    document.getElementById("hide-btn").style.display = "none";
    document.getElementById("timer-hidden").style.display = "block";
}

function showTimer() {
    document.getElementById("timer-time").style.display = "block";
    document.getElementById("hide-btn").style.display = "inline-block";
    document.getElementById("timer-hidden").style.display = "none";
}

    document.querySelectorAll('.choice').forEach(choice => {
        choice.addEventListener('click', () => {
            
            // unselect all
            document.querySelectorAll('.choice').forEach(c => c.classList.remove('selected'));

            // select clicked
            choice.classList.add('selected');
        });
    });

// QUESTIONS DATABASE
const QUESTIONS = [
    {
        passage: `Ofelia Zepeda’s research suggests that ease of decision making may be linked to communication between two brain regions, the prefrontal cortex and the parietal cortex. Individuals tend to be more decisive if the information flow between these regions is increased, whereas they make choices more slowly when information flow is _______.`,
        question: "Which choice completes the text with the most logical and precise word or phrase?",
        choices: ["reduced", "evaluated", "determined", "acquired"],
        correct: 0
    },
    {
        passage: `In her recent analysis, Dr. Nguyen argues that the productivity of workers improves when they feel a sense of ownership over their tasks; however, she also notes that managers often find it challenging to foster such an environment without imposing too many _______ rules.`,
        question: "Which choice completes the text with the most logical and precise word or phrase?",
        choices: ["restrictive", "flamboyant", "extraneous", "casual"],
        correct: 0
    },
    {
        passage: `During the late 19th century, New York City’s population skyrocketed due to an influx of immigrants, causing a rapid rise in demand for housing. Many neighborhoods responded to this need with buildings that were often cramped and poorly ventilated, an arrangement that, while inexpensive, was widely criticized as _______`,
        question: "Which choice completes the text with the most logical and precise word or phrase?",
        choices: ["ingenious", "unhygienic", "picturesque", "meticulous"],
        correct: 0
    },{
        passage: `According to a team of conservation biologists, reintroducing wolves into certain habitats can restore ecological balance by keeping deer and elk populations in check. Without these predators, overgrazing can occur, leading to _______ damage of vegetation.`,
        question: "Which choice completes the text with the most logical and precise word or phrase?",
        choices: ["minimal", "widespread", "unpredictable", "beneficial"],
        correct: 0
    },{
        passage: `After surveying decades of data on workplace behavior, the human resources department found that transparent company policies not only boost morale but also _______ conflicts that arise from ambiguous expectations.`,
        question: "Which choice completes the text with the most logical and precise word or phrase?",
        choices: ["ameliorate", "initiate", "encourage", "catalog"],
        correct: 0
    },{
        passage: `In her keynote speech, linguist Marika Johnson emphasized that the survival of endangered languages depends on daily use and intergenerational teaching; if young speakers are reluctant to learn, the language will inevitably become _______.`,
        question: "Which choice completes the text with the most logical and precise word or phrase?",
        choices: ["dominant", "extinct", "revitalized", "comical"],
        correct: 0
    },{
        passage: `The artist’s new exhibit features interactive installations that alter in real time based on movement sensors, creating a dynamic experience for visitors. Unlike traditional paintings, these works are _______, changing moment by moment.`,
        question: "Which choice completes the text with the most logical and precise word or phrase?",
        choices: ["conventional", "static", "static yet vibrant", "constantly evolving"],
        correct: 0
    },{
        passage: `Chef Ramirez’s cookbook focuses on fusion cuisine, blending flavors from various cultures. Many of her recipes use spices in entirely novel ways, producing dishes that taste both familiar and _______ at the same time.`,
        question: "Which choice completes the text with the most logical and precise word or phrase?",
        choices: ["mundane", "experimental", "transparent", "excessive"],
        correct: 0
    },{
        passage: `In a recent survey of remote workers, respondents praised flexible work schedules but voiced concerns about potential isolation. This underscores the need for digital platforms that simulate the benefits of face-to-face interactions, thereby reducing feelings of _______ among employees.`,
        question: "Which choice completes the text with the most logical and precise word or phrase?",
        choices: ["motivation", "competition", "loneliness", "productivity"],
        correct: 0
    },{
        passage: `To accurately diagnose patients, doctors rely on a combination of clinical experience and data from cutting-edge tests. However, a misinterpretation of test results can lead to _______ treatment plans that do more harm than good.`,
        question: "Which choice completes the text with the most logical and precise word or phrase?",
        choices: ["comprehensive", "inadequate", "feasible", "theoretical"],
        correct: 0
    },{
        passage: `George’s approach to piano pedagogy is unique; instead of beginning with drills, he first encourages students to explore the keyboard freely. As a result, learners often develop an early sense of _______ for the instrument, leading to greater enthusiasm for formal practice later on.`,
        question: "Which choice completes the text with the most logical and precise word or phrase?",
        choices: ["reverence", "inhibition", "compliance", "aversion"],
        correct: 0
    },{
        passage: `Marine biologists have noticed that coral reefs in the Pacific often show signs of stress, including bleaching, when water temperatures rise even a few degrees. Prolonged exposure to such conditions can cause ________ harm to reef ecosystems.`,
        question: "Which choice completes the text with the most logical and precise word or phrase?",
        choices: ["sustained", "inconsequential", "ambiguous", "largely reversible"],
        correct: 0
    },{
        passage: `At the technology conference, the keynote speaker highlighted the rapid growth of artificial intelligence. He stressed that while automation can streamline many tasks, humans are still essential for creativity and moral judgment, preventing society from becoming overly _______ on machines.`,
        question: "Which choice completes the text with the most logical and precise word or phrase?",
        choices: ["capable", "hesitant", "inquisitive", "reliant"],
        correct: 0
    },{
        passage: `Biologist Priya Singh discovered that certain migratory birds rely on Earth’s magnetic fields for navigation. Interruptions in these fields, which can be caused by solar flares, often result in birds becoming ______ and straying from their typical routes.`,
        question: "Which choice completes the text with the most logical and precise word or phrase?",
        choices: ["reoriented", "disoriented", "fascinated", "energized"],
        correct: 0
    },{
        passage: `Economist Leon Markov explains that establishing a universal basic income could reduce financial stress, yet critics argue the policy might also ______ the incentive to work for some individuals.`,
        question: "Which choice completes the text with the most logical and precise word or phrase?",
        choices: ["bolster", "eradicate", "diminish", "compartmentalize"],
        correct: 0
    },{
        passage: `Architect Larissa Bloomfield drew inspiration from local geography to design the new library. She placed large windows to maximize natural light, ensuring that the space fosters an atmosphere of ______ for quiet reading.`,
        question: "Which choice completes the text with the most logical and precise word or phrase?",
        choices: ["clamor", "tranquility", "anxiety", "competition"],
        correct: 0
    },{
        passage: `When launching a startup, founders often discover that initial enthusiasm must be followed by consistent planning and data analysis. Without a solid strategy, early excitement can quickly turn into ______ as unforeseen challenges arise.`,
        question: "Which choice completes the text with the most logical and precise word or phrase?",
        choices: ["momentum", "skepticism", "unbridled success", "frugality"],
        correct: 0
    },{
        passage: `For decades, researchers have studied sleep patterns to learn about memory consolidation. Numerous experiments show that during deep sleep, the brain ______ the day’s experiences, converting short-term memories into long-term storage.`,
        question: "Which choice completes the text with the most logical and precise word or phrase?",
        choices: ["unlearns", "transforms", "fragments", "contests"],
        correct: 0
    },{
        passage: `While analyzing Renaissance art, historians recognized that patronage by wealthy families could influence an artist’s style and subject matter. Such funding was crucial, but it could also be a constraint if the sponsor demanded ______ depictions rather than innovative work.`,
        question: "Which choice completes the text with the most logical and precise word or phrase?",
        choices: ["traditional", "enigmatic", "unorthodox", "unbounded"],
        correct: 0
    },{
         passage: `Climatologists warn that the Arctic region has been warming faster than any other on Earth, causing sea ice to melt more rapidly. This not only affects polar wildlife but also accelerates global sea-level rise, a trend that scientists say may soon become ______.`,
        question: "Which choice completes the text with the most logical and precise word or phrase?",
        choices: ["reversible", "negligible", "unstoppable", "inconclusive"],
        correct: 0
    },{
        passage: `When the novel was first published, critics praised its inventive structure but lamented its lack of character development. The main protagonist, while central to the plot, was deemed ______ compared to the vibrantly portrayed supporting cast.`,
        question: "Which choice completes the text with the most logical and precise word or phrase?",
        choices: ["dynamic", "underdeveloped", "omnipresent", "sophisticated"],
        correct: 0
    },{
         passage: `During the presentation on renewable energy, Fatima proposed a plan that emphasizes local solar projects. She claimed that energy independence could be achieved if communities built enough solar panels to meet their own consumption and reduce ______ on external power grids.`,
        question: "Which choice completes the text with the most logical and precise word or phrase?",
        choices: ["benefits", "ignorance", "reliance", "opposition"],
        correct: 0
    },{
        passage: `Psychologists studying resilience in adolescents point out that a sense of community support can significantly boost confidence. Teens who receive consistent encouragement at home and school exhibit lower levels of ______ behavior, even when facing obstacles.`,
        question: "Which choice completes the text with the most logical and precise word or phrase?",
        choices: ["destructive", "charitable", "predictable", "collaborative"],
        correct: 0
    },{
        passage: `Interviews with local residents revealed how the new highway project improved commuting times but also led to the demolition of several historic buildings. Such progress often comes at the cost of _______ cultural landmarks, igniting debates on city planning priorities.`,
        question: "Which choice completes the text with the most logical and precise word or phrase?",
        choices: ["preserving", "renovating", "replicating", "sacrificing"],
        correct: 0
    },{
        passage: `Motivational speaker Alyssa DeMarco tells her audience that success in any field is rarely achieved overnight. Instead, she emphasizes that true mastery requires _______ effort, with small improvements accumulating over time.`,
        question: "Which choice completes the text with the most logical and precise word or phrase?",
        choices: ["sporadic", "meticulous", "impulsive", "detached"],
        correct: 0
    },{
        passage: `Art restorers working on centuries-old frescoes must balance historical accuracy with modern preservation techniques. The greatest challenge is applying new materials carefully to avoid _______ the original colors and textures.`,
        question: "Which choice completes the text with the most logical and precise word or phrase?",
        choices: ["revitalizing", "obscuring", "complementing", "illuminating"],
        correct: 0
    },{
        passage: `Marketing strategist Evan Larsen points out that consumers today value authenticity in brand messaging. Campaigns with exaggerated claims often lead to customer distrust, whereas honest storytelling _______ stronger long-term engagement.`,
        question: "Which choice completes the text with the most logical and precise word or phrase?",
        choices: ["implies", "fosters", "derails", "dictates"],
        correct: 0
    },

    // Add all 27 here
];

let currentQuestion = 0;

// LOAD CONTENT
function loadQuestion() {
    const q = QUESTIONS[currentQuestion];

    document.getElementById("passage-text").innerHTML = q.passage;
    document.getElementById("question-title").innerHTML = q.question;

    document.getElementById("questionNumber").innerText = currentQuestion + 1;

    document.getElementById("choiceA").innerHTML = q.choices[0];
    document.getElementById("choiceB").innerHTML = q.choices[1];
    document.getElementById("choiceC").innerHTML = q.choices[2];
    document.getElementById("choiceD").innerHTML = q.choices[3];

    document.getElementById("question-number-btn").innerHTML =
        `Question ${currentQuestion+1} of ${QUESTIONS.length}`;
}
loadQuestion();

// NEXT BUTTON
document.getElementById("next-btn").onclick = () => {
    if (currentQuestion < QUESTIONS.length - 1) {
        currentQuestion++;
        loadQuestion();
    }
};

// BACK BUTTON
document.getElementById("back-btn").onclick = () => {
    if (currentQuestion > 0) {
        currentQuestion--;
        loadQuestion();
    }
};

function loadQuestion() {
    const q = QUESTIONS[currentQuestion];

    document.getElementById("passage-text").innerHTML = q.passage;
    document.getElementById("question-title").innerHTML = q.question;
    document.getElementById("questionNumber").innerText = currentQuestion + 1;

    document.getElementById("choiceA").innerHTML = q.choices[0];
    document.getElementById("choiceB").innerHTML = q.choices[1];
    document.getElementById("choiceC").innerHTML = q.choices[2];
    document.getElementById("choiceD").innerHTML = q.choices[3];

    document.getElementById("question-number-btn").innerHTML =
        `Question ${currentQuestion + 1} of ${QUESTIONS.length}`;

    // ⬇⬇⬇ SHOW/HIDE BACK BUTTON
    if (currentQuestion === 0) {
        document.getElementById("back-btn").style.visibility = "hidden";
    } else {
        document.getElementById("back-btn").style.visibility = "visible";
    }

}






