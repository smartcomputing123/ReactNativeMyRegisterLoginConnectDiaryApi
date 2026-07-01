export const API_URL = "https://224948ca-c913-44f3-8b45-a54c04c2ff5c-00-2kl400ufns9zh.sisko.replit.dev/diary/api.php";

export async function postApi(data) {
  const response = await fetch(API_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
  });

  return await response.json();
}

export async function getApi(params) {
  const query = new URLSearchParams(params).toString();

  const response = await fetch(`${API_URL}?${query}`, {
    method: "GET",
  });

  return await response.json();
}
