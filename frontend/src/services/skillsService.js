import API_URL from "../api";

// retrieve a users saved skills
export const getUserSkills = async (userId) => {
    const response = await fetch(`${API_URL}/users/${userId}/skills`);

    const data = await response.json();

    if (!response.ok) {
        throw new Error(data.detail || "Could not load your skills.");
    }
    return data;
};

// save or update a users skills

export const updateUserSkills = async (userId, skills) => {
    const response = await fetch(`${API_URL}/users/${userId}/skills`,
        {
            method: "PUT",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify({ skills }),
        }
    );

    const data = await response.json();

    if (!response.ok) {
        throw new Error(data.detail || "Could not save your skills.");
    }

    return data;
};