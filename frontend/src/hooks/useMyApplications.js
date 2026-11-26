
import { useEffect, useState } from "react";
import { getApplications } from "../services/applicationService";
import { getOpportunities } from "../services/opportunityService";

export function useMyApplications() {
    const [applications, setApplications] = useState([]);
    const [opportunities, setOpportunities] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        const fetchData = async () => {
            try {
                const savedUser = localStorage.getItem("linkuUser");

                if (!savedUser) {
                    throw new Error("Please log in to view your applications.");
                }

                const user = JSON.parse(savedUser);

                if (!user.id) {
                    throw new Error("User information is missing. Please log in again.");
                }

                const [applicationData, opportunityData] = await Promise.all([
                    getApplications(user.id),
                    getOpportunities(),
                ]);

                setApplications(applicationData);
                setOpportunities(opportunityData);
            } catch (err) {
                setError(err.message || "Could not load your applications.");
            } finally {
                setLoading(false);
            }
        };

        fetchData();
    }, []);

    return {applications, opportunities, loading, error,};
}
