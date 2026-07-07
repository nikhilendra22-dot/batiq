const API_URL = "http://localhost:3000";

export async function getScenario() {
  const response = await fetch(`${API_URL}/scenario`);

  if (!response.ok) {
    throw new Error("Failed to fetch scenario");
  }

  return response.json();
}