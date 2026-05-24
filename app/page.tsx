"use client";

import { useState } from "react";

export default function OTPXORPage() {
  const [message, setMessage] = useState("");
  const [key, setKey] = useState("");
  const [output, setOutput] = useState("");
  const [error, setError] = useState("");

  // 🔑 GENEROWANIE KLUCZA (crypto-safe)
  const generateKey = () => {
    if (!message) {
      setError("Najpierw wpisz wiadomość!");
      return;
    }

    const encoder = new TextEncoder();
    const msgBytes = encoder.encode(message);

    const randomBytes = crypto.getRandomValues(new Uint8Array(msgBytes.length));

    const base64Key = btoa(String.fromCharCode(...randomBytes));

    setKey(base64Key);
    setError("");
    setOutput("");
  };

  // 🔐 XOR OTP (szyfrowanie + deszyfrowanie to samo)
  const processOTP = () => {
    try {
      const encoder = new TextEncoder();
      const decoder = new TextDecoder();

      const msgBytes = encoder.encode(message);

      if (!key) {
        setError("Brak klucza!");
        return;
      }

      // base64 -> bytes
      const keyBytes = Uint8Array.from(atob(key), (c) =>
        c.charCodeAt(0)
      );

      if (keyBytes.length !== msgBytes.length) {
        setError(
          `Klucz musi mieć dokładnie ${msgBytes.length} bajtów (ma ${keyBytes.length})`
        );
        setOutput("");
        return;
      }

      const resultBytes = new Uint8Array(msgBytes.length);

      for (let i = 0; i < msgBytes.length; i++) {
        resultBytes[i] = msgBytes[i] ^ keyBytes[i]; // XOR 🔥
      }

      const resultBase64 = btoa(String.fromCharCode(...resultBytes));

      setOutput(resultBase64);
      setError("");
    } catch (e) {
      setError("Błąd podczas szyfrowania");
    }
  };

  return (
    <main className="min-h-screen flex flex-col items-center p-6 space-y-4">
      <h1 className="text-2xl font-bold">🔐 One Time Pad XOR</h1>

      {/* WIADOMOŚĆ */}
      <textarea
        className="border p-2 w-full max-w-xl h-32 font-mono"
        placeholder="Wpisz wiadomość (PL znaki, spacje, emoji OK)"
        value={message}
        onChange={(e) => setMessage(e.target.value)}
      />

      {/* KLUCZ */}
      <input
        className="border p-2 w-full max-w-xl font-mono"
        placeholder="Klucz (base64)"
        value={key}
        onChange={(e) => setKey(e.target.value)}
      />

      {/* BUTTONY */}
      <div className="flex gap-3">
        <button
          onClick={generateKey}
          className="bg-blue-600 text-white px-4 py-2 rounded font-bold"
        >
          🔑 Generuj klucz
        </button>

        <button
          onClick={processOTP}
          className="bg-green-600 text-white px-4 py-2 rounded font-bold"
        >
          🔐 Szyfruj / Odszyfruj
        </button>
      </div>

      {/* ERROR */}
      {error && (
        <p className="text-red-600 font-bold">{error}</p>
      )}

      {/* OUTPUT */}
      {output && (
        <div className="bg-gray-200 p-3 w-full max-w-xl break-all">
          <p className="font-bold">Wynik (base64):</p>
          <p className="font-mono">{output}</p>
        </div>
      )}
    </main>
  );
}