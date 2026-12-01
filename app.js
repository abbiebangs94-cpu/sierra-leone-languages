// Stores the vocabulary for all three languages.
const languageData = {
    // Krio words and their English meanings.
    Krio: [
        { word: "Salone", translation: "Sierra Leone" },
        { word: "Kushɛ/Adu", translation: "Hello / hi" },
        { word: "Padi", translation: "Friend" },
        { word: "Titi", translation: "Girl" },
        { word: "Bɔbɔ", translation: "Boy" },
        { word: "Mi", translation: "Me" },
        { word: "Pikin", translation: "Child" },
        { word: "Wɔwɔ", translation: "Ugly" },
        { word: "Yu", translation: "You" },
        { word: "Plaba", translation: "Conflict" },
        { word: "Sɔri/Ɔsh", translation: "Sorry" },
        { word: "Tɔk", translation: "Talk" },
        { word: "Fɔgɛt", translation: "Forget" },
        { word: "Ansa", translation: "Answer" },
        { word: "Mek", translation: "Make" },
        { word: "Bɔbu", translation: "Many / too much" },
        { word: "Uman", translation: "Woman" },
        { word: "Lef", translation: "Stop" },
        { word: "Mɔt", translation: "Mouth" },
        { word: "Kil", translation: "Kill" },
        { word: "Pipul", translation: "People" },
        { word: "Wetin", translation: "What" },
        { word: "Usay", translation: "Where" },
        { word: "Usai", translation: "Where" },
        { word: "We", translation: "Where" },
        { word: "Wetin-mek", translation: "Why" },
        { word: "Ustɛm", translation: "When" },
        { word: "Vɛx", translation: "Angry" },
        { word: "Dia", translation: "Expensive" },
        { word: "Waka", translation: "Walk" },
        { word: "Cham", translation: "Chew" },
        { word: "Motoka", translation: "Car" },
        { word: "Sabi", translation: "Know" },
        { word: "Fɛt", translation: "Fight" },
        { word: "Wɛf", translation: "Wife" },
        { word: "Lɛf", translation: "Stop" },
        { word: "Mama", translation: "Mother" },
        { word: "Papa", translation: "Father" },
        { word: "Grani", translation: "Grandmother" },
        { word: "Granpa", translation: "Grandfather" },
        { word: "Tif", translation: "Steal" },
        { word: "Jomp", translation: "Jump" },
        { word: "Chɛr", translation: "Rip" },
        { word: "Dede", translation: "Dead" },
        { word: "Dai", translation: "Dead" },
        { word: "Tata", translation: "Bye" }
    ],

    // Limba words, meanings, and an optional explanation.
    Limba: [
        { word: "hallo", translation: "hello", meaning: "A greeting used to say hello." },
        { word: "mami", translation: "friend", meaning: "A person you know and trust." },
        { word: "mala", translation: "thank you", meaning: "An expression of gratitude." }
    ],

    // Temne words and their English meanings.
    Temne: [
        { word: "rəyaŋ", translation: "Afternoon" },
        { word: "mʌber", translation: "Alcohol" },
        { word: "ʌŋ ba", translation: "Bar / Pub" },
        { word: "fɔf mɔlɔ", translation: "Bargain" },
        { word: "ʌ kek", translation: "Beard" },
        { word: "yɔ kəthɛgbɛ", translation: "Be careful" },
        { word: "kʌ fənt", translation: "Bed" },
        { word: "kʌ biskit", translation: "Biscuit / Cookies" },
        { word: "fith", translation: "Blind" },
        { word: "ɔ polis", translation: "Bobby / Cop" },
        { word: "ʌŋ bɔnɛt", translation: "Bonnet / Hood" },
        { word: "wath runi / wanth uruni", translation: "Boy" },
        { word: "yathri", translation: "Rubbish" },
        { word: "mʌ ru", translation: "Braids" },
        { word: "kʌ bo", translation: "Bread" },
        { word: "ʌŋ bɔs / podapoda", translation: "Bus" },
        { word: "kʌ swit", translation: "Candy / Sweet" },
        { word: "ʌŋ lɔri", translation: "Car" },
        { word: "ɔ wath", translation: "Child" },
        { word: "ʌŋ runt", translation: "Diarrhea / Dysentery" },
        { word: "ʌŋ tɔntebul", translation: "Roundabout" },
        { word: "kʌ gbara", translation: "Coconut" },
        { word: "ʌŋ yɔnksɔn", translation: "Cross Roads / Junction" },
        { word: "kʌ dare", translation: "Door" },
        { word: "kʌ tis", translation: "Drunk" },
        { word: "ʌŋ muru", translation: "Dust bin / Trash can" },
        { word: "ʌŋ ləns", translation: "Ear" },
        { word: "beki", translation: "Enough" },
        { word: "kʌbʌri mi", translation: "Excuse me" },
        { word: "kʌ poŋ", translation: "Finish" },
        { word: "ɛ afbak", translation: "Flip flops / Slippers" },
        { word: "da rədi", translation: "Food" },
        { word: "ɔ yathki", translation: "Friend" },
        { word: "ʌŋ pɛntrol", translation: "Gas / Petrol" },
        { word: "gberke", translation: "Out in the open" },
        { word: "gbakanda", translation: "Determined" },
        { word: "wath bɛra", translation: "Girl" },
        { word: "ɔwa", translation: "Good bye" },
        { word: "ʌŋ kolpɔt", translation: "Grill" },
        { word: "ɔ bɔnɛ (mi)", translation: "Happy" },
        { word: "ʌŋ gbasa", translation: "Head tie / Head band" },
        { word: "sɛkɛ", translation: "Hello" },
        { word: "mar mi / der nu", translation: "Help me" },
        { word: "ʌŋ seth", translation: "House" },
        { word: "to pɛ mu-a ?", translation: "How are you?" },
        { word: "to mɛ ?", translation: "How do I?" },
        { word: "mɔlɔ-a ?", translation: "How much does it cost?" },
        { word: "mɔlc təren əŋ ba-a ?", translation: "How old are you?" },
        { word: "bʌsər", translation: "Hurry up" },
        { word: "min yenki", translation: "I am fine" },
        { word: "min nʌmrʌ", translation: "I am full" },
        { word: "I kɔnɛ ro seth", translation: "I am going home" },
        { word: "I ti / tə kɔ ro XYZ", translation: "I am going to XYZ" },
        { word: "I yi rə roŋ", translation: "I am on my way" },
        { word: "I nɛmthɛnɛ", translation: "I am sorry" },
        { word: "minɛ yi XYZ", translation: "I am XYZ / My name is XYZ" },
        { word: "I bayɛ", translation: "I don’t have" },
        { word: "I tʌrʌ", translation: "I know" },
        { word: "I yema kɔ ro XYZ", translation: "I’d like to go to XYZ" },
        { word: "I tə kʌl der", translation: "I’ll be back" },
        { word: "tey mi / gbɛpɛ mi", translation: "Leave me alone" },
        { word: "wanduni", translation: "Man" },
        { word: "ro yɔpɔwa", translation: "Market" },
        { word: "ʌ lɔkɔ lɔm", translation: "Maybe" },
        { word: "ʌŋ tɔl", translation: "Medication" },
        { word: "ʌŋ kala", translation: "Money" },
        { word: "ʌŋ mis", translation: "Mosquito" },
        { word: "kʌ səŋ", translation: "Mouth" },
        { word: "ɔwe sə fʌtʌnɛ-e", translation: "Neighbour" },
        { word: "rʌ fɔy", translation: "Night" },
        { word: "kʌ yaba", translation: "Onions" },
        { word: "ʌŋ lemre", translation: "Orange fruit" },
        { word: "ro kaŋ", translation: "Outsider" },
        { word: "mʌ kʌntər", translation: "Peanut" },
        { word: "mari", translation: "Please" },
        { word: "gbʌthi", translation: "Plenty" },
        { word: "mɔnɛ", translation: "Poor" },
        { word: "ʌŋ sum", translation: "Power outage" },
        { word: "ro gbaŋ", translation: "Provinces" },
        { word: "yola / rʌ yola", translation: "Rich" },
        { word: "kʌ sənt", translation: "Sand" },
        { word: "ʌŋ kɔftha", translation: "Shoe" },
        { word: "ro shɔp / ro səthor", translation: "Shop / Store" },
        { word: "sɔnkɔ", translation: "Shout / Yell" },
        { word: "yirʌ", translation: "Sit down" },
        { word: "ʌ kɔnyɛ", translation: "Snacks" },
        { word: "ɛ krep", translation: "Sneakers / Trainers" },
        { word: "ʌŋ sɔf dərink", translation: "Soda / Pop / Soft drink" },
        { word: "təmʌ / yokanɛ", translation: "Stand up" },
        { word: "tey", translation: "Stop" },
        { word: "ʌŋ trit", translation: "Street" },
        { word: "ɔ thela", translation: "Tailor" },
        { word: "kərʌ mi", translation: "Take me" },
        { word: "ʌŋ pɔmp", translation: "Tap" },
        { word: "ʌŋ taksi", translation: "Taxi / Cab" },
        { word: "mʌmo", translation: "Thank you" },
        { word: "ɔ key", translation: "Thief" },
        { word: "thonɔŋ", translation: "Today" },
        { word: "ninʌŋ", translation: "Tomorrow" },
        { word: "ɔ tread", translation: "Trader" },
        { word: "ʌ kənt", translation: "Tree" },
        { word: "ɛ yankra", translation: "Trouser" },
        { word: "ʌŋ but", translation: "Trunk / Boot" },
        { word: "ɛ ashɔbi", translation: "Uniform for a special function" },
        { word: "bansʌ", translation: "Upset" },
        { word: "kɔth", translation: "Walk" },
        { word: "ʌ mʌnt", translation: "Water" },
        { word: "ko mʌŋ yɔ-a ?", translation: "What are you doing?" },
        { word: "ko-a ? / ko rəka-a ?", translation: "What?" },
        { word: "ŋes ʌmu-a ?", translation: "What’s your name?" },
        { word: "ʌ lɔkɔ-a ?", translation: "When?" },
        { word: "ʌŋ winda / kʌ fenk", translation: "Window" },
        { word: "wunibom", translation: "Woman" }
    ]
};

// Find the search, language, voice, and result elements in the page.
const searchInput = document.querySelector("#language-search");
const languageSelect = document.querySelector("#language-select");
const pronunciationVoiceSelect = document.querySelector("#pronunciation-voice");
const pronunciationStatus = document.querySelector("#pronunciation-status");
const resultsContainer = document.querySelector("#language-results");

// Match each language to a browser speech language.
const languageCodes = {
    Krio: "en-US",
    Limba: "lm",
    Temne: "to"
};

// List African English voices that we prefer.
const africanEnglishLocales = ["en-SL", "en-GH", "en-NG", "en-LR", "en-GM", "en-ZA", "en-KE", "en-UG"];

// Filter and show matching vocabulary.
function renderLanguages() {
    // Stop if the search elements are not on this page.
    if (!searchInput || !languageSelect || !resultsContainer) return;

    // Clean and lowercase the user's search.
    const query = searchInput.value.trim().toLowerCase();
    const selectedLanguage = languageSelect.value;

    // Use all languages or only the selected language.
    const entries = selectedLanguage === "all"
        ? Object.entries(languageData).flatMap(([language, values]) =>
            values.map((entry) => ({ ...entry, language }))
        )
        : languageData[selectedLanguage].map((entry) =>
            ({ ...entry, language: selectedLanguage })
        );

    // Ask the user to enter a search.
    if (!query) {
        resultsContainer.innerHTML = '<p class="empty-results">Enter a word or meaning to see matching vocabulary.</p>';
        return;
    }

    // Find entries that contain the search text.
    const matchedEntries = entries.filter((entry) =>
        [entry.word, entry.translation, entry.meaning || ""]
            .some((text) => text.toLowerCase().includes(query))
    );

    // Show a message if nothing matches.
    if (!matchedEntries.length) {
        resultsContainer.innerHTML = '<p class="empty-results">No matching sample words were found.</p>';
        return;
    }

    // Create one card for every matching word.
    resultsContainer.innerHTML = matchedEntries.map((entry) => `
        <article class="result-card">
            <div>
                <span>${entry.language}</span>
                <h3>${entry.word}</h3>
            </div>
            <p><strong>English meaning:</strong> ${entry.translation}</p>
            ${entry.meaning ? `<p>${entry.meaning}</p>` : ""}
            <button class="listen-button" type="button" data-word="${entry.word}" data-language="${entry.language}" aria-label="Listen to ${entry.word}">Listen</button>
        </article>
    `).join("");

    // Make each Listen button speak its own word.
    resultsContainer.querySelectorAll(".listen-button").forEach((button) => {
        button.addEventListener("click", () =>
            playPronunciation(button.dataset.word, button.dataset.language)
        );
    });
}

// Speak a word using the browser's speech tool.
function playPronunciation(word, language) {
    // Stop if speech is not supported.
    if (!("speechSynthesis" in window)) {
        pronunciationStatus.textContent = "Speech playback is not supported by this browser.";
        return;
    }

    // Get the voices available on the device.
    const voices = window.speechSynthesis.getVoices();
    let voice;

    // Try to find an African English voice.
    if (pronunciationVoiceSelect.value === "african") {
        voice = africanEnglishLocales
            .map((locale) => voices.find((candidate) =>
                candidate.lang.toLowerCase() === locale.toLowerCase()
            ))
            .find(Boolean);
    } else {
        // Try to find a voice for the selected language.
        const preferredLocale = languageCodes[language] || "en-US";
        voice = voices.find((candidate) =>
            candidate.lang.toLowerCase().startsWith(preferredLocale.toLowerCase())
        );
    }

    // Stop any speech that is already playing.
    window.speechSynthesis.cancel();

    // Create the word that should be spoken.
    const pronunciation = new SpeechSynthesisUtterance(word);

    // Choose a matching voice or use a fallback language.
    pronunciation.lang = voice?.lang || languageCodes[language] || "en-US";

    // Tell the user which voice is being used.
    if (voice) {
        pronunciation.voice = voice;
        pronunciationStatus.textContent = `Playing with ${voice.name} (${voice.lang}).`;
    } else if (pronunciationVoiceSelect.value === "african") {
        pronunciationStatus.textContent = "No African English voice was found. Playing with the device's default voice.";
    } else {
        pronunciationStatus.textContent = "Playing with the device's default voice.";
    }

    // Slow the speech slightly and keep the pitch normal.
    pronunciation.rate = 0.85;
    pronunciation.pitch = 1;

    // Play the pronunciation.
    window.speechSynthesis.speak(pronunciation);
}

// Update the voice explanation when the dropdown changes.
if (pronunciationVoiceSelect && pronunciationStatus) {
    pronunciationVoiceSelect.addEventListener("change", () => {
        pronunciationStatus.textContent = pronunciationVoiceSelect.value === "african"
            ? "African English is preferred when available on this device."
            : "The device's default voice will be used.";
    });
}

// Run the search again whenever text or language changes.
if (searchInput) searchInput.addEventListener("input", renderLanguages);
if (languageSelect) languageSelect.addEventListener("change", renderLanguages);

// Show the starting message when the page loads.
renderLanguages();

// Find the mobile menu button and navigation.
const menuButton = document.querySelector(".menu-button");
const mainNavigation = document.querySelector("#main-navigation");

// Open or close the mobile menu.
if (menuButton && mainNavigation) {
    menuButton.addEventListener("click", () => {
        const isOpen = menuButton.getAttribute("aria-expanded") === "true";
        menuButton.setAttribute("aria-expanded", String(!isOpen));
        mainNavigation.classList.toggle("open", !isOpen);
    });
}

// Find the newsletter form and status message.
const newsletterForm = document.querySelector("#newsletter-form");
const newsletterStatus = document.querySelector("#newsletter-status");

// Show a thank-you message after submitting an email.
if (newsletterForm && newsletterStatus) {
    newsletterForm.addEventListener("submit", (event) => {
        event.preventDefault();

        const emailInput = document.querySelector("#newsletter-email");
        newsletterStatus.textContent = `Thanks — updates will be sent to ${emailInput.value}.`;
        newsletterForm.reset();
    });
}
