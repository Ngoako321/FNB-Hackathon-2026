import { useState } from "react";
import { submitApplication } from "../services/applicationService";

export default function useApplications() {
    const [submitting, setSubmitting] = useState(false);
    const [applicationMessage, setApplicationMessage] = useState("");
    const [applicationError, setApplicationError] = useState("");

    const applyForOpportunity = async (opportunityId, motivation) => {
        setApplicationMessage("");
        setApplicationError("");

        // Get the logged-in user
        const savedUser = localStorage.getItem("linkuUser");

        if (!savedUser) {
            setApplicationError(
                "Please log in before applying for an opportunity."
            );
            return;
        }

        let user;

        try {
            user = JSON.parse(savedUser);
        } catch {
            setApplicationError(
                "Your login information is invalid. Please log in again."
            );
            return;
        }

        if (!user?.id) {
            setApplicationError(
                "Your user information is missing. Please log in again."
            );
            return;
        }

        if (!motivation.trim()) {
            setApplicationError(
                "Please explain why you want this opportunity."
            );
            return;
        }

        setSubmitting(true);

        try {
            await submitApplication({
                user_id: user.id,
                opportunity_id: Number(opportunityId),
                motivation: motivation.trim(),
            });

            setApplicationMessage(
                "Your application was submitted successfully!"
            );
        } catch (error) {
            console.error("Application submission error:", error);
            setApplicationError(
                error.message || "Unable to submit your application."
            );
        } finally {
            setSubmitting(false);
        }
    };

    return {
        submitting,
        applicationMessage,
        applicationError,
        applyForOpportunity,
    };
}
