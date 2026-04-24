import CryptoJS from 'crypto-js';

export const generateEncryptionKey = () => {
  return Math.random().toString(36).substring(2, 15) + 
         Math.random().toString(36).substring(2, 15);
};

export const encryptFile = (content, key) => {
  try {
    return CryptoJS.AES.encrypt(content, key).toString();
  } catch (error) {
    console.error('Encryption error:', error);
    throw new Error('Failed to encrypt file');
  }
};

export const decryptFile = (encryptedContent, key) => {
  try {
    const decrypted = CryptoJS.AES.decrypt(encryptedContent, key).toString(CryptoJS.enc.Utf8);
    if (!decrypted) {
      throw new Error('Decryption returned empty result');
    }
    return decrypted;
  } catch (error) {
    console.error('Decryption error:', error);
    throw new Error('Failed to decrypt file. Wrong key?');
  }
};

export const generateFileHash = (content) => {
  return CryptoJS.SHA256(content).toString();
};

export const verifyFileIntegrity = (content, hash) => {
  const computedHash = generateFileHash(content);
  return computedHash === hash;
};