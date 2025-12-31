// web\src\lib\api.ts


const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000/api/v1';

export async function fetchApi(endpoint: string, options: RequestInit = {}) {
  const token = typeof window !== 'undefined' ? localStorage.getItem('token') : null;
  
  const headers = new Headers(options.headers);
  if (token) {
    headers.set('Authorization', `Bearer ${token}`);
  }
  if (!headers.has('Content-Type') && !(options.body instanceof FormData)) {
    headers.set('Content-Type', 'application/json');
  }

  const response = await fetch(`${API_URL}${endpoint}`, {
    ...options,
    headers,
  });

  if (response.status === 401 && typeof window !== 'undefined') {
    localStorage.removeItem('token');
    // Optional: redirect to login
  }

    return response;

  }

  

  export async function sendMessage(message: string, sessionId: string = 'default') {

    const response = await fetchApi('/chat/', {

      method: 'POST',

      body: JSON.stringify({ message, session_id: sessionId }),

    });

    if (!response.ok) throw new Error('Failed to send message');

    return response.json();

  }

  

  export async function getChatHistory(sessionId: string = 'default') {

    const response = await fetchApi(`/chat/history/${sessionId}`);

    if (!response.ok) throw new Error('Failed to get chat history');

    return response.json();

  }

  