import { useState } from 'react';
import './PeerID.css';

const PeerID = ({ peerId }) => {
  const [copied, setCopied] = useState(false);

  const copyPeerId = () => {
    if (!peerId) return;
    navigator.clipboard.writeText(peerId);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="section">
      <h2>🆔 Your Peer ID</h2>
      <div className="peer-id-container">
        <div className="peer-id-box">
          {peerId || 'Generating...'}
        </div>
        <button 
          onClick={copyPeerId} 
          disabled={!peerId}
          className={copied ? 'copied' : ''}
        >
          {copied ? '✅ Copied!' : '📋 Copy ID'}
        </button>
      </div>
      <p className="info">💡 Share this ID with others to establish a secure connection</p>
    </div>
  );
};

export default PeerID;