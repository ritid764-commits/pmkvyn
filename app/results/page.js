

"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

export default function Results() {
  const [answers, setAnswers] = useState(null);

  const skills = [
    "Python",
    "Communication",
    "Problem Solving",
    "Teamwork",
    "Data Analysis"
  ];

  useEffect(() => {
    const savedAnswers = localStorage.getItem("skillAnswers");

    if (savedAnswers) {
      try {
        setAnswers(JSON.parse(savedAnswers));
      } catch (error) {
        console.error("Error loading assessment:", error);
      }
    }
  }, []);

  if (!answers) {
    return (
      <main className="results-page">
        <div className="results-container">
          <h1>No Assessment Found!</h1>
          <p>Please complete your assessment first.</p>

          <Link href="/assessment" className="nav-btn">
            Take Assessment →
          </Link>
        </div>
      </main>
    );
  }

  const score = {
    Beginner: 1,
    Intermediate: 2,
    Advanced: 3
  };

  const results = skills.map((skill, index) => {
    const level = answers[index];

    const percentage = score[level]
      ? (score[level] / 3) * 100
      : 0;

    return {
      skill,
      level,
      percentage
    };
  });

  const average =
    results.reduce((total, item) => total + item.percentage, 0) /
    results.length;

  const strongestSkills = results.filter(
    (item) =>
      item.percentage ===
      Math.max(...results.map((result) => result.percentage))
  );

  const improvementSkills = results.filter(
    (item) => item.level !== "Advanced"
  );

  const beginnerSkills = results.filter(
    (item) => item.level === "Beginner"
  );

  return (
    <main className="results-page">

      <div className="results-container">

        <p className="dashboard-tag">YOUR SKILL REPORT</p>

        <h1>Skill Analysis Results 🎉</h1>

        <p className="dashboard-description">
          Here is your current skill assessment report.
        </p>

        {/* Overall Score */}

        <div className="score-card">
          <h2>{Math.round(average)}%</h2>
          <p>Overall Skill Score</p>
        </div>

        {/* Individual Skills */}

        <h2 className="results-heading">
          Your Skills Breakdown
        </h2>

        {results.map((item) => (
          <div className="result-card" key={item.skill}>

            <div className="result-info">
              <h3>{item.skill}</h3>
              <span>{item.level}</span>
            </div>

            <div className="progress-bg">
              <div
                className="progress-fill"
                style={{ width: `${item.percentage}%` }}
              ></div>
            </div>

            <p>{Math.round(item.percentage)}% Skill Level</p>

          </div>
        ))}

        {/* Strongest Skill */}

        <div className="gap-card">
          <h2>🏆 Your Strongest Skill</h2>

          {strongestSkills.map((item) => (
            <p key={item.skill}>
              {item.skill} — {item.level}
            </p>
          ))}
        </div>

        {/* Skills to Improve */}

        <div className="gap-card">
          <h2>📈 Skills to Improve</h2>

          {improvementSkills.length > 0 ? (
            improvementSkills.map((item) => (
              <p key={item.skill}>
                {item.skill} — Currently {item.level}
              </p>
            ))
          ) : (
            <p>Excellent! All your skills are at Advanced level.</p>
          )}
        </div>

        {/* Beginner Skills */}

        <div className="gap-card">
          <h2>🎯 Priority Skill Gaps</h2>

          {beginnerSkills.length > 0 ? (
            beginnerSkills.map((item) => (
              <p key={item.skill}>{item.skill}</p>
            ))
          ) : (
            <p>No beginner-level skills found. Keep practising!</p>
          )}
        </div>

        {/* Navigation */}

        <Link href="/recommendations" className="nav-btn">
          View Learning Recommendations →
        </Link>

        <Link href="/dashboard" className="nav-btn">
          Back to Dashboard →
        </Link>

      </div>
    </main>
  );
}
