
import { useState } from "react";
import { Link } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
    faArrowLeft,
    faPlus,
    faTrash,
    faCode,
    faSave,
} from "@fortawesome/free-solid-svg-icons";
import { useSkills } from "../hooks/useSkills";
import "../styles/MySkills.css";

function MySkills() {
    const {
        skills,
        loading,
        saving,
        error,
        message,
        saveSkills,
    } = useSkills();

    const [newSkill, setNewSkill] = useState("");

    function handleAddSkill() {
        const trimmedSkill = newSkill.trim();

        if (!trimmedSkill) return;

        const alreadyExists = skills.some(
            skill => skill.toLowerCase() === trimmedSkill.toLowerCase()
        );

        if (alreadyExists) {
            return;
        }

        saveSkills([...skills, trimmedSkill]);
        setNewSkill("");
    }

    function handleRemoveSkill(skillToRemove) {
        const updatedSkills = skills.filter(
            skill => skill !== skillToRemove
        );

        if (updatedSkills.length === 0) {
            return;
        }

        saveSkills(updatedSkills);
    }

    function handleSubmit(event) {
        event.preventDefault();
        handleAddSkill();
    }

    if (loading) {
        return <div className="skills-loading">Loading your skills...</div>;
    }

    return (
        <div className="skills-page">
            <header className="skills-header">
                <Link to="/dashboard" className="skills-back">
                    <FontAwesomeIcon icon={faArrowLeft} />
                    Dashboard
                </Link>

                <Link to="/" className="skills-logo">
                    Link<span>U</span>
                </Link>
            </header>

            <main className="skills-container">
                <div className="skills-heading">
                    <p>YOUR CAREER PROFILE</p>
                    <h1>My Skills</h1>
                    <span>
                        Add the skills you have to discover opportunities
                        that match your abilities.
                    </span>
                </div>

                <section className="skills-card">
                    <div className="skills-card-heading">
                        <div className="skills-heading-icon">
                            <FontAwesomeIcon icon={faCode} />
                        </div>

                        <div>
                            <h2>Your professional skills</h2>
                            <p>Manage the skills you want employers to see.</p>
                        </div>
                    </div>

                    <form onSubmit={handleSubmit} className="skills-form">
                        <input
                            type="text"
                            value={newSkill}
                            onChange={(event) => setNewSkill(event.target.value)}
                            placeholder="e.g. Python, SQL, Communication"
                        />

                        <button type="submit" disabled={saving || !newSkill.trim()}>
                            <FontAwesomeIcon icon={faPlus} />
                            Add skill
                        </button>
                    </form>

                    {error && <p className="skills-error">{error}</p>}
                    {message && <p className="skills-success">{message}</p>}

                    <div className="skills-list-heading">
                        <h3>Your skills</h3>
                        <span>{skills.length} added</span>
                    </div>

                    {skills.length === 0 ? (
                        <div className="skills-empty">
                            <p>You haven't added any skills yet.</p>
                            <span>Start by adding your first professional skill.</span>
                        </div>
                    ) : (
                        <div className="skills-list">
                            {skills.map((skill) => (
                                <div className="skill-item" key={skill}>
                                    <span>{skill}</span>

                                    <button
                                        type="button"
                                        onClick={() => handleRemoveSkill(skill)}
                                        disabled={saving || skills.length === 1}
                                        aria-label={`Remove ${skill}`}
                                        title={
                                            skills.length === 1
                                                ? "At least one skill is required"
                                                : "Remove skill"
                                        }
                                    >
                                        <FontAwesomeIcon icon={faTrash} />
                                    </button>
                                </div>
                            ))}
                        </div>
                    )}

                    <div className="skills-note">
                        <FontAwesomeIcon icon={faSave} />
                        Your skills are saved to your LinkU profile.
                    </div>
                </section>
            </main>
        </div>
    );
}

export default MySkills;
