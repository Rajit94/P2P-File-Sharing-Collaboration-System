import { getFileIcon, formatFileSize } from '../utils/fileUtils';
import './ReceivedFiles.css';

const ReceivedFiles = ({ receivedFiles }) => {
  const downloadFile = (file) => {
    try {
      const link = document.createElement('a');
      link.href = file.decryptedContent;
      link.download = file.name;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      console.log('💾 Downloaded:', file.name);
    } catch (error) {
      alert('Failed to download file: ' + error.message);
    }
  };

  if (receivedFiles.length === 0) {
    return null;
  }

  return (
    <div className="section">
      <h2>📥 Received Files ({receivedFiles.length})</h2>
      <div className="received-files-list">
        {receivedFiles.map((file, index) => (
          <div key={index} className="file-item">
            <div className="file-info">
              <div className="file-icon">{getFileIcon(file.name)}</div>
              <div className="file-details">
                <div className="file-name">{file.name}</div>
                <div className="file-meta">
                  {formatFileSize(file.size)}
                  {file.isVerified ? (
                    <span className="verified">✅ Verified</span>
                  ) : (
                    <span className="not-verified">⚠️ Integrity check failed</span>
                  )}
                </div>
                <div className="file-timestamp">
                  Received: {new Date(file.receivedAt).toLocaleString()}
                </div>
              </div>
            </div>
            <button onClick={() => downloadFile(file)} className="download-btn">
              ⬇️ Download
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ReceivedFiles;