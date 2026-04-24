import { generateEncryptionKey } from '../utils/encryption';
import './EncryptionKey.css';

const EncryptionKey = ({ encryptionKey, onKeyChange }) => {
  const handleGenerateKey = () => {
    const key = generateEncryptionKey();
    onKeyChange(key);
    alert('🔑 Key generated! Copy and share it with your peer through a different channel.');
  };

  const handleCopyKey = () => {
    if (!encryptionKey) {
      alert('Please generate a key first!');
      return;
    }
    navigator.clipboard.writeText(encryptionKey);
    alert('✅ Encryption key copied to clipboard!');
  };

  return (
    <div className="section">
      <h2>🔑 Encryption Key</h2>
      <input
        type="text"
        placeholder="Enter or generate encryption key"
        value={encryptionKey}
        onChange={(e) => onKeyChange(e.target.value)}
      />
      <button onClick={handleGenerateKey}>🎲 Generate Key</button>
      <button onClick={handleCopyKey}>📋 Copy Key</button>
      {encryptionKey && (
        <div className="key-display">
          🔑 Current Key: {encryptionKey}
        </div>
      )}
      <p className="warning">
        ⚠️ IMPORTANT: Both peers must use the SAME encryption key. 
        Share this key through a separate secure channel!
      </p>
    </div>
  );
};

export default EncryptionKey;