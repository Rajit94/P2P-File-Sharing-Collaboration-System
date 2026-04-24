import { useState, useEffect, useRef } from 'react';
import { usePeer } from './hooks/usePeer';
import { decryptFile, verifyFileIntegrity } from './utils/encryption';
import PeerID from './components/PeerID';
import Connection from './components/Connection';
import EncryptionKey from './components/EncryptionKey';
import FileTransfer from './components/FileTransfer';
import ReceivedFiles from './components/ReceivedFiles';
import Chat from './components/chat';
import ActivityLog from './components/ActivityLog';
import './App.css';

function App() {
  const { peerId, status, connectedPeer, connRef, connectToPeer, setDataHandler } = usePeer();
  const [encryptionKey, setEncryptionKey] = useState('');
  const [receivedFiles, setReceivedFiles] = useState([]);
  const chatRef = useRef(null);

  // Setup data handler for receiving files and messages
  useEffect(() => {
    setDataHandler((data) => {
      console.log('📦 Data received in App:', data);
      
      if (data.type === 'file') {
        handleReceiveFile(data);
      } else if (data.type === 'message') {
        handleReceiveMessage(data);
      }
    });
  }, [setDataHandler, encryptionKey]);

  const handleReceiveFile = (data) => {
    if (!encryptionKey) {
      alert('❌ Cannot decrypt file: No encryption key set! Please enter the same key as the sender.');
      return;
    }

    try {
      console.log('🔓 Decrypting received file...');
      const decryptedContent = decryptFile(data.content, encryptionKey);

      console.log('✔️ Verifying file integrity...');
      const isVerified = verifyFileIntegrity(decryptedContent, data.hash);

      const fileData = {
        name: data.name,
        size: data.size,
        decryptedContent: decryptedContent,
        isVerified: isVerified,
        receivedAt: data.timestamp || new Date().toISOString(),
      };

      setReceivedFiles(prev => [fileData, ...prev]);
      
      console.log('✅ File received:', data.name);
      alert(`📥 New file received: ${data.name}`);

    } catch (error) {
      console.error('❌ Failed to decrypt file:', error);
      alert('❌ Failed to decrypt file. Make sure you have the SAME encryption key as the sender!');
    }
  };

  const handleReceiveMessage = (message) => {
    console.log('📨 Handling received message in App:', message);
    if (connRef.current && connRef.current.chatReceiveMessage) {
      connRef.current.chatReceiveMessage(message);
      console.log('✅ Message passed to Chat component');
    } else {
      console.error('❌ Chat component not ready to receive messages');
    }
  };

  const handleConnect = (remotePeerId) => {
    connectToPeer(remotePeerId);
  };

  // Check if connected
  const isConnected = status === 'connected' || (connRef.current && connectedPeer);

  return (
    <div className="app">
      <header className="header">
        <h1>🔒 Secure P2P File Sharing</h1>
        <p>End-to-End Encrypted File Transfer with Zero Server Storage</p>
      </header>

      <div className="container">
        <PeerID peerId={peerId} />
        
        <Connection 
          status={status}
          connectedPeer={connectedPeer}
          onConnect={handleConnect}
        />
        
        <EncryptionKey 
          encryptionKey={encryptionKey}
          onKeyChange={setEncryptionKey}
        />

        <FileTransfer 
          connRef={connRef}
          encryptionKey={encryptionKey}
          isConnected={isConnected}
        />

        <Chat 
          ref={chatRef}
          connRef={connRef}
          isConnected={isConnected}
        />

        <ReceivedFiles receivedFiles={receivedFiles} />

        <ActivityLog 
          isConnected={isConnected}
          connectedPeer={connectedPeer}
        />
      </div>
    </div>
  );
}

export default App;
