
"use client";

import { useState } from "react";

export default function Assessment() {
  const [answers, setAnswers] = useState({});
  const [loading, setLoading] = useState(false);

  const questions = [
    {
      question: "How comfortable are you with Python?",
      options: ["Beginner", "Intermediate", "Advanced"]
    },
    {
      question: "How good are you at Communication?",
      options: ["Beginner", "Intermediate", "Advanced"]
    },
    {
      question: "How comfortable are you with Problem Solving?",
      options: ["Beginner", "Intermediate", "Advanced"]
    },
    {
      question: "How good are you at Teamwork?",
      options: ["Beginner", "Intermediate", "Advanced"]
    },
    {
      question: "How comfortable are you with Data Analysis?",
      options: ["Beginner", "Intermediate", "Advanced"]
    }
  ];

  async function handleSubmit(e) {
    e.preventDefault();

    if (Object.keys(answers).length !== questions.length) {
      alert("Please answer all questions!");
      return;
    }

    const loggedInUser = JSON.parse(
      localStorage.getItem("loggedInUser") || "null"
    );

    if (!loggedInUser) {
      alert("Please login first!");
      window.location.href = "/login";
      return;
    }

    setLoading(true);

    try {
      const response = await fetch("/api/assessment", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          userId: loggedInUser.id,
          email: loggedInUser.email,
          answers: answers,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        alert(data.message || "Assessment could not be saved");
        return;
      }

      localStorage.setItem(
        "skillAnswers",
        JSON.stringify(answers)
      );

      alert("Assessment saved successfully!");
      window.location.href = "/results";

    } catch (error) {
      console.error("Assessment error:", error);
      alert("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="assessment-page">
      <div className="assessment-box">

        <p className="dashboard-tag">SKILL ASSESSMENT</p>

        <h1>Evaluate Your Skills</h1>

        <p className="dashboard-description">
          Answer these questions honestly to understand
          your current skill level.
        </p>

        <form onSubmit={handleSubmit}>

          {questions.map((item, index) => (
            <div className="question-card" key={index}>

              <h3>{index + 1}. {item.question}</h3>

              {item.options.map((option) => (
                <label className="option-label" key={option}>

                  <input
                    type="radio"
                    name={`question-${index}`}
                    value={option}
                    checked={answers[index] === option}
                    onChange={() =>
                      setAnswers({
                        ...answers,
                        [index]: option
                      })
                    }
                  />

                  {option}

                </label>
              ))}

            </div>
          ))}

          <button
            type="submit"
            className="nav-btn"
            disabled={loading}
          >
            {loading ? "Saving Assessment..." : "Submit Assessment →"}
          </button>

        </form>

      </div>
    </main>
  );
}
