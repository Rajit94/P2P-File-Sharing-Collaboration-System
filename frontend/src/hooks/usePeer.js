import { useState, useEffect, useRef } from 'react';
import Peer from 'peerjs';

export const usePeer = () => {
  const [peerId, setPeerId] = useState('');
  const [status, setStatus] = useState('disconnected');
  const [connectedPeer, setConnectedPeer] = useState('');
  
  const peerRef = useRef(null);
  const connRef = useRef(null);
  const dataHandlerRef = useRef(null);

  useEffect(() => {
    console.log('Initializing Peer...');
    const peer = new Peer();
    peerRef.current = peer;

    peer.on('open', (id) => {
      setPeerId(id);
      console.log('✅ My peer ID is:', id);
    });

    // Handle incoming connections
    peer.on('connection', (connection) => {
      console.log('📞 Incoming connection from:', connection.peer);
      
      // Store connection immediately
      connRef.current = connection;
      setConnectedPeer(connection.peer);
      setStatus('connected'); // Set status immediately for incoming
      
      // Setup handlers
      connection.on('data', (data) => {
        console.log('📨 Received data:', data);
        if (dataHandlerRef.current) {
          dataHandlerRef.current(data);
        }
      });

      connection.on('close', () => {
        console.log('❌ Connection closed');
        setStatus('disconnected');
        setConnectedPeer('');
        connRef.current = null;
      });

      connection.on('error', (err) => {
        console.error('❌ Connection error:', err);
      });
    });

    peer.on('error', (err) => {
      console.error('❌ Peer error:', err);
    });

    return () => {
      if (peer) peer.destroy();
    };
  }, []);

  const connectToPeer = (remotePeerId) => {
    if (!remotePeerId.trim()) {
      alert('Please enter a Peer ID!');
      return;
    }

    if (remotePeerId === peerId) {
      alert('You cannot connect to yourself!');
      return;
    }

    console.log('🔄 Connecting to:', remotePeerId);
    setStatus('connecting');

    const connection = peerRef.current.connect(remotePeerId);
    connRef.current = connection;

    connection.on('open', () => {
      console.log('✅ Connection opened with:', connection.peer);
      setStatus('connected');
      setConnectedPeer(connection.peer);
    });

    connection.on('data', (data) => {
      console.log('📨 Received data:', data);
      if (dataHandlerRef.current) {
        dataHandlerRef.current(data);
      }
    });

    connection.on('close', () => {
      console.log('❌ Connection closed');
      setStatus('disconnected');
      setConnectedPeer('');
      connRef.current = null;
    });

    connection.on('error', (err) => {
      console.error('❌ Connection error:', err);
      setStatus('disconnected');
      alert('Connection failed: ' + err);
    });
  };

  const setDataHandler = (handler) => {
    dataHandlerRef.current = handler;
  };

  return {
    peerId,
    status,
    connectedPeer,
    connRef,
    connectToPeer,
    setDataHandler,
  };
};