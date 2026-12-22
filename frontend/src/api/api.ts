interface ApiOptions extends RequestInit {}
const baseURL = import.meta.env.VITE_API_URL;
export async function apiFetch<T>(endpoint: string, options: ApiOptions): Promise<T> {
  try {
    const response = await fetch(`${baseURL}${endpoint}`, {
      ...options,
      headers: {
        'Content-Type': 'application/json',
        ...options?.headers,
      },
    });
    if (!response.ok) {
      const text = await response.json();
      throw new Error(`${text.messageError}`);
    }
    return response.json();
  } catch (error: any) {
    throw new Error(error.message);
  }
}
