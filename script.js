 const questions = [
        {
          question: "What does CPU stand for?",
          options: [
            "Central Processing Unit",
            "Computer Personal Unit",
            "Central Program Unit",
          ],
          answer: "Central Processing Unit",
        },
        {
          question: "Which data structure works on FIFO principle?",
          options: ["Stack", "Queue", "Tree"],
          answer: "Queue",
        },
        {
          question: "Which data structure works on LIFO principle?",
          options: ["Queue", "Stack", "Array"],
          answer: "Stack",
        },
        {
          question: "Which of the following is NOT an operating system?",
          options: ["Windows", "Linux", "Google"],
          answer: "Google",
        },
        {
          question: "What is the brain of the computer?",
          options: ["RAM", "CPU", "Hard Disk"],
          answer: "CPU",
        },
        {
          question: "Which memory is volatile?",
          options: ["ROM", "Hard Disk", "RAM"],
          answer: "RAM",
        },
        {
          question: "Which language is mainly used for web page structure?",
          options: ["HTML", "CSS", "Java"],
          answer: "HTML",
        },
        {
          question: "What does RAM stand for?",
          options: [
            "Read Access Memory",
            "Random Access Memory",
            "Run Access Memory",
          ],
          answer: "Random Access Memory",
        },
        {
          question: "Which device is used to input data into a computer?",
          options: ["Monitor", "Keyboard", "Printer"],
          answer: "Keyboard",
        },
        {
          question: "Which of these is an output device?",
          options: ["Mouse", "Scanner", "Monitor"],
          answer: "Monitor",
        },
        {
          question: "Which software helps manage computer hardware?",
          options: ["Application Software", "Operating System", "Compiler"],
          answer: "Operating System",
        },
        {
          question: "Which one is a programming language?",
          options: ["HTML", "Python", "HTTP"],
          answer: "Python",
        },
        {
          question: "What does HTTP stand for?",
          options: [
            "HyperText Transfer Protocol",
            "High Transfer Text Program",
            "Hyper Tool Transfer Process",
          ],
          answer: "HyperText Transfer Protocol",
        },
        {
          question: "Which data structure stores elements in key–value pairs?",
          options: ["Array", "Linked List", "Hash Map"],
          answer: "Hash Map",
        },
        {
          question: "Which of the following is used to style web pages?",
          options: ["HTML", "CSS", "JavaScript"],
          answer: "CSS",
        },
        {
          question: "Which number system is used by computers?",
          options: ["Decimal", "Binary", "Octal"],
          answer: "Binary",
        },
        {
          question: "What is the extension of JavaScript file?",
          options: [".java", ".js", ".html"],
          answer: ".js",
        },
        {
          question: "Which symbol is used for comments in JavaScript?",
          options: ["//", "<!-- -->", "#"],
          answer: "//",
        },
        {
          question: "Which company developed Java?",
          options: ["Microsoft", "Sun Microsystems", "Google"],
          answer: "Sun Microsystems",
        },
        {
          question: "What does GUI stand for?",
          options: [
            "Graphical User Interface",
            "General User Interface",
            "Global User Interaction",
          ],
          answer: "Graphical User Interface",
        },
      ];

      let currentQuestion = 0;
      let score = 0;
      let answeredCorrectly = false;

      const questionBox = document.getElementById("forQuestions");
      const optionBtns = [
        document.getElementById("opt0"),
        document.getElementById("opt1"),
        document.getElementById("opt2"),
      ];
      const resultBtn = document.getElementById("resultBtn");
      const nextBtn = document.getElementById("nextBtn");
      const restartBtn = document.getElementById("restartBtn");

      resultBtn.disabled = true;
      nextBtn.disabled = true;

      function loadQuestion() {
        const q = questions[currentQuestion];
        questionBox.innerText = q.question;

        optionBtns.forEach((btn, i) => {
          btn.innerText = q.options[i];
          btn.disabled = false;
          btn.style.background = "#111827";
        });

        resultBtn.disabled = true;
        nextBtn.disabled = true;
        answeredCorrectly = false;
      }

      optionBtns.forEach((btn) => {
        btn.addEventListener("click", () => {
          const correct = questions[currentQuestion].answer;

          if (btn.innerText === correct) {
            btn.style.background = "green";
            score++;
            answeredCorrectly = true;
          } else {
            btn.style.background = "red";
            alert("Wrong Answer! Try next question");
          }

          optionBtns.forEach((b) => (b.disabled = true));
          resultBtn.disabled = false;
          nextBtn.disabled = !answeredCorrectly;
        });
      });

      resultBtn.addEventListener("click", () => {
        alert(`Your Score: ${score} / ${questions.length}`);
      });

      nextBtn.addEventListener("click", () => {
        currentQuestion++;
        if (currentQuestion < questions.length) {
          loadQuestion();
        } else {
          alert(`Quiz Finished! Final Score: ${score}`);
        }
      });

      restartBtn.addEventListener("click", () => {
        score = 0;
        currentQuestion = 0;
        loadQuestion();
      });

      loadQuestion();