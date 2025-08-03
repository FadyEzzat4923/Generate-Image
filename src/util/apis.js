import { QueryClient } from "@tanstack/react-query";

export const queryClient = new QueryClient();

export async function user({ userData, mode }) {
  const response = await fetch(
    `https://generate-image-backend-production.up.railway.app/auth/${mode}`,
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(userData),
    }
  );

  if (!response.ok) {
    const errorData = await response.json();
    const error = new Error();
    error.message =
      errorData.message || "An error occurred during authentication";
    error.status = response.status;
    throw errorData;
  }

  return await response.json();
}
export async function generateImage({ token, data }) {
  const response = await fetch(
    "https://generate-image-backend-production.up.railway.app/generate-image",
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(data),
    }
  );

  if (!response.ok) {
    const errorData = await response.json();
    const error = new Error();
    error.message =
      errorData.message || "An error occurred while generating the image";
    error.status = response.status;
    throw errorData;
  }

  const blob = await response.blob();
  const imageURL = URL.createObjectURL(blob);
  return { image: imageURL };
}
