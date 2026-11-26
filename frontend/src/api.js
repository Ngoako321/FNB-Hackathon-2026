const API_URL = (
    import.meta.env.VITE_API_URL || "https://linku-api-v8p8.onrender.com"
).replace(/\/$/, "");

export default API_URL;