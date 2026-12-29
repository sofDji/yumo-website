'use client';

import { useEffect, useState } from 'react';

/** Reads Japanese aloud with the device's Japanese voice, if it has one. */
export function speak(text: string) {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
  window.speechSynthesis.cancel();
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = 'ja-JP';
  utterance.rate = 0.8;
  const voice = window.speechSynthesis.getVoices().find((v) => v.lang.replace('_', '-').startsWith('ja'));
  if (voice) utterance.voice = voice;
  window.speechSynthesis.speak(utterance);
}

export function useCanSpeak() {
  const [can, setCan] = useState(false);
  useEffect(() => setCan('speechSynthesis' in window), []);
  return can;
}
