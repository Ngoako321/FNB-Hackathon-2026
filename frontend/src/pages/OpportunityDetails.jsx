import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowLeft, faBriefcase, faGraduationCap, faLocationDot, faBuilding, faCheckCircle, faPaperPlane, } from "@fortawesome/free-solid-svg-icons";
import useOpportunities from "../hooks/useOpportunities";
import useApplications from "../hooks/useApplications";
import "../styles/OpportunityDetails.css";

function OpportunityDetails() {
    const { id } = useParams();

    // opportunity data and loading states
    const { opportunity, loading, error } = useOpportunities(id);

    // application submission logic

    const {submitting, applicationMessage, applicationError, applyForOpportunity,} = useApplications();
    const [motivation, setMotivation] = useState("");

    const handleApplicationSubmit = async (event) => {
        event.preventDefault();
        await applyForOpportunity(id, motivation);
    };

    if (loading) {
        return (
            <div className="opportunity-details-page">
                <p className="details-message">
                    Loading opportunity details...
                </p>
            </div>
        );
    }

    if (error || !opportunity) {
        return (
            <div className="opportunity-details-page">
                <Link to="/opportunities" className="details-back-link">
                    <FontAwesomeIcon icon={faArrowLeft} />
                    Back to opportunities
                </Link>

                <div className="details-message">
                    <h2>Opportunity unavailable</h2>
                    <p>{error || "This opportunity could not be found."}</p>
                </div>
            </div>
        );
    }

    const skills = Array.isArray(opportunity.skills)
        ? opportunity.skills
        : [];

    return (
        <div className="opportunity-details-page">
            <header className="details-header">
                <Link to="/dashboard" className="details-logo">
                    Link<span>U</span>
                </Link>

                <Link to="/opportunities" className="details-back-link">
                    <FontAwesomeIcon icon={faArrowLeft} />
                    Back to opportunities
                </Link>
            </header>

            <main className="details-main">
                <p className="details-eyebrow">OPPORTUNITY DETAILS</p>

                <section className="details-hero">
                    <div className="details-icon">
                        <FontAwesomeIcon
                            icon={
                                opportunity.type === "Job"
                                    ? faBriefcase
                                    : faGraduationCap
                            }
                        />
                    </div>

                    <span className="details-type">
                        {opportunity.type}
                    </span>

                    <h1>{opportunity.title}</h1>

                    <p className="details-company">
                        <FontAwesomeIcon icon={faBuilding} />
                        {" "}{opportunity.company}
                    </p>

                    <p className="details-location">
                        <FontAwesomeIcon icon={faLocationDot} />
                        {" "}{opportunity.location}
                    </p>
                </section>

                <section className="details-card">
                    <h2>About this opportunity</h2>

                    <p className="details-description">
                        {opportunity.description}
                    </p>

                    <h2>Skills and requirements</h2>

                    {skills.length > 0 ? (
                        <div className="details-skills">
                            {skills.map((skill) => (
                                <span key={skill}>
                                    <FontAwesomeIcon icon={faCheckCircle} />
                                    {" "}{skill}
                                </span>
                            ))}
                        </div>
                    ) : (
                        <p>No specific skills have been listed.</p>
                    )}
                </section>

                <section className="details-card application-card">
                    <h2>Interested in this opportunity?</h2>

                    <p>
                        Review the requirements and explain why you
                        are interested in applying.
                    </p>

                    <form
                        className="application-form"
                        onSubmit={handleApplicationSubmit}
                    >
                        <label htmlFor="motivation">
                            Why do you want this opportunity?
                        </label>

                        <textarea
                            id="motivation"
                            value={motivation}
                            onChange={(event) =>
                                setMotivation(event.target.value)
                            }
                            placeholder="Tell us why you are interested..."
                            required
                        />

                        {applicationMessage && (
                            <p>{applicationMessage}</p>
                        )}

                        {applicationError && (
                            <p>{applicationError}</p>
                        )}

                        <button type="submit" disabled={submitting}>
                            <FontAwesomeIcon icon={faPaperPlane} />
                            {" "}
                            {submitting
                                ? "Submitting..."
                                : "Submit application"}
                        </button>
                    </form>
                </section>

                <Link
                    to="/opportunities"
                    className="details-return-button"
                >
                    <FontAwesomeIcon icon={faArrowLeft} />
                    Browse opportunities
                </Link>
            </main>
        </div>
    );
}

export default OpportunityDetails;