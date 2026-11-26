

"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

export default function Recommendations() {
  const [recommendations, setRecommendations] = useState([]);

  const skillNames = [
    "Python",
    "Communication",
    "Problem Solving",
    "Teamwork",
    "Data Analysis"
  ];

  const resources = {
    Python: {
      Beginner: {
        description: "Start learning Python programming from the basics.",
        platform: "W3Schools",
        link: "https://www.w3schools.com/python/"
      },
      Intermediate: {
        description: "Improve your Python coding skills through practical challenges.",
        platform: "HackerRank",
        link: "https://www.hackerrank.com/domains/python"
      },
      Advanced: {
        description: "Explore advanced Python concepts and official documentation.",
        platform: "Python Docs",
        link: "https://docs.python.org/3/"
      }
    },

    Communication: {
      Beginner: {
        description: "Improve your English speaking and writing basics.",
        platform: "British Council",
        link: "https://learnenglish.britishcouncil.org/"
      },
      Intermediate: {
        description: "Practise professional communication and public speaking.",
        platform: "Toastmasters",
        link: "https://www.toastmasters.org/"
      },
      Advanced: {
        description: "Develop advanced leadership and communication skills.",
        platform: "Coursera",
        link: "https://www.coursera.org/"
      }
    },

    "Problem Solving": {
      Beginner: {
        description: "Learn logical thinking and solve beginner coding problems.",
        platform: "HackerRank",
        link: "https://www.hackerrank.com/"
      },
      Intermediate: {
        description: "Practise data structures and algorithm problems.",
        platform: "LeetCode",
        link: "https://leetcode.com/"
      },
      Advanced: {
        description: "Challenge yourself with competitive programming problems.",
        platform: "Codeforces",
        link: "https://codeforces.com/"
      }
    },

    Teamwork: {
      Beginner: {
        description: "Understand collaboration and the fundamentals of teamwork.",
        platform: "Coursera",
        link: "https://www.coursera.org/"
      },
      Intermediate: {
        description: "Learn practical strategies for effective team collaboration.",
        platform: "Atlassian",
        link: "https://www.atlassian.com/team-playbook"
      },
      Advanced: {
        description: "Improve leadership and team management skills.",
        platform: "Google re:Work",
        link: "https://rework.withgoogle.com/"
      }
    },

    "Data Analysis": {
      Beginner: {
        description: "Start learning data analysis and visualization.",
        platform: "Kaggle",
        link: "https://www.kaggle.com/learn"
      },
      Intermediate: {
        description: "Practise data analysis using SQL and real datasets.",
        platform: "SQLBolt",
        link: "https://sqlbolt.com/"
      },
      Advanced: {
        description: "Explore advanced analytics and data science concepts.",
        platform: "Google Cloud",
        link: "https://cloud.google.com/learn"
      }
    }
  };

  useEffect(() => {
    const saved = localStorage.getItem("skillAnswers");

    if (saved) {
      try {
        const answers = JSON.parse(saved);

        const personalized = Object.entries(answers).map(
          ([index, level]) => {
            const skill = skillNames[Number(index)];

            return {
              skill,
              level,
              ...resources[skill][level]
            };
          }
        );

        setRecommendations(personalized);
      } catch (error) {
        console.error("Could not load recommendations:", error);
      }
    }
  }, []);

  return (
    <main className="recommend-page">

      <div className="recommend-container">

        <p className="dashboard-tag">
          PERSONALISED LEARNING
        </p>

        <h1>Your Learning Roadmap 🚀</h1>

        <p className="dashboard-description">
          Learning resources selected according to your
          individual skill levels.
        </p>

        {recommendations.length === 0 ? (
          <div className="recommend-card">
            <h2>No Assessment Found</h2>
            <p>Please complete your skill assessment first.</p>
            <Link href="/assessment" className="resource-link">
              Take Assessment →
            </Link>
          </div>
        ) : (
          recommendations.map((item) => (
            <div className="recommend-card" key={item.skill}>

              <h2>{item.skill}</h2>

              <p>
                Your current level: <strong>{item.level}</strong>
              </p>

              <p>{item.description}</p>

              <a
                href={item.link}
                target="_blank"
                rel="noreferrer"
                className="resource-link"
              >
                Learn on {item.platform} →
              </a>

            </div>
          ))
        )}

        <Link href="/dashboard" className="nav-btn">
          Back to Dashboard →
        </Link>

      </div>

    </main>
  );
}
