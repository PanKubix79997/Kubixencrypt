"use client";

import { useState } from "react";

export default function OTPDecryptPage() {
  const [cipher, setCipher] = useState("");
  const [key, setKey] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  // 🔓 XOR DECRYPT (to samo co encrypt)
  const decryptOTP = () => {
    try {
      if (!cipher || !key) {
        setError("Brak szyfrogramu lub klucza!");
        return;
      }

      // base64 → bytes
      const cipherBytes = Uint8Array.from(atob(cipher), (c) =>
        c.charCodeAt(0)
      );

      const keyBytes = Uint8Array.from(atob(key), (c) =>
        c.charCodeAt(0)
      );

      if (cipherBytes.length !== keyBytes.length) {
        setError(
          `Klucz musi mieć dokładnie ${cipherBytes.length} bajtów (ma ${keyBytes.length})`
        );
        setMessage("");
        return;
      }

      const resultBytes = new Uint8Array(cipherBytes.length);

      for (let i = 0; i < cipherBytes.length; i++) {
        resultBytes[i] = cipherBytes[i] ^ keyBytes[i]; // XOR 🔥
      }

      const decoder = new TextDecoder();
      const result = decoder.decode(resultBytes);

      setMessage(result);
      setError("");
    } catch (e) {
      setError("Błąd deszyfrowania (sprawdź base64)");
    }
  };

  const copyToClipboard = () => {
    navigator.clipboard.writeText(message);
  };

  return (
    <main className="min-h-screen flex flex-col items-center p-6 space-y-4">
      <h1 className="text-2xl font-bold">🔓 OTP XOR Decrypt</h1>

      {/* CIPHER */}
      <textarea
        className="border p-2 w-full max-w-xl h-28 font-mono"
        placeholder="Szyfrogram (base64)"
        value={cipher}
        onChange={(e) => setCipher(e.target.value)}
      />

      {/* KEY */}
      <input
        className="border p-2 w-full max-w-xl font-mono"
        placeholder="Klucz (base64)"
        value={key}
        onChange={(e) => setKey(e.target.value)}
      />

      {/* BUTTON */}
      <button
        onClick={decryptOTP}
        className="bg-green-600 text-white px-4 py-2 rounded font-bold"
      >
        🔓 Odszyfruj
      </button>

      {/* ERROR */}
      {error && (
        <p className="text-red-600 font-bold">{error}</p>
      )}

      {/* OUTPUT */}
      {message && (
        <div className="bg-gray-200 p-3 w-full max-w-xl break-all">
          <p className="font-bold">Wiadomość:</p>
          <p className="font-mono">{message}</p>

          <button
            onClick={copyToClipboard}
            className="mt-2 bg-black text-white px-3 py-1 rounded"
          >
            Kopiuj
          </button>
        </div>
      )}
    </main>
  );
}