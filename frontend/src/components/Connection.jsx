import { useState } from 'react';
import './Connection.css';

const Connection = ({ status, connectedPeer, onConnect }) => {
  const [remotePeerId, setRemotePeerId] = useState('');

  const handleConnect = () => {
    onConnect(remotePeerId);
  };

  return (
    <div className="section">
      <h2>🔗 Connect to Peer</h2>
      <input
        type="text"
        placeholder="Enter remote Peer ID"
        value={remotePeerId}
        onChange={(e) => setRemotePeerId(e.target.value)}
      />
      <button onClick={handleConnect}>Connect</button>
      <div className="status">
        Status: <span className={`badge ${status}`}>{status}</span>
      </div>
      {connectedPeer && (
        <p className="info" style={{marginTop: '10px'}}>
          🟢 Connected to: {connectedPeer}
        </p>
      )}
    </div>
  );
};

export default Connection;