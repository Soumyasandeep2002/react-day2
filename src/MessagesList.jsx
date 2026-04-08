import { useState, useRef, useEffect } from 'react';

function MessagesList() {
  const [messages, setMessages] = useState([]);
  const bottomRef = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const addMessage = () => {
    const newMessage = `Message ${messages.length + 1}`;
    setMessages([...messages, newMessage]);
  };

  return (
    <div className="messages-container">
      <h3>Messages</h3>
      <div className="messages-list">
        {messages.map((msg, index) => (
          <div key={index} className="message">
            {msg}
          </div>
        ))}
        <div ref={bottomRef} />
      </div>
      <button onClick={addMessage} className="add-msg-btn">Add Message</button>
    </div>
  );
}

export default MessagesList;
