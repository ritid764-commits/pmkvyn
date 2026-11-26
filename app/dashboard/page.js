

"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

export default function Dashboard() {
  const [studentName, setStudentName] = useState("Student");
  const [assessmentDone, setAssessmentDone] = useState(false);

  useEffect(() => {
    const user = JSON.parse(
      localStorage.getItem("loggedInUser") || "null"
    );

    if (user && user.name) {
      setStudentName(user.name);
    }

    const answers = user
  ? localStorage.getItem(`skillAnswers_${user.id}`)
  : null;

    if (answers) {
      setAssessmentDone(true);
    }
  }, []);

  function handleLogout() {
    localStorage.removeItem("loggedInUser");
    window.location.href = "/";
  }

  return (
    <main className="dashboard-page">

      <nav className="dashboard-nav">
        <h2>Skill<span>Bridge.</span></h2>

        <button
          onClick={handleLogout}
          className="nav-btn"
        >
          Logout
        </button>
      </nav>

      <section className="dashboard-content">

        <p className="dashboard-tag">STUDENT DASHBOARD</p>

        <h1>Welcome, {studentName}! 👋</h1>

        <p className="dashboard-description">
          Discover your strengths, identify skill gaps
          and prepare yourself for the future.
        </p>

        <div className="dashboard-card">

          <h2>
            {assessmentDone
              ? "Your Assessment is Complete! 🎉"
              : "Ready to Analyse Your Skills?"}
          </h2>

          <p>
            {assessmentDone
              ? "Your skill assessment has been completed. Explore your results and personalised learning roadmap."
              : "Take our skill assessment to understand your current abilities and find areas for improvement."}
          </p>

          <Link
            href={assessmentDone ? "/results" : "/assessment"}
            className="nav-btn"
          >
            {assessmentDone
              ? "View My Results →"
              : "Start Skill Assessment →"}
          </Link>

        </div>

        <div className="dashboard-grid">

          <div className="dashboard-stat">
            <h3>01</h3>
            <p>Skill Assessment</p>
            <p>
              {assessmentDone ? "Completed ✓" : "Not Started"}
            </p>
          </div>

          <div className="dashboard-stat">
            <h3>02</h3>
            <p>Skill Gap Analysis</p>
            <p>
              {assessmentDone ? "Available ✓" : "Pending"}
            </p>
          </div>

          <div className="dashboard-stat">
            <h3>03</h3>
            <p>Learning Recommendations</p>
            <p>
              {assessmentDone ? "Available ✓" : "Pending"}
            </p>
          </div>

        </div>

        {assessmentDone && (
          <div className="dashboard-card">
            <h2>Your Learning Journey</h2>

            <p>
              Continue improving your skills with your
              personalised learning resources.
            </p>

            <Link
              href="/recommendations"
              className="nav-btn"
            >
              View Learning Roadmap →
            </Link>
          </div>
        )}

      </section>

    </main>
  );
}
