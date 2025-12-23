# 🧠 Quiz Game (Single-Page JavaScript App)

A simple, interactive **single-page quiz application** built using **HTML, CSS, and Vanilla JavaScript**.
This project is designed to help beginners understand how real-world quiz apps work without using multiple pages or frameworks.

---

## 🚀 Features

* ✅ Single-page quiz (no page reloads)
* ✅ 20 interesting Computer Science questions
* ✅ Multiple-choice questions (3 options each)
* ✅ Score tracking
* ✅ Result button to view current score
* ✅ Next button unlocked only after correct answer
* ✅ Restart button to reset the quiz
* ✅ Responsive design (mobile, tablet, desktop)
* ✅ Beginner-friendly & well-structured code

---

## 🧩 Tech Stack

* **HTML** – Structure of the quiz
* **CSS** – Styling & responsiveness
* **JavaScript** – Quiz logic, state management, interactivity

No external libraries or frameworks are used.

---

## 📂 Project Structure

```
quiz-game/
│
├── index.html        # Main quiz file (HTML, CSS, JS)
└── README.md         # Project documentation
```

---

## 🧠 How the Quiz Works

### 1. Questions Storage

All questions are stored in a JavaScript array:

```js
const questions = [
  {
    question: "What does CPU stand for?",
    options: ["Central Processing Unit", "Computer Personal Unit", "Central Program Unit"],
    answer: "Central Processing Unit"
  }
];
```

Each question object contains:

* `question` → The question text
* `options` → Array of possible answers
* `answer` → Correct option

---

### 2. Question Rendering

* Questions are loaded dynamically using JavaScript
* Options are updated on the same page
* No navigation to new HTML pages

---

### 3. Answer Validation

* When a user clicks an option:

  * ✅ Correct answer → button turns green, score increases
  * ❌ Wrong answer → button turns red
* All options get disabled after one attempt

---

### 4. Button Logic

| Button        | Behavior                              |
| ------------- | ------------------------------------- |
| Show Result   | Displays current score                |
| Next Question | Enabled only if answer is correct     |
| Restart Quiz  | Resets score & reloads first question |

---

## 🔁 Restart Logic

Restart button:

* Resets score to `0`
* Loads the first question
* Re-enables all buttons

This allows replaying the quiz without refreshing the page.

---

## 📱 Responsive Design

* Uses flexible widths and layouts
* Works on:

  * Mobile phones
  * Tablets
  * Laptops & desktops

---

## 🎯 Learning Outcomes

By building this project, you learn:

* How single-page applications work
* DOM manipulation
* Event handling in JavaScript
* State management (score, current question)
* Writing clean and reusable code
* Structuring a real project

---

## 🛠️ Possible Improvements

* Add a timer per question
* Randomize questions
* Add difficulty levels (Easy / Medium / Hard)
* Show progress bar
* Store score using `localStorage`
* Convert to React or Vue

---

## 🧑‍💻 Who Is This For?

* Beginners learning JavaScript
* Students practicing CS fundamentals
* Anyone building their first quiz app

---

## 📜 License

This project is free to use for **learning and personal projects**.

---

## ⭐ Final Note

This quiz app follows **real-world best practices** by using a **single-page approach** instead of multiple HTML files.

Happy Coding! 🚀
