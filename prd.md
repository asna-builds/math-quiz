Here’s a **clear, practical PRD (Product Requirements Document)** for a **Maths Quiz Web Game**. You can directly use this for planning, development, or a college/project submission.

---

# Product Requirements Document (PRD)

## Product Name

**Maths Quiz Web Game**

---

## 1. Objective

To create an interactive, browser-based maths quiz game that helps users practice basic arithmetic in a fun and engaging way while tracking their performance.

---

## 2. Target Users

* **Primary**: School students (ages 8–16)
* **Secondary**: Casual learners, competitive quiz players
* **Tertiary**: Teachers using it as a practice tool

---

## 3. Platform

* Web browser (Desktop & Mobile)
* No installation required
* Works on modern browsers (Chrome, Firefox, Edge)

---

## 4. Core Features (MVP)

### 4.1 Quiz Gameplay

* Randomly generated maths questions
* Supported operations:

  * Addition
  * Subtraction
  * Multiplication
  * Division
* One question displayed at a time

### 4.2 Answer Input

* User enters answer via input field
* Submit button to check answer
* Immediate feedback:

  * Correct ✅
  * Incorrect ❌ with correct answer shown

### 4.3 Scoring System

* +1 point for each correct answer
* Score displayed in real-time
* Score persists during the game session

### 4.4 Question Generation

* Numbers generated randomly based on difficulty
* Avoid invalid questions (e.g., division by zero)

---

## 5. Difficulty Levels

| Level  | Number Range | Operations |
| ------ | ------------ | ---------- |
| Easy   | 1–10         | +, −       |
| Medium | 1–50         | +, −, ×    |
| Hard   | 1–100        | +, −, ×, ÷ |

User can select difficulty before starting the game.

---

## 6. User Flow

1. User opens the game
2. Selects difficulty level
3. Clicks **Start Game**
4. Question appears
5. User submits answer
6. Feedback is shown
7. Score updates
8. Next question loads automatically
9. User can restart anytime

---

## 7. UI / UX Requirements

* Clean, minimal design
* Large readable text (kid-friendly)
* Clear buttons (Start, Submit, Restart)
* Responsive layout for mobile and desktop
* Visual feedback for correct/incorrect answers

---

## 8. Optional / Advanced Features (Future Scope)

### 8.1 Timer Mode

* Countdown timer per question or per game
* Bonus points for faster answers

### 8.2 Multiple Choice Mode

* 4 options per question
* One correct answer

### 8.3 High Score System

* Save highest score using `localStorage`
* Display best score on home screen

### 8.4 Sound & Animations

* Correct answer sound
* Wrong answer sound
* Simple animations for engagement

---

## 9. Non-Functional Requirements

* Fast loading (<2 seconds)
* No external dependencies (for MVP)
* Offline playable after load
* Secure (no user data collection)

---

## 10. Tech Stack

* **Frontend**: HTML, CSS, JavaScript
* **Storage (optional)**: Browser LocalStorage
* **Hosting**: GitHub Pages / Netlify / Vercel

---

## 11. Success Metrics

* User can complete at least 10 questions without error
* No broken UI on mobile
* Accurate scoring
* Positive user feedback (fun & easy to use)

---

## 12. Risks & Assumptions

* Assumes users know basic arithmetic
* Browser JavaScript must be enabled
* No backend = no multi-user competition (for MVP)

---

If you want, I can:

* Convert this into a **college-ready PRD PDF**
* Create **wireframes**
* Break this into **development tasks**
* Or help you implement **Version 1 step by step**

Just tell me 👍
