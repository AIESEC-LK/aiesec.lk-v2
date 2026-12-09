"use client";

import { useEffect, useState } from "react";

/** Hello in the languages of the island first, then the rest of the network. */
const hellos: { word: string; lang: string; code: string }[] = [
  { word: "Hello", lang: "English", code: "en" },
  { word: "ආයුබෝවන්", lang: "Sinhala", code: "si" },
  { word: "வணக்கம்", lang: "Tamil", code: "ta" },
  { word: "Hola", lang: "Spanish", code: "es" },
  { word: "Bonjour", lang: "French", code: "fr" },
  { word: "नमस्ते", lang: "Hindi", code: "hi" },
  { word: "こんにちは", lang: "Japanese", code: "ja" },
  { word: "Xin chào", lang: "Vietnamese", code: "vi" },
  { word: "안녕하세요", lang: "Korean", code: "ko" },
  { word: "Merhaba", lang: "Turkish", code: "tr" },
  { word: "Olá", lang: "Portuguese", code: "pt" },
  { word: "Ciao", lang: "Italian", code: "it" },
  { word: "Hallo", lang: "German", code: "de" },
  { word: "你好", lang: "Chinese", code: "zh" },
  { word: "Jambo", lang: "Swahili", code: "sw" },
  { word: "مرحبا", lang: "Arabic", code: "ar" },
  { word: "Sawasdee", lang: "Thai", code: "th" },
  { word: "Hej", lang: "Swedish", code: "sv" },
];

/** A greeting that flips through languages, like the departures board in the loader. */
export function HelloCycle({ className = "" }: { className?: string }) {
  const [i, setI] = useState(0);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setInterval(() => setI((n) => (n + 1) % hellos.length), 1500);
    return () => window.clearInterval(id);
  }, []);

  const h = hellos[i];
  return (
    <span className={`flap inline-grid ${className}`} aria-label="Hello">
      <span key={h.word} lang={h.code} title={h.lang} aria-hidden className="flap-char whitespace-nowrap">
        {h.word}
      </span>
    </span>
  );
}
