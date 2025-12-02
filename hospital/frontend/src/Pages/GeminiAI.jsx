import React, { useState } from "react";

export default function GeminiAI() {
  const [prompt, setPrompt] = useState("");
  const [response, setResponse] = useState("");
  const [loading, setLoading] = useState(false);

  const askAI = async () => {
    if (!prompt.trim()) {
      setResponse("Please enter a question.");
      return;
    }

    setLoading(true);
    setResponse("");

    try {
      const res = await fetch("http://localhost:8080/api/ai/ask", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ prompt }),
      });

      const text = await res.text();
      setResponse(text);
    } catch (err) {
      console.error(err);
      setResponse("Error calling AI");
    }

    setLoading(false);
  };

  return (
    <div className="p-6 max-w-3xl mx-auto mt-10">
      <h2 className="text-2xl font-bold mb-4">Ask AI (Gemini)</h2>

      <textarea
        className="w-full p-3 border rounded mb-4"
        rows="4"
        placeholder="Enter your question..."
        value={prompt}
        onChange={(e) => setPrompt(e.target.value)}
      />

      <button
        onClick={askAI}
        className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition"
      >
        {loading ? "Thinking..." : "Ask Gemini"}
      </button>

      {response && (
        <div className="mt-6 p-4 bg-gray-100 rounded shadow">
          <h3 className="font-semibold mb-2">AI Response:</h3>
          <p>{response}</p>
        </div>
      )}
    </div>
  );
}
