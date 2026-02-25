const BASE = 'http://localhost:5000/api/v1';

async function handleResponse(res: Response) {
  const json = await res.json().catch(() => ({}));
  if (!res.ok) throw json;
  return json;
}

export async function findUser(email: string) {
  const res = await fetch(`${BASE}/auth/recover/find`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email }),
  });
  return handleResponse(res);
}

export async function verifyOtp(token: string, otp: string) {
  const res = await fetch(`${BASE}/auth/recover/verify`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
    body: JSON.stringify({ otp }),
  });
  return handleResponse(res);
}

export async function resendOtp(token: string) {
  const res = await fetch(`${BASE}/auth/recover/resend`, {
    method: 'POST',
    headers: { Authorization: `Bearer ${token}` },
  });
  return handleResponse(res);
}

export async function resetPassword(token: string, password: string) {
  const res = await fetch(`${BASE}/auth/recover/reset`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
    body: JSON.stringify({ password }),
  });
  return handleResponse(res);
}
