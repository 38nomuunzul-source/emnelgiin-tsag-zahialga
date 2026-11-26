// Админ эрхийн түр токен: нууц үгээр баталгаажсаны дараа HMAC-аар гарын үсэг зурсан хугацаатай токен олгоно.

const encoder = new TextEncoder();

function toBase64Url(bytes: Uint8Array): string {
  let binary = '';
  for (const byte of bytes) binary += String.fromCharCode(byte);
  return btoa(binary).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

function fromBase64Url(value: string): Uint8Array {
  const padded = value.replace(/-/g, '+').replace(/_/g, '/') + '='.repeat((4 - (value.length % 4)) % 4);
  const binary = atob(padded);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) bytes[i] = binary.charCodeAt(i);
  return bytes;
}

async function hmacKey(secret: string): Promise<CryptoKey> {
  return await crypto.subtle.importKey(
    'raw',
    encoder.encode(secret),
    { name: 'HMAC', hash: 'SHA-256' },
    false,
    ['sign', 'verify']
  );
}

export async function createAdminToken(secret: string, ttlMinutes = 720): Promise<string> {
  const expires = Date.now() + ttlMinutes * 60 * 1000;
  const key = await hmacKey(secret);
  const signature = new Uint8Array(await crypto.subtle.sign('HMAC', key, encoder.encode(`admin.${expires}`)));
  return `${expires}.${toBase64Url(signature)}`;
}

export async function verifyAdminToken(secret: string, token: string): Promise<boolean> {
  if (!secret || !token || typeof token !== 'string') return false;
  const [expiresRaw, signatureRaw] = token.split('.');
  const expires = Number(expiresRaw);
  if (!expires || !signatureRaw || Date.now() > expires) return false;
  try {
    const key = await hmacKey(secret);
    return await crypto.subtle.verify(
      'HMAC',
      key,
      fromBase64Url(signatureRaw),
      encoder.encode(`admin.${expires}`)
    );
  } catch {
    return false;
  }
}