
import { useEffect, useState } from 'react';
import { Link } from 'react-router';
import './ProjectDetailsTwo.css';

function ProjectDetailsTwo() {

    // Displaying proper browser title for each page (Drop-off warning page)
    useEffect(() => {
        document.title = 'Student Drop-Off Early Warning Tool | Asly';

        const description = document.querySelector(
            'meta[name="description"]'
        );

        description?.setAttribute(
            'content',
            'Explore a planned student drop-off early-warning platform for Sri Lankan tuition classes, combining machine learning, SHAP explainability, and LLM integration.'
        );

    }, []);

    // Project screenshots
    const screenshots = [
        {
            src:'Location/image',
            alt:'Description'
        }
    ];

    return (
    <div className="project-details-page">

      {/* Page Header */}
      <header className="details-header">

        <Link to="/" className="back-link">
          ← Back to Portfolio
        </Link>

        <span>PROJECT SHOWCASE</span>

      </header>


      <main className="details-container">

          <div className="work-in-prog">
             Project is currently in Development
          </div>

        {/* Project Introduction */}
        <section className="details-heading">

          <p className="details-eyebrow">
            PROJECT 02 · PLANNED
          </p>

          <h1>
            Local Tuition Class & Online Course
            Student Drop-Off Early Warning Tool
          </h1>

          <p>
            A full-stack early-warning platform designed for
            Sri Lankan tuition teachers, coding bootcamps,
            and online learning academies to identify students
            who may be at risk of dropping out.
          </p>

        </section>


        {/* Proposed Interface */}
        <section className="student-concept-section">

          <div className="screenshot-heading">

            <h2>Proposed Interface Preview</h2>

            <span>CONCEPT ONLY</span>

          </div>


          <div className="student-preview">

            <div className="student-preview-header">

              <div>
                <p>INSTRUCTOR DASHBOARD</p>
                <h3>Student Risk Roster</h3>
              </div>

              <span className="concept-label">
                UI CONCEPT
              </span>

            </div>


            <p className="student-preview-description">
              Monitor student attendance, assessment trends,
              and potential drop-off risks.
            </p>


            {/* Risk Legend */}
            <div className="risk-legend">

              <span>
                <i className="risk-dot low"></i>
                Low Risk
              </span>

              <span>
                <i className="risk-dot medium"></i>
                Medium Risk
              </span>

              <span>
                <i className="risk-dot high"></i>
                High Risk
              </span>

            </div>


            {/* Illustrative Student Rows */}
            <div className="student-roster">

              <div className="student-roster-heading">
                <span>STUDENT</span>
                <span>ATTENDANCE</span>
                <span>QUIZ TREND</span>
                <span>RISK</span>
              </div>


              <div className="student-roster-row">
                <strong>Student A</strong>
                <span>Stable</span>
                <span>Improving</span>
                <span className="risk-pill risk-low">
                  Low · 12%
                </span>
              </div>


              <div className="student-roster-row">
                <strong>Student B</strong>
                <span>Recent absences</span>
                <span>Declining</span>
                <span className="risk-pill risk-high">
                  High · 78%
                </span>
              </div>


              <div className="student-roster-row">
                <strong>Student C</strong>
                <span>Irregular</span>
                <span>Slight decline</span>
                <span className="risk-pill risk-medium">
                  Medium · 46%
                </span>
              </div>

            </div>


            <p className="student-preview-disclaimer">
              Illustrative interface concept. Student records,
              risk scores, and trends shown here are sample
              placeholders, not actual predictions.
            </p>

          </div>

        </section>


        {/* Planned Features */}
        <section className="student-features-section">

          <h2>Planned Key Features</h2>

          <div className="student-features-grid">

            <article className="student-feature-card">
              <span>01</span>
              <h3>Drop-Off Risk Prediction</h3>
              <p>
                Logistic Regression or LightGBM will analyse
                attendance, absences, assignment delays,
                and quiz score changes to estimate student risk.
              </p>
            </article>


            <article className="student-feature-card">
              <span>02</span>
              <h3>SHAP Explainability</h3>
              <p>
                Horizontal reason bars will help instructors
                understand which student behaviours contribute
                to an individual risk prediction.
              </p>
            </article>


            <article className="student-feature-card">
              <span>03</span>
              <h3>AI Check-In Messages</h3>
              <p>
                An LLM integration will draft polite and
                encouraging English or Sinhala messages
                for teachers to send to students or parents.
              </p>
            </article>

          </div>

        </section>


        {/* Planned Technology Stack */}
        <section className="student-stack-section">

          <h2>Planned Technology Stack</h2>

          <div className="project-tags">
            <span>Next.js</span>
            <span>React</span>
            <span>Tailwind CSS</span>
            <span>Python</span>
            <span>PostgreSQL</span>
            <span>Scikit-learn</span>
            <span>LightGBM</span>
            <span>SHAP</span>
            <span>LLM Integration</span>
          </div>

        </section>


        {/* Project Status */}
        <section className="student-project-status">

          <p>
            This project is currently planned and under
            development preparation. Screenshots, source
            code, and a live demo will be added as the
            application is built.
          </p>

        </section>

      </main>

    </div>
  );
}

export default ProjectDetailsTwo;

