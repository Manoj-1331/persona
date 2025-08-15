"use client";

import { useState } from "react";

export default function Home() {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [activePersona, setActivePersona] = useState("Hitesh"); // Default persona changed to Hitesh

  const sendMessage = async () => {
    if (!input.trim()) return;

    const userMessage = { sender: "You", text: input };
    const updatedMessages = [...messages, userMessage];
    setMessages(updatedMessages);
    setInput("");
    setIsLoading(true);

    try {
      const res = await fetch("/api/persona", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: input,
          persona: activePersona,
        }),
      });

      const data = await res.json();

      const aiMessage = { sender: activePersona, text: data.reply };
      setMessages([...updatedMessages, aiMessage]);
    } catch (err) {
      setMessages([
        ...updatedMessages,
        { sender: "System", text: "Error: Unable to get response." },
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  return (
    <div
      style={{
        padding: "20px",
        fontFamily: "Arial, sans-serif",
        maxWidth: "600px",
        margin: "auto",
      }}
    >
      <h1>Persona Chat</h1>

      <div style={{ marginBottom: "10px" }}>
        <button
          onClick={() => setActivePersona("Anirudh")}
          style={{
            marginRight: "10px",
            padding: "8px 16px",
            backgroundColor: activePersona === "Anirudh" ? "#007bff" : "#ccc",
            color: activePersona === "Anirudh" ? "white" : "black",
            border: "none",
            cursor: "pointer",
            borderRadius: "4px",
          }}
        >
          Anirudh
        </button>
        <button
          onClick={() => setActivePersona("Hitesh")} // Changed from Shruti to Hitesh
          style={{
            padding: "8px 16px",
            backgroundColor: activePersona === "Hitesh" ? "#007bff" : "#ccc",
            color: activePersona === "Hitesh" ? "white" : "black",
            border: "none",
            cursor: "pointer",
            borderRadius: "4px",
          }}
        >
          Hitesh
        </button>
      </div>

      <div
        style={{
          height: "300px",
          overflowY: "auto",
          border: "1px solid #ccc",
          padding: "10px",
          marginBottom: "10px",
          background: "#f9f9f9",
        }}
      >
        {messages.map((msg, idx) => (
          <div key={idx} style={{ marginBottom: "8px" }}>
            <strong>{msg.sender}:</strong> {msg.text}
          </div>
        ))}
        {isLoading && (
          <div>
            <em>...</em>
          </div>
        )}
      </div>

      <textarea
        value={input}
        onChange={(e) => setInput(e.target.value)}
        onKeyDown={handleKeyDown}
        rows="3"
        style={{
          width: "100%",
          padding: "10px",
          marginBottom: "10px",
          resize: "none",
          border: "1px solid #ccc",
          borderRadius: "4px",
        }}
        placeholder={`Ask ${activePersona} something...`}
      />

      <button
        onClick={sendMessage}
        style={{
          padding: "10px 20px",
          backgroundColor: "#007bff",
          color: "white",
          border: "none",
          cursor: "pointer",
          borderRadius: "4px",
        }}
        disabled={isLoading}
      >
        {isLoading ? "Sending..." : "Send"}
      </button>
    </div>
  );
}
