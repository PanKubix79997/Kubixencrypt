"use client";

import { useState } from "react";
import Link from "next/link";

export default function OTPEncryptPage() {
  const [message, setMessage] = useState("");
  const [key, setKey] = useState("");
  const [cipher, setCipher] = useState("");
  const [error, setError] = useState("");

  const alphabet = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";

  const generateKey = () => {
    const cleanMessage = message.toUpperCase().replace(/[^A-Z]/g, "");
    let newKey = "";
    for (let i = 0; i < cleanMessage.length; i++) {
      const randIndex = Math.floor(Math.random() * 26);
      newKey += alphabet[randIndex];
    }
    setKey(newKey);
    setError("");
  };

  const encryptOTP = () => {
    const cleanMessage = message.toUpperCase().replace(/[^A-Z]/g, "");
    const cleanKey = key.toUpperCase().replace(/[^A-Z]/g, "");

    if (cleanKey.length !== cleanMessage.length) {
      setError("Klucz musi mieć dokładnie tyle liter co wiadomość!");
      setCipher("");
      return;
    }

    let result = "";
    for (let i = 0; i < cleanMessage.length; i++) {
      const m = alphabet.indexOf(cleanMessage[i]);
      const k = alphabet.indexOf(cleanKey[i]);
      const c = (m + k) % 26;
      result += alphabet[c];
    }

    setCipher(result);
    setError("");
  };

  const copyToClipboard = () => {
    navigator.clipboard.writeText(cipher);
  };

  return (
    <main className="min-h-screen flex flex-col items-center justify-start p-8 space-y-6">
      <h1 className="text-2xl font-bold">Zaszyfruj wiadomość (OTP)</h1>

      <p className="font-bold">Wpisz wiadomość, którą chcesz zaszyfrować.</p>
      <textarea
        value={message}
        onChange={(e) => setMessage(e.target.value)}
        className="border rounded p-2 w-full max-w-lg h-24 font-mono font-bold"
        placeholder="Twoja wiadomość..."
      />

      <p className="font-bold">Tajny klucz (możesz wpisać lub wygenerować):</p>
      <div className="flex space-x-2">
        <input
          value={key}
          onChange={(e) => setKey(e.target.value.toUpperCase())}
          className="border rounded p-2 flex-1 font-mono font-bold"
          placeholder="Klucz..."
        />
        <button
          onClick={generateKey}
          className="bg-blue-600 text-white px-4 rounded font-bold"
        >
          Wygeneruj klucz
        </button>
      </div>

      <button
        onClick={encryptOTP}
        className="bg-green-600 text-white px-4 py-2 rounded font-bold"
      >
        Wygeneruj szyfr
      </button>

      {error && <p className="text-red-600 font-semibold font-bold">{error}</p>}

      {cipher && (
        <div className="flex flex-col space-y-2">
          <p className="font-mono font-bold text-xl bg-gray-200 p-2 rounded">
            Wygenerowany szyfr: {cipher}
          </p>
          <button
            onClick={copyToClipboard}
            className="bg-gray-800 text-white px-4 py-2 rounded font-bold"
          >
            Skopiuj szyfr
          </button>
        </div>
      )}

      <Link href="/decrypt" className="text-blue-700 underline mt-4 font-bold">
        Odszyfruj wiadomość
      </Link>
    </main>
  );
}