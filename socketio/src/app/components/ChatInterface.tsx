"use client";

import { useEffect, useState } from "react";
import { io } from "socket.io-client";

export default function ChatInterface() {
  const [socket, setSocket] = useState<any>(undefined);
  const [message, setMessage] = useState("");
  const [inbox, setInbox] = useState<string[]>([]);

  useEffect(() => {
    // connect to the server
    const socketInstance = io();

    // listen for incoming message
    socketInstance.on("message", (message: string) => {
      setInbox((prev) => [...prev, message]);
    });

    setSocket(socketInstance);

    return () => {
      socketInstance.disconnect();
    };
  }, []);

  const sendMessage = () => {
    if (socket) {
      socket.emit("message", message);
      setMessage("");
    }
  };

  return (
    <div>
      <h1>Live Chat</h1>

      <div>
        {inbox.map((msg, index) => (
          <div key={index}>{msg}</div>
        ))}
        {inbox.length === 0 && <p>No messages yet...</p>}
      </div>

      <div>
        <input
          type="text"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Type a message..."
        />
        <button
          onClick={sendMessage}
          className="bg-blue-600 hover:bg-blue-500 text-white px-4 py-2 rounded-lg transition-colors"
        >
          Send
        </button>
      </div>
    </div>
  );
}
