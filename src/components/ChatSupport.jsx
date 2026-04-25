import { useState, useRef, useEffect } from 'react';
import { io } from 'socket.io-client';

const CHAT_URL = import.meta.env.VITE_CHAT_URL || 'http://localhost:3004';

export default function ChatSupport() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [connected, setConnected] = useState(false);
  const socketRef = useRef(null);
  const bottomRef = useRef(null);

  useEffect(() => {
    // Kết nối socket khi mở chat
    if (open && !socketRef.current) {
      const socket = io(CHAT_URL, { transports: ['websocket'] });
      socketRef.current = socket;

      socket.on('connect', () => setConnected(true));
      socket.on('disconnect', () => setConnected(false));

      socket.on('message', (data) => {
        setMessages((prev) => [...prev, data]);
      });
    }

    return () => {
      // Không disconnect khi đóng popup, giữ kết nối
    };
  }, [open]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, open]);

  const send = () => {
    const text = input.trim();
    if (!text) return;

    if (socketRef.current?.connected) {
      socketRef.current.emit('message', { text });
    } else {
      // Fallback khi BE chưa chạy
      setMessages((prev) => [...prev, { from: 'user', text }]);
      setTimeout(() => {
        setMessages((prev) => [
          ...prev,
          { from: 'bot', text: 'Cảm ơn bạn! Nhân viên sẽ phản hồi sớm. 😊' },
        ]);
      }, 800);
    }
    setInput('');
  };

  const handleKey = (e) => {
    if (e.key === 'Enter') send();
  };

  return (
    <div className="chat-wrapper">
      {open && (
        <div className="chat-box">
          <div className="chat-header">
            <span>
              💬 Chat hỗ trợ
              <span className={`chat-status ${connected ? 'online' : 'offline'}`}>
                {connected ? ' ● Online' : ' ● Offline'}
              </span>
            </span>
            <button className="chat-close" onClick={() => setOpen(false)}>✕</button>
          </div>
          <div className="chat-messages">
            {messages.length === 0 && (
              <div className="chat-msg bot">Xin chào! 👋 Tôi có thể giúp gì cho bạn?</div>
            )}
            {messages.map((msg, i) => (
              <div key={i} className={`chat-msg ${msg.from}`}>
                {msg.text}
              </div>
            ))}
            <div ref={bottomRef} />
          </div>
          <div className="chat-input-row">
            <input
              type="text"
              placeholder="Nhập tin nhắn..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKey}
            />
            <button onClick={send}>Gửi</button>
          </div>
        </div>
      )}
      <button className="chat-toggle" onClick={() => setOpen((v) => !v)}>
        💬
      </button>
    </div>
  );
}
