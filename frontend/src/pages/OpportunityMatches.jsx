import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {faArrowLeft,faArrowRight,faBriefcase, faLocationDot, faMagnifyingGlass,faCheckCircle,faGraduationCap, faLightbulb, faChartLine,faWandMagicSparkles,faCircleExclamation, faSpinner,} from "@fortawesome/free-solid-svg-icons";
import "../styles/OpportunityMatches.css";
import API_URL from "../api";

function OpportunityMatches() {
    const [skills, setSkills] = useState([]);
    const [matches, setMatches] = useState([]);
    const [loading, setLoading] = useState(false);
    const [loadingSkills, setLoadingSkills] = useState(true);
    const [error, setError] = useState("");
    const [searched, setSearched] = useState(false);

    const user = JSON.parse(localStorage.getItem("linkuUser") || "null");

    useEffect(() => {
        async function loadSkills() {
            if (!user?.id) {
                setError("Please log in to view your opportunity matches.");
                setLoadingSkills(false);
                return;
            }

            try {
                const response = await fetch(`${API_URL}/users/${user.id}/skills`);

                const data = await response.json();

                if (!response.ok) {
                    throw new Error(
                        data.detail || "Could not load your saved skills."
                    );
                }

                setSkills(data.skills || []);
            }
            catch (err) {
                setError(
                    err.message || "Could not connect to the LinkU API."
                );

            } finally {
                setLoadingSkills(false);
            }
        }

        loadSkills();
    }, [user?.id]);

    async function findMatches() {
        if (skills.length === 0) {
            setError(
                "You haven't added any skills yet. Please add skills on your My Skills page first."
            );
            setSearched(false);
            return;
        }

        setLoading(true);
        setError("");
        setSearched(true);
        setMatches([]);

        try {
            const response = await fetch(`${API_URL}/match-opportunities`,
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json",
                    },
                    body: JSON.stringify({ skills }),
                }
            );

            const data = await response.json();

            if (!response.ok) {
                throw new Error(
                    data.detail || "Unable to find matches. Please try again."
                );
            }

            setMatches(Array.isArray(data) ? data : []);
        }
        catch (err) {
            setError(
                err.message || "Could not connect to the LinkU API."
            );
            setSearched(false);
        }
        finally {
            setLoading(false);
        }
    }

    return (
        <main className="matches-page">
            <div className="matches-container">
                <Link to="/dashboard" className="matches-back">
                    <FontAwesomeIcon icon={faArrowLeft} />
                    <span>Back to Dashboard</span>
                </Link>

                <section className="matches-hero">
                    <span className="matches-eyebrow">
                        <FontAwesomeIcon icon={faGraduationCap} />
                        YOUR CAREER JOURNEY
                    </span>

                    <h1>Find opportunities that match your skills.</h1>

                    <p>LinkU compares your saved skills with opportunity requirements and recommends opportunities that match your abilities.</p>

                    <div className="matches-hero-note">
                        <FontAwesomeIcon icon={faWandMagicSparkles} />
                        <span>
                            Personalised recommendations based on your skills
                        </span>
                    </div>
                </section>

                <section className="matches-form-card">
                    <div className="matches-form-heading">
                        <div className="matches-form-icon">
                            <FontAwesomeIcon icon={faChartLine} />
                        </div>

                        <div>
                            <h2>Your skills profile</h2>
                            <p> These skills are automatically loaded from your LinkU profile.
                            </p>
                        </div>
                    </div>

                    {loadingSkills ? (
                        <p className="matches-hint">
                            <FontAwesomeIcon icon={faSpinner} spin />
                            Loading your saved skills...
                        </p>
                    ) : skills.length === 0 ? (
                        <div className="matches-empty">
                            <h3>No skills added yet</h3>
                            <p>
                                Add your professional skills before
                                searching for opportunities.
                            </p>
                            <Link to="/my-skills" className="match-view-link">
                                Add My Skills
                                <FontAwesomeIcon icon={faArrowRight} />
                            </Link>
                        </div>
                    ) : (
                        <>
                            <div className="match-tags">
                                {skills.map((skill) => (
                                    <span className="match-tag" key={skill}>
                                        {skill}
                                    </span>
                                ))}
                            </div>

                            <p className="matches-hint">
                                {skills.length} saved skills in your profile.
                            </p>

                            <Link
                                to="/my-skills"
                                className="match-view-link"
                            >
                                Manage My Skills
                                <FontAwesomeIcon icon={faArrowRight} />
                            </Link>

                            <button
                                className="matches-submit"
                                type="button"
                                onClick={findMatches}
                                disabled={loading || loadingSkills}
                            >
                                {loading ? (
                                    <>
                                        <FontAwesomeIcon
                                            icon={faSpinner}
                                            spin
                                        />
                                        Finding matches...
                                    </>
                                ) : (
                                    <>
                                        <FontAwesomeIcon
                                            icon={faMagnifyingGlass}
                                        />
                                        Find My Matches
                                    </>
                                )}
                            </button>
                        </>
                    )}

                    {error && (
                        <p className="matches-error" role="alert">
                            <FontAwesomeIcon icon={faCircleExclamation} />
                            {error}
                        </p>
                    )}
                </section>

                {searched && !loading && !error && (
                    <section className="matches-results">
                        <div className="matches-results-heading">
                            <div>
                                <span className="matches-eyebrow">
                                    YOUR RECOMMENDATIONS
                                </span>
                                <h2>Your opportunity matches</h2>
                                <p>
                                    Opportunities are ranked by skills overlap.
                                </p>
                            </div>

                            <span className="matches-count">
                                {matches.length}{" "}
                                {matches.length === 1
                                    ? "opportunity"
                                    : "opportunities"}
                            </span>
                        </div>

                        {matches.length === 0 ? (
                            <div className="matches-empty">
                                <FontAwesomeIcon icon={faBriefcase} />
                                <h3>No opportunities available yet</h3>
                                <p>
                                    Check back later as more opportunities
                                    are added to LinkU.
                                </p>
                            </div>
                        ) : (
                            <div className="matches-list">
                                {matches.map((opportunity) => (
                                    <article
                                        className="match-card"
                                        key={opportunity.id}
                                    >
                                        <div className="match-card-top">
                                            <div className="match-card-title">
                                                <span className="match-type">
                                                    <FontAwesomeIcon
                                                        icon={faBriefcase}
                                                    />
                                                    {opportunity.type}
                                                </span>

                                                <h3>{opportunity.title}</h3>

                                                <p className="match-company">
                                                    {opportunity.company}
                                                </p>

                                                <p className="match-location">
                                                    <FontAwesomeIcon
                                                        icon={faLocationDot}
                                                    />
                                                    {opportunity.location}
                                                </p>
                                            </div>

                                            <div className="match-score">
                                                <div className="match-score-circle">
                                                    {opportunity.match_percentage}%
                                                </div>
                                                <span>Skills match</span>
                                            </div>
                                        </div>

                                        <p className="match-description">
                                            {opportunity.description}
                                        </p>

                                        <div className="match-skills-section">
                                            <h4>
                                                <FontAwesomeIcon
                                                    icon={faCheckCircle}
                                                />
                                                Skills you match
                                            </h4>

                                            <div className="match-tags">
                                                {opportunity.matching_skills?.length > 0 ? (
                                                    opportunity.matching_skills.map(
                                                        (skill) => (
                                                            <span
                                                                className="match-tag"
                                                                key={skill}
                                                            >
                                                                {skill}
                                                            </span>
                                                        )
                                                    )
                                                ) : (
                                                    <span className="match-no-skills">
                                                        No direct skill matches yet
                                                    </span>
                                                )}
                                            </div>
                                        </div>

                                        <div className="match-skills-section">
                                            <h4>
                                                <FontAwesomeIcon
                                                    icon={faLightbulb}
                                                />
                                                Skills to develop
                                            </h4>

                                            <div className="match-tags missing-tags">
                                                {opportunity.missing_skills?.length > 0 ? (
                                                    opportunity.missing_skills.map(
                                                        (skill) => (
                                                            <span
                                                                className="match-tag"
                                                                key={skill}
                                                            >
                                                                {skill}
                                                            </span>
                                                        )
                                                    )
                                                ) : (
                                                    <span className="match-no-skills">
                                                        You match all listed skills!
                                                    </span>
                                                )}
                                            </div>
                                        </div>

                                        <Link
                                            to={`/opportunities/${opportunity.id}`}
                                            className="match-view-link"
                                        >
                                            View opportunity and apply
                                            <FontAwesomeIcon
                                                icon={faArrowRight}
                                            />
                                        </Link>
                                    </article>
                                ))}
                            </div>
                        )}
                    </section>
                )}
            </div>
        </main>
    );
}

export default OpportunityMatches;
