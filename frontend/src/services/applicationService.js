import API_URL from "../api";

export async function submitApplication(applicationData) {
    const response = await fetch(`${API_URL}/applications`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify(applicationData),
    });

    const data = await response.json();

    if (!response.ok) {
        throw new Error(
            data.detail || "Unable to submit your application."
        );
    }

    return data;
}


// fetch all applications
export const getApplications = async (userId) => {
    const response = await fetch(`${API_URL}/applications?user_id=${userId}`);

    const data = await response.json();

    if (!response.ok) {
        throw new Error(
            data.detail || "Could not fetch applications."
        );
    }

    return data;
};