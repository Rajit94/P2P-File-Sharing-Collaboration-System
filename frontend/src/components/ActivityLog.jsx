import { useState, useEffect } from 'react';
import './ActivityLog.css';

const ActivityLog = ({ isConnected, connectedPeer }) => {
  const [logs, setLogs] = useState([]);

  useEffect(() => {
    addLog('🚀 Application started', 'info');
  }, []);

  useEffect(() => {
    if (isConnected && connectedPeer) {
      addLog(`🟢 Connected to peer: ${connectedPeer.substring(0, 8)}...`, 'success');
    } else if (!isConnected && logs.length > 0) {
      addLog('🔴 Disconnected from peer', 'warning');
    }
  }, [isConnected, connectedPeer]);

  const addLog = (message, type = 'info') => {
    const newLog = {
      message,
      type,
      timestamp: new Date().toLocaleTimeString(),
    };
    setLogs(prev => [newLog, ...prev].slice(0, 10)); // Keep last 10 logs
  };

  return (
    <div className="section activity-log">
      <h2>📊 Activity Log</h2>
      <div className="logs-container">
        {logs.length === 0 ? (
          <p className="no-logs">No activity yet</p>
        ) : (
          logs.map((log, index) => (
            <div key={index} className={`log-item ${log.type}`}>
              <span className="log-time">{log.timestamp}</span>
              <span className="log-message">{log.message}</span>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default ActivityLog;