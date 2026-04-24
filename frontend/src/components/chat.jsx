import { useState, useRef, useEffect } from 'react';
import './Chat.css';

const Chat = ({ connRef, isConnected }) => {
  const [messages, setMessages] = useState([]);
  const [inputMessage, setInputMessage] = useState('');
  const chatContainerRef = useRef(null);

  useEffect(() => {
    if (chatContainerRef.current) {
      chatContainerRef.current.scrollTop = chatContainerRef.current.scrollHeight;
    }
  }, [messages]);

  const sendMessage = () => {
    if (!inputMessage.trim()) {
      return;
    }

    if (!isConnected || !connRef.current) {
      alert('Please connect to a peer first!');
      return;
    }

    const message = {
      type: 'message',
      content: inputMessage.trim(),
      timestamp: new Date().toISOString(),
    };

    try {
      
      connRef.current.send(message);
      
      setMessages(prev => [...prev, { ...message, isSent: true }]);
      setInputMessage('');
      console.log('📤 Message sent:', message.content);
    } catch (error) {
      console.error('Failed to send message:', error);
      alert('Failed to send message!');
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  const receiveMessage = (message) => {
    setMessages(prev => [...prev, { ...message, isSent: false }]);
    console.log('📨 Message received:', message.content);
  };

  useEffect(() => {
    if (connRef.current) {
      connRef.current.chatReceiveMessage = receiveMessage;
    }
  }, [connRef]);

  if (!isConnected) {
    return (
      <div className="section">
        <h2>💬 Secure Chat</h2>
        <p className="info">Connect to a peer to start chatting</p>
      </div>
    );
  }

  return (
    <div className="section">
      <h2>💬 Secure Chat</h2>
      
      <div className="chat-container" ref={chatContainerRef}>
        {messages.length === 0 ? (
          <p className="chat-empty">No messages yet. Start the conversation!</p>
        ) : (
          messages.map((msg, index) => (
            <div 
              key={index} 
              className={`chat-message ${msg.isSent ? 'sent' : 'received'}`}
            >
              <div className="message-content">{msg.content}</div>
              <div className="message-time">
                {new Date(msg.timestamp).toLocaleTimeString()}
              </div>
            </div>
          ))
        )}
      </div>

      <div className="chat-input-container">
        <input
          type="text"
          placeholder="Type a message..."
          value={inputMessage}
          onChange={(e) => setInputMessage(e.target.value)}
          onKeyPress={handleKeyPress}
          disabled={!isConnected}
        />
        <button onClick={sendMessage} disabled={!isConnected || !inputMessage.trim()}>
          Send
        </button>
      </div>
    </div>
  );
};

export default Chat;