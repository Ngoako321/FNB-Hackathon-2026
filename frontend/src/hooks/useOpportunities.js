import { useEffect, useState } from "react";
import { getOpportunityById } from "../services/opportunityService";

export default function useOpportunities(id) {
    const [opportunity, setOpportunity] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        const fetchOpportunity = async () => {
            setLoading(true);
            setError("");

            try {
                const data = await getOpportunityById(id);
                setOpportunity(data);
            }
            catch(err) {
                console.error("Error fetching opportunity:", err);
                setError(err.message || "Unable to load opportunity.");

            }
            finally {
                setLoading(false);
            }
        };
        fetchOpportunity();
    }, [id]);
    return { opportunity, loading, error};
}