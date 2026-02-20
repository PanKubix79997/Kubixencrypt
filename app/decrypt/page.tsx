"use client";

import { useState } from "react";

export default function OTPDecryptPage() {
  const [cipher, setCipher] = useState("");
  const [key, setKey] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const alphabet = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";

  const decryptOTP = () => {
    const cleanCipher = cipher.toUpperCase().replace(/[^A-Z]/g, "");
    const cleanKey = key.toUpperCase().replace(/[^A-Z]/g, "");

    if (cleanKey.length !== cleanCipher.length) {
      setError("Klucz musi mieć dokładnie tyle liter co zaszyfrowana wiadomość!");
      setMessage("");
      return;
    }

    let result = "";
    for (let i = 0; i < cleanCipher.length; i++) {
      const c = alphabet.indexOf(cleanCipher[i]);
      const k = alphabet.indexOf(cleanKey[i]);
      const m = (c - k + 26) % 26;
      result += alphabet[m];
    }

    setMessage(result);
    setError("");
  };

  const copyToClipboard = () => {
    navigator.clipboard.writeText(message);
  };

  return (
    <main className="min-h-screen flex flex-col items-center justify-start p-8 space-y-6">
      <h1 className="text-2xl font-bold">Odszyfruj wiadomość (OTP)</h1>

      <p>Wpisz zaszyfrowaną wiadomość:</p>
      <textarea
        value={cipher}
        onChange={(e) => setCipher(e.target.value)}
        className="border rounded p-2 w-full max-w-lg h-24"
        placeholder="Zaszyfrowana wiadomość..."
      />

      <p>
        Wprowadź tajny klucz{" "}
        <span
          title="Jest to klucz, którego użyłeś do zaszyfrowania wiadomości. Jeżeli zapomniałeś tego klucza, to niestety nie jesteś w stanie odszyfrować wiadomości."
          className="cursor-help text-blue-600"
        >
          ⓘ
        </span>
      </p>
      <input
        value={key}
        onChange={(e) => setKey(e.target.value.toUpperCase())}
        className="border rounded p-2 w-full max-w-lg"
        placeholder="Tajny klucz..."
      />

      <button
        onClick={decryptOTP}
        className="bg-green-600 text-white px-4 py-2 rounded mt-2"
      >
        Odszyfruj wiadomość
      </button>

      {error && <p className="text-red-600 font-semibold">{error}</p>}

      {message && (
        <div className="flex flex-col space-y-2 mt-4">
          <p className="font-mono bg-gray-200 p-2 rounded">
            Odszyfrowana wiadomość: {message}
          </p>
          <button
            onClick={copyToClipboard}
            className="bg-gray-800 text-white px-4 py-2 rounded"
          >
            Skopiuj wiadomość
          </button>
        </div>
      )}
    </main>
  );
}