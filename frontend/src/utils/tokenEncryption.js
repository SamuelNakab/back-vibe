import CryptoJS from 'crypto-js';

// Use a secret key for encryption (in production, this should be in an environment variable)
// For now, we'll use a combination of a fixed key and some browser-specific data
const getEncryptionKey = () => {
  // In a real app, this should come from environment variables
  // For now, we use a combination that makes it harder to tamper
  const baseKey = import.meta.env.VITE_ENCRYPTION_KEY || 'burger-tic-secret-key-2024';
  // Add some browser fingerprinting to make it harder to copy tokens between browsers
  const userAgent = navigator.userAgent;
  return `${baseKey}-${userAgent.substring(0, 20)}`;
};

export const encryptToken = (token) => {
  if (!token) return null;
  try {
    const encrypted = CryptoJS.AES.encrypt(token, getEncryptionKey()).toString();
    return encrypted;
  } catch (error) {
    console.error('Error encrypting token:', error);
    return null;
  }
};

export const decryptToken = (encryptedToken) => {
  if (!encryptedToken) return null;
  try {
    const decrypted = CryptoJS.AES.decrypt(encryptedToken, getEncryptionKey());
    const token = decrypted.toString(CryptoJS.enc.Utf8);
    // If decryption fails, the token will be empty
    if (!token) {
      console.error('Failed to decrypt token - invalid or corrupted');
      return null;
    }
    return token;
  } catch (error) {
    console.error('Error decrypting token:', error);
    return null;
  }
};

