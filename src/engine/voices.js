// Browser-native Voiced Character Synthesis Engine (Web Speech API)
// Gives distinct vocal profiles to Miles, Clara, Elena, Neighbor, Echo, and The Chorus.

const PROFILES = {
  miles:    { gender: 'male',   pitch: 0.78, rate: 0.88 },
  clara:    { gender: 'female', pitch: 1.14, rate: 1.03 },
  elena:    { gender: 'female', pitch: 0.94, rate: 0.96 },
  neighbor: { gender: 'male',   pitch: 1.06, rate: 1.12 },
  echo:     { gender: 'female', pitch: 1.02, rate: 1.04 },
  chorus:   { gender: 'male',   pitch: 0.84, rate: 0.86 }
};

export class VoiceEngine {
  constructor() {
    this.enabled = true;
    this.volume = 0.85;
    this.voices = [];
    this.supported = typeof window !== 'undefined' && 'speechSynthesis' in window;
    if (this.supported) {
      this._loadVoices();
      window.speechSynthesis.onvoiceschanged = () => this._loadVoices();
    }
  }

  _loadVoices() {
    this.voices = window.speechSynthesis.getVoices() || [];
  }

  _pickVoice(gender) {
    if (!this.voices.length) this._loadVoices();
    const en = this.voices.filter(v => /^en/i.test(v.lang));
    const pool = en.length ? en : this.voices;
    if (!pool.length) return null;

    const femaleRx = /samantha|victoria|karen|moira|tessa|aria|jenny|zira|google us english|female|woman/i;
    const maleRx = /daniel|alex|fred|david|mark|guy|arthur|oliver|google uk english male|male|man/i;

    if (gender === 'female') {
      return pool.find(v => femaleRx.test(v.name)) || pool[0];
    }
    return pool.find(v => maleRx.test(v.name)) || pool[Math.min(1, pool.length - 1)] || pool[0];
  }

  speak(text, profileKey = 'chorus') {
    if (!this.supported || !this.enabled || this.volume <= 0.01) return;
    this.stop();
    const clean = (text || '').replace(/\[.*?\]/g, '').trim();
    if (!clean) return;

    const p = PROFILES[profileKey] || PROFILES.chorus;
    const utt = new SpeechSynthesisUtterance(clean);
    const v = this._pickVoice(p.gender);
    if (v) utt.voice = v;
    utt.pitch = p.pitch;
    utt.rate = p.rate;
    utt.volume = Math.max(0, Math.min(1, this.volume));
    window.speechSynthesis.speak(utt);
  }

  stop() {
    if (this.supported) window.speechSynthesis.cancel();
  }
}
