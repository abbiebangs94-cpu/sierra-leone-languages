# Sierra Leone Languages

This repository contains **Sierra Leone Languages**, a learning website with sample vocabulary, language profiles, pronunciation, a quiz, and Wikipedia article summaries.

## Project Overview

### Project direction

- **Primary user:** A learner who wants to discover basic words and meanings in Sierra Leonean languages.
- **Important user experience:** The user should be able to search for a word, select a language, review its translation and meaning, and listen to a browser-generated pronunciation.
- **Website features:** The homepage provides search, language selection, result cards, and pronunciation controls. Separate pages introduce the languages, provide a vocabulary quiz, and explain the project.

### Project structure

- `index.html` — homepage with accessible navigation, project information, image, and language search.
- `languages.html` — language overview page with profiles for Krio, Limba, and Temne.
- `styles.css` — external visual design and responsive layout.
- `app.js` — language data, search filtering, browser speech, and vocabulary quiz behavior.
- `image/image.png` — uploaded project image displayed beside the hero content.
- `quiz.html` — standalone vocabulary quiz using the local sample word list.

### Design decisions

- The green and light-grey palette was selected to communicate culture, learning, and a calm educational experience.
- The hero uses a two-column layout so the uploaded image remains visible beside the project introduction.
- The search results use consistent cards, clear labels, and keyboard-accessible buttons.
- The layout changes to a single column on smaller screens.

### External API integration

The language profiles request short article summaries from Wikipedia's Wikimedia REST API. The page uses `GET https://en.wikipedia.org/api/rest_v1/page/summary/{title}` for the Krio, Limba, and Temne articles. It displays the summary description and extract, links to each source article, and shows a fallback message if a request is unavailable.

- [Wikimedia REST API documentation](https://www.mediawiki.org/wiki/API:REST_API)

### Future Improvements

1. Add more accurate, verified vocabulary and pronunciation.
2. Improve the language-specific speech experience and add clear source attribution.

> Vocabulary entries are samples. Check spellings, meanings, regional use, and pronunciation with fluent speakers and trusted sources before using them as formal learning material.
