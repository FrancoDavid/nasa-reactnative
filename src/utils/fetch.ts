const API_KEY = "NSL853JlVwntHbNecg1tkwwqOJlu7mP98z6Y5blk";
const API_URL = "https://api.nasa.gov/planetary/apod";

export default async (urlParams: string = "") => {
  try {
    const response = await fetch(`${API_URL}?api_key=${API_KEY}${urlParams}`);
    const data = await response.json();

    return Promise.resolve(data);
  } catch (error) {
    console.error("Error fetching data from NASA API:", error);
    return Promise.reject(error);
  }
};
