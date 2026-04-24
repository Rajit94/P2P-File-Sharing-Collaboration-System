import { useState, useRef } from 'react';
import { encryptFile, generateFileHash } from '../utils/encryption';
import { getFileIcon, formatFileSize } from '../utils/fileUtils';
import './FileTransfer.css';

const FileTransfer = ({ connRef, encryptionKey, isConnected }) => {
  const [selectedFile, setSelectedFile] = useState(null);
  const [isSending, setIsSending] = useState(false);
  const [progress, setProgress] = useState(0);
  const fileInputRef = useRef(null);

  const handleFileSelect = (e) => {
    const file = e.target.files[0];
    if (file) {
      setSelectedFile(file);
      console.log('File selected:', file.name, file.size, 'bytes');
    }
  };

  const sendFile = () => {
    if (!selectedFile) {
      alert('Please select a file first!');
      return;
    }

    if (!encryptionKey) {
      alert('Please generate/enter an encryption key first!');
      return;
    }

    if (!isConnected || !connRef.current) {
      alert('Please connect to a peer first!');
      return;
    }

    setIsSending(true);
    setProgress(0);

    const reader = new FileReader();

    reader.onload = (event) => {
      try {
        const fileContent = event.target.result;
        
        console.log('🔒 Encrypting file...');
        setProgress(30);
        
        const encryptedContent = encryptFile(fileContent, encryptionKey);
        setProgress(60);
        
        console.log('📊 Generating file hash...');
        const hash = generateFileHash(fileContent);
        setProgress(80);

        console.log('📡 Sending encrypted file...');
        connRef.current.send({
          type: 'file',
          name: selectedFile.name,
          size: selectedFile.size,
          content: encryptedContent,
          hash: hash,
          timestamp: new Date().toISOString(),
        });

        setProgress(100);
        
        setTimeout(() => {
          setIsSending(false);
          setProgress(0);
          setSelectedFile(null);
          if (fileInputRef.current) {
            fileInputRef.current.value = '';
          }
          alert('✅ File sent successfully!');
        }, 1000);

      } catch (error) {
        console.error('❌ Error sending file:', error);
        alert('Failed to send file: ' + error.message);
        setIsSending(false);
        setProgress(0);
      }
    };

    reader.onerror = () => {
      alert('Failed to read file!');
      setIsSending(false);
      setProgress(0);
    };

    reader.readAsDataURL(selectedFile);
  };

  return (
    <div className="section">
      <h2>📁 Send File</h2>
      
      <input
        ref={fileInputRef}
        type="file"
        onChange={handleFileSelect}
        disabled={!isConnected || isSending}
      />

      {selectedFile && (
        <div className="file-info-preview">
          <div className="preview-icon">{getFileIcon(selectedFile.name)}</div>
          <div className="preview-details">
            <p className="preview-name"><strong>{selectedFile.name}</strong></p>
            <p className="preview-size">{formatFileSize(selectedFile.size)}</p>
          </div>
        </div>
      )}

      <button 
        onClick={sendFile} 
        disabled={!selectedFile || !isConnected || isSending}
      >
        {isSending ? '📤 Sending...' : '📤 Send File'}
      </button>

      {isSending && (
        <div className="progress-container">
          <div className="progress-bar">
            <div className="progress-fill" style={{ width: `${progress}%` }}>
              {progress}%
            </div>
          </div>
          <p className="progress-text">Encrypting and sending file...</p>
        </div>
      )}

      {!isConnected && (
        <p className="warning">⚠️ Connect to a peer first to send files</p>
      )}
    </div>
  );
};

export default FileTransfer;