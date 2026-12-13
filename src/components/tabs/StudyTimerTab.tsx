import React, { useEffect, useRef, useState } from 'react';
import { CloudRain, Headphones, Pause, Play, RotateCcw, Volume2 } from 'lucide-react';

interface StudyTimerTabProps {
  completedSessions: number;
  setCompletedSessions: React.Dispatch<React.SetStateAction<number>>;
}

type TimerMode = 'focus' | 'short' | 'long';
type LofiPreset = 'rhodes' | 'matcha' | 'bells';

const MODE_CONFIG: Record<TimerMode, { label: string; minutes: number; color: string }> = {
  focus: { label: 'Focus Session', minutes: 25, color: '#D95375' },
  short: { label: 'Short Tea Break', minutes: 5, color: '#518763' },
  long: { label: 'Cozy Long Rest', minutes: 15, color: '#7F6BB2' },
};

const LOFI_CHORDS: Record<LofiPreset, number[][]> = {
  rhodes: [
    [174.61, 220.0, 261.63, 329.63], // Fmaj7
    [164.81, 196.0, 246.94, 293.66], // Em7
    [146.83, 174.61, 220.0, 261.63], // Dm7
    [130.81, 164.81, 196.0, 246.94], // Cmaj7
  ],
  matcha: [
    [196.0, 246.94, 293.66, 369.99], // Gmaj7
    [164.81, 196.0, 246.94, 293.66], // Em7
    [146.83, 185.0, 220.0, 261.63], // D7
    [130.81, 164.81, 196.0, 246.94], // Cmaj7
  ],
  bells: [
    [261.63, 329.63, 392.0, 493.88],
    [220.0, 261.63, 329.63, 392.0],
    [174.61, 220.0, 261.63, 329.63],
    [196.0, 246.94, 293.66, 349.23],
  ],
};

export const StudyTimerTab: React.FC<StudyTimerTabProps> = ({
  completedSessions,
  setCompletedSessions,
}) => {
  const [mode, setMode] = useState<TimerMode>('focus');
  const [secondsLeft, setSecondsLeft] = useState(MODE_CONFIG.focus.minutes * 60);
  const [running, setRunning] = useState(false);
  const [imgError, setImgError] = useState(false);

  // Lofi Web Audio synth state
  const [lofiPlaying, setLofiPlaying] = useState(false);
  const [rainEnabled, setRainEnabled] = useState(true);
  const [preset, setPreset] = useState<LofiPreset>('rhodes');
  const [volume, setVolume] = useState(0.45);

  const audioCtxRef = useRef<AudioContext | null>(null);
  const masterGainRef = useRef<GainNode | null>(null);
  const rainGainRef = useRef<GainNode | null>(null);
  const intervalRef = useRef<number | null>(null);

  const totalSeconds = MODE_CONFIG[mode].minutes * 60;
  const pct = Math.round(((totalSeconds - secondsLeft) / totalSeconds) * 100);

  // Pomodoro countdown effect
  useEffect(() => {
    if (!running) return;
    const id = window.setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          setRunning(false);
          if (mode === 'focus') {
            setCompletedSessions((s) => s + 1);
          }
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(id);
  }, [running, mode, setCompletedSessions]);

  // Keep master volume synced
  useEffect(() => {
    if (masterGainRef.current && audioCtxRef.current) {
      masterGainRef.current.gain.setTargetAtTime(
        volume * 0.4,
        audioCtxRef.current.currentTime,
        0.05
      );
    }
  }, [volume]);

  // Keep rain gain synced
  useEffect(() => {
    if (rainGainRef.current && audioCtxRef.current) {
      rainGainRef.current.gain.setTargetAtTime(
        rainEnabled ? 0.14 : 0,
        audioCtxRef.current.currentTime,
        0.1
      );
    }
  }, [rainEnabled]);

  const stopLofiAudio = () => {
    if (intervalRef.current) {
      window.clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
    if (audioCtxRef.current) {
      audioCtxRef.current.close().catch(() => {});
      audioCtxRef.current = null;
    }
    masterGainRef.current = null;
    rainGainRef.current = null;
    setLofiPlaying(false);
  };

  useEffect(() => {
    return () => {
      stopLofiAudio();
    };
  }, []);

  const startLofiAudio = (chosenPreset: LofiPreset = preset) => {
    stopLofiAudio();
    const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return;

    const ctx = new AudioCtx();
    audioCtxRef.current = ctx;

    const master = ctx.createGain();
    master.gain.value = volume * 0.4;
    master.connect(ctx.destination);
    masterGainRef.current = master;

    // Gentle filtered rain noise
    const bufferSize = ctx.sampleRate * 2;
    const noiseBuffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const output = noiseBuffer.getChannelData(0);
    let lastOut = 0.0;
    for (let i = 0; i < bufferSize; i += 1) {
      const white = Math.random() * 2 - 1;
      output[i] = (lastOut + 0.02 * white) / 1.02;
      lastOut = output[i];
      output[i] *= 2.5;
    }
    const rainSource = ctx.createBufferSource();
    rainSource.buffer = noiseBuffer;
    rainSource.loop = true;

    const rainFilter = ctx.createBiquadFilter();
    rainFilter.type = 'bandpass';
    rainFilter.frequency.value = 950;
    rainFilter.Q.value = 0.7;

    const rainGain = ctx.createGain();
    rainGain.gain.value = rainEnabled ? 0.14 : 0;
    rainGainRef.current = rainGain;

    rainSource.connect(rainFilter);
    rainFilter.connect(rainGain);
    rainGain.connect(master);
    rainSource.start();

    // Warm lofi chord loop
    const chords = LOFI_CHORDS[chosenPreset];
    let chordIndex = 0;

    const playChord = () => {
      if (!audioCtxRef.current || !masterGainRef.current) return;
      const now = ctx.currentTime;
      const freqs = chords[chordIndex % chords.length];
      chordIndex += 1;

      freqs.forEach((freq, idx) => {
        const osc = ctx.createOscillator();
        const filter = ctx.createBiquadFilter();
        const env = ctx.createGain();

        osc.type = chosenPreset === 'bells' ? 'sine' : 'triangle';
        osc.frequency.setValueAtTime(freq, now);

        filter.type = 'lowpass';
        filter.frequency.setValueAtTime(chosenPreset === 'matcha' ? 850 : 1100, now);

        const startOffset = idx * 0.04;
        env.gain.setValueAtTime(0.0001, now + startOffset);
        env.gain.linearRampToValueAtTime(0.11, now + startOffset + 0.12);
        env.gain.exponentialRampToValueAtTime(0.001, now + startOffset + 2.6);

        osc.connect(filter);
        filter.connect(env);
        env.connect(master);

        osc.start(now + startOffset);
        osc.stop(now + startOffset + 2.7);
      });
    };

    playChord();
    intervalRef.current = window.setInterval(playChord, 2800);
    setLofiPlaying(true);
  };

  const toggleLofi = () => {
    if (lofiPlaying) {
      stopLofiAudio();
    } else {
      startLofiAudio(preset);
    }
  };

  const switchPreset = (next: LofiPreset) => {
    setPreset(next);
    if (lofiPlaying) {
      startLofiAudio(next);
    }
  };

  const switchMode = (nextMode: TimerMode) => {
    setRunning(false);
    setMode(nextMode);
    setSecondsLeft(MODE_CONFIG[nextMode].minutes * 60);
  };

  const mins = String(Math.floor(secondsLeft / 60)).padStart(2, '0');
  const secs = String(secondsLeft % 60).padStart(2, '0');

  const radius = 84;
  const circumference = 2 * Math.PI * radius;
  const strokeOffset = circumference - (pct / 100) * circumference;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
      {/* Left: Cute Pomodoro Clock */}
      <section className="lg:col-span-7 bg-white rounded-2xl border border-[#E8DFD3] p-6 flex flex-col items-center justify-between gap-6">
        <div className="w-full flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="font-display text-2xl font-semibold text-[#2D2622]">
              Cozy Pomodoro Clock
            </h2>
            <p className="text-xs text-[#73665E]">
              Completed focus sessions today:{' '}
              <span className="font-mono tabular-nums font-semibold text-[#2D2622]">
                {completedSessions}
              </span>
            </p>
          </div>

          <div className="flex items-center gap-1 p-1 bg-[#F5EFE6] rounded-xl">
            {(Object.keys(MODE_CONFIG) as TimerMode[]).map((m) => (
              <button
                key={m}
                type="button"
                onClick={() => switchMode(m)}
                className={`px-3 py-1.5 text-xs font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  mode === m ? 'bg-white text-[#2D2622] shadow-sm' : 'text-[#73665E]'
                }`}
              >
                {MODE_CONFIG[m].label}
              </button>
            ))}
          </div>
        </div>

        {/* Circular SVG Pomodoro Dial */}
        <div className="relative w-56 h-56 flex items-center justify-center">
          <svg viewBox="0 0 200 200" className="w-full h-full -rotate-90">
            <circle cx="100" cy="100" r={radius} fill="#FAF7F2" stroke="#EAE1D3" strokeWidth="12" />
            <circle
              cx="100"
              cy="100"
              r={radius}
              fill="none"
              stroke={MODE_CONFIG[mode].color}
              strokeWidth="12"
              strokeLinecap="round"
              strokeDasharray={circumference}
              strokeDashoffset={strokeOffset}
              className="transition-all duration-500 ease-linear"
            />
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <span className="font-mono text-4xl font-semibold text-[#2D2622] tabular-nums">
              {mins}:{secs}
            </span>
            <span className="text-xs text-[#73665E] mt-1">{MODE_CONFIG[mode].label}</span>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => setRunning((r) => !r)}
            className="inline-flex items-center gap-2 px-6 py-2.5 text-sm font-semibold rounded-xl bg-[#D95375] text-white hover:bg-[#C44465] transition-colors cursor-pointer"
          >
            {running ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
            {running ? 'Pause' : 'Start Focus'}
          </button>
          <button
            type="button"
            onClick={() => {
              setRunning(false);
              setSecondsLeft(MODE_CONFIG[mode].minutes * 60);
            }}
            aria-label="Reset timer"
            className="inline-flex items-center gap-1.5 px-4 py-2.5 text-sm font-medium rounded-xl bg-[#FAF7F2] border border-[#DED4C6] text-[#2D2622] hover:bg-[#F0E8DC] transition-colors cursor-pointer"
          >
            <RotateCcw className="w-4 h-4" />
            Reset
          </button>
        </div>
      </section>

      {/* Right: Lofi Background Music Studio */}
      <section className="lg:col-span-5 bg-white rounded-2xl border border-[#E8DFD3] p-5 sm:p-6 flex flex-col justify-between gap-5">
        <div className="relative rounded-2xl overflow-hidden border border-[#E8DFD3] h-48 bg-[#EFE8DC]">
          {!imgError ? (
            <img
              src="/src/assets/images/cozy_study_window_1797153836310.jpg"
              alt="Cozy rainy window study desk with glowing brass lamp, notebook, headphones, and sleeping cat"
              referrerPolicy="no-referrer"
              onError={() => setImgError(true)}
              className="w-full h-full object-cover"
            />
          ) : (
            <div className="w-full h-full bg-gradient-to-br from-[#F3E1C9] to-[#D4C5B4]" />
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-[#241D18]/80 via-transparent to-transparent" />
          <div className="absolute bottom-3 left-4 right-4 text-white">
            <div className="text-xs text-[#F5DFD0]">Built-in Web Audio Ambience</div>
            <div className="font-display text-lg font-semibold">Rainy Window Lofi Radio</div>
          </div>
        </div>

        <div className="space-y-4">
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-2 text-sm font-semibold text-[#2D2622]">
              <Headphones className="w-4 h-4 text-[#518763]" />
              <span>Soundscape Channel</span>
            </div>
            <button
              type="button"
              onClick={toggleLofi}
              className={`inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold rounded-xl transition-colors cursor-pointer ${
                lofiPlaying
                  ? 'bg-[#518763] text-white hover:bg-[#437253]'
                  : 'bg-[#2D2622] text-white hover:bg-[#433933]'
              }`}
            >
              {lofiPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
              {lofiPlaying ? 'Pause Music' : 'Play Lofi'}
            </button>
          </div>

          <div className="grid grid-cols-3 gap-2">
            {[
              { id: 'rhodes' as const, label: 'Warm Rhodes' },
              { id: 'matcha' as const, label: 'Matcha Pads' },
              { id: 'bells' as const, label: 'Study Bells' },
            ].map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => switchPreset(item.id)}
                className={`px-3 py-2 text-xs font-medium rounded-xl border transition-colors cursor-pointer ${
                  preset === item.id
                    ? 'bg-[#EFF6F1] border-[#8EC09F] text-[#315C40]'
                    : 'bg-[#FAF7F2] border-[#ECE4D8] text-[#73665E]'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>

          <div className="flex items-center justify-between gap-4 pt-2 border-t border-[#EFE8DC]">
            <button
              type="button"
              onClick={() => setRainEnabled((v) => !v)}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-xl border transition-colors cursor-pointer ${
                rainEnabled
                  ? 'bg-[#EFF5FA] border-[#B6D2E8] text-[#2D5373]'
                  : 'bg-[#FAF7F2] border-[#ECE4D8] text-[#73665E]'
              }`}
            >
              <CloudRain className="w-3.5 h-3.5" />
              Soft Rain {rainEnabled ? 'On' : 'Off'}
            </button>

            <div className="flex items-center gap-2 flex-1 max-w-[180px]">
              <Volume2 className="w-4 h-4 text-[#73665E] shrink-0" />
              <input
                type="range"
                min={0.05}
                max={1}
                step={0.05}
                value={volume}
                onChange={(e) => setVolume(Number(e.target.value))}
                aria-label="Lofi volume"
                className="w-full accent-[#518763] cursor-pointer"
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
