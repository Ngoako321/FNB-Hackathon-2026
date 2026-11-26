import { useEffect, useState } from "react";
import { getUserSkills, updateUserSkills } from "../services/skillsService";

export function useSkills() {
    const [skills, setSkills] = useState([]);
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [error, setError] = useState("");
    const [message, setMessage] = useState("");

    useEffect(() => {
        const fetchSkills = async () => {
            try {
                const savedUser = localStorage.getItem("linkuUser");

                if (!savedUser) {
                    throw new Error("Please log in to manage your skills.");
                }

                const user = JSON.parse(savedUser);

                if (!user.id) {
                    throw new Error("User information is missing. Please log in again.");
                }

                const data = await getUserSkills(user.id);
                setSkills(data.skills || []);
            } catch (err) {
                setError(err.message || "Could not load your skills.");
            } finally {
                setLoading(false);
            }
        };

        fetchSkills();
    }, []);

    const saveSkills = async (newSkills) => {
        setSaving(true);
        setError("");
        setMessage("");

        try {
            const savedUser = localStorage.getItem("linkuUser");

            if (!savedUser) {
                throw new Error("Please log in again.");
            }

            const user = JSON.parse(savedUser);

            if (!user.id) {
                throw new Error("User information is missing. Please log in again.");
            }

            const data = await updateUserSkills(user.id, newSkills);

            setSkills(data.skills || []);
            setMessage(data.message || "Skills saved successfully.");
        } catch (err) {
            setError(err.message || "Could not save your skills.");
        } finally {
            setSaving(false);
        }
    };

    return {skills,loading, saving, error,message, saveSkills,
    };
}