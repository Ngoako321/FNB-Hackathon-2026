import API_URL from "../api";

// Fetch all opportunities
export async function getOpportunities() {
    const response = await fetch(`${API_URL}/opportunities`);

    if (!response.ok) {
        throw new Error("Unable to load opportunities.");
    }

    return response.json();
}

// Fetch one opportunity by ID
export async function getOpportunityById(id) {
    const response = await fetch(`${API_URL}/opportunities/${id}`);

    if (!response.ok) {
        if (response.status === 404) {
            throw new Error("This opportunity could not be found.");
        }

        throw new Error("Unable to load this opportunity.");
    }

    return response.json();
}