
import { useEffect, useState } from 'react';
import { Link } from 'react-router';
import './ProjectDetails.css';

function ProjectDetails() {

  // Displaying proper browser title for each page (Churn page)
  useEffect(() => {
    document.title = 'Customer Churn Assistant | Asly';

    const description = document.querySelector(
      'meta[name="description"]'
    );

    description?.setAttribute(
      'content',
      'Explore the GenAI-powered Customer Churn Prediction Assistant, featuring machine learning, SHAP explainability, and AI-powered retention strategies.'
    );

  }, []);

  // Project screenshots
  const screenshots = [
    {
      src: '/images/CRI/customer-churn-dashboard.png',
      alt: 'Customer Churn Prediction Assistant Main Dashboard'
    },

    {
      src: '/images/CRI/Customer churn prediction result.png',
      alt: 'Customer Churn Prediction Result'
    },

    {
      src: '/images/CRI/SHAP explainability.png',
      alt: 'SHAP Explainability Visualization'
    },

    {
      src: '/images/CRI/AI-generated retention strategy.png',
      alt: 'AI-Generated Customer Retention Strategy'
    },

    {
      src: '/images/CRI/Conversational AI assistant - 1.png',
      alt: 'Conversational AI Assistant Interface'
    },

    {
      src: '/images/CRI/Conversational AI assistant - 2.png',
      alt: 'Conversational AI Assistant Interface (2)'
    }
  ];

  // Track the currently selected screenshot
  const [activeIndex, setActiveIndex] = useState(0);

  // Previous screenshot
  const previousImage = () => {
    setActiveIndex((current) =>
      (current - 1 + screenshots.length) % screenshots.length
    );
  };

  // Next screenshot
  const nextImage = () => {
    setActiveIndex((current) =>
      (current + 1) % screenshots.length
    );
  };

  const currentScreenshot = screenshots[activeIndex];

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

        {/* Project Information */}
        <section className="details-heading">

          <p className="details-eyebrow">
            PROJECT 01 · COMPLETED
          </p>

          <h1>
            GenAI-Powered Customer Churn Prediction Assistant
          </h1>

          <p>
            An intelligent customer retention solution combining
            machine learning predictions, SHAP explainability,
            and LLM-powered retention recommendations.
          </p>

        </section>


        {/* Screenshot Gallery */}
        <section className="screenshot-section">

          <div className="screenshot-heading">

            <h2>Project Screenshots</h2>

            <span>
              {String(activeIndex + 1).padStart(2, '0')}
              {' / '}
              {String(screenshots.length).padStart(2, '0')}
            </span>

          </div>


          <div className="screenshot-gallery">

            {/* Previous Button */}
            <button
              type="button"
              className="gallery-button gallery-previous"
              onClick={previousImage}
              disabled={screenshots.length <= 1}
              aria-label="Previous screenshot"
            >
              ‹
            </button>


            {/* Active Screenshot */}
            <img
              key={currentScreenshot.src}
              src={currentScreenshot.src}
              alt={currentScreenshot.alt}
              className="gallery-image"
            />


            {/* Next Button */}
            <button
              type="button"
              className="gallery-button gallery-next"
              onClick={nextImage}
              disabled={screenshots.length <= 1}
              aria-label="Next screenshot"
            >
              ›
            </button>

          </div>


          <p className="screenshot-caption">
            {currentScreenshot.alt}
          </p>

        </section>


        {/* Project Links */}
        <section className="details-links">

          <a href="https://aslymoulana2000-gen-ai-customer-churn-prediction-ass-app-tcwlv5.streamlit.app/"
             target="_blank"
             rel="noreferrer"
             className="details-link live-demo-link"
          >
            <span>View Live Demo</span>
            <span>↗</span>
          </a>

          <a
            href="https://github.com/aslymoulana2000/Gen-AI-Customer-Churn-Prediction-Assistant"
            target="_blank"
            rel="noreferrer"
            className="details-link github-link"
          >
            <span>View GitHub Repository</span>
            <span>↗</span>
          </a>

        </section>

      </main>

    </div>

  );
}

export default ProjectDetails;
