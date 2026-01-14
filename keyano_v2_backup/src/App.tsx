import { useState, useEffect } from 'react';
import './styles/themes.css';
import './styles/mobile.css';
import Piano from './components/Piano';
import Controls from './components/Controls';
import { useAudio } from './hooks/useAudio';

function App() {
    const { isLoaded, playNote, stopNote, controls, updateControl } = useAudio();
    const [activeNotes, setActiveNotes] = useState<string[]>([]);
    const [baseOctave, setBaseOctave] = useState(4);

    // Keyboard mapping
    const KEY_TO_NOTE: { [key: string]: { noteIndex: number, octaveOffset: number } } = {
        'a': { noteIndex: 0, octaveOffset: 0 }, // C
        'w': { noteIndex: 1, octaveOffset: 0 }, // C#
        's': { noteIndex: 2, octaveOffset: 0 }, // D
        'e': { noteIndex: 3, octaveOffset: 0 }, // D#
        'd': { noteIndex: 4, octaveOffset: 0 }, // E
        'f': { noteIndex: 5, octaveOffset: 0 }, // F
        't': { noteIndex: 6, octaveOffset: 0 }, // F#
        'g': { noteIndex: 7, octaveOffset: 0 }, // G
        'y': { noteIndex: 8, octaveOffset: 0 }, // G#
        'h': { noteIndex: 9, octaveOffset: 0 }, // A
        'u': { noteIndex: 10, octaveOffset: 0 }, // A#
        'j': { noteIndex: 11, octaveOffset: 0 }, // B
        'k': { noteIndex: 0, octaveOffset: 1 }, // C (+1)
        'o': { noteIndex: 1, octaveOffset: 1 }, // C#
        'l': { noteIndex: 2, octaveOffset: 1 }, // D
        'p': { noteIndex: 3, octaveOffset: 1 }, // D#
        ';': { noteIndex: 4, octaveOffset: 1 }, // E
        "'": { noteIndex: 5, octaveOffset: 1 }, // F
    };

    const NOTES = ['C', 'C#', 'D', 'D#', 'E', 'F', 'F#', 'G', 'G#', 'A', 'A#', 'B'];

    // Handle keyboard events
    const [pressedKeys, setPressedKeys] = useState<Set<string>>(new Set());

    // We need useEffect to bind listeners
    // Note: we need to use ref or dependency for current baseOctave if we want it dynamic
    // Or just put baseOctave in dependency array (might cause re-binds but fine)

    // Actually, using a specialized hook is better to avoid stale closures, 
    // but let's do it inside useEffect with dependency.

    useEffect(() => {
        const handleKeyDown = (e: KeyboardEvent) => {
            if (e.repeat) return;
            const key = e.key.toLowerCase();
            const mapping = KEY_TO_NOTE[key];

            if (mapping) {
                const noteName = NOTES[mapping.noteIndex];
                const octave = baseOctave + mapping.octaveOffset;
                const note = `${noteName}${octave}`;

                if (!pressedKeys.has(key)) {
                    playNote(note);
                    // Updating activeNotes handled by wrapper or locally? 
                    // playNote propagates audio.
                    // visual state needs update.
                    setActiveNotes(prev => [...new Set([...prev, note])]);
                    setPressedKeys(prev => new Set(prev).add(key));
                }
            }

            // Octave Shift shortcuts
            if (key === 'z') {
                setBaseOctave(prev => Math.max(1, prev - 1));
            }
            if (key === 'x') {
                setBaseOctave(prev => Math.min(7, prev + 1));
            }
        };

        const handleKeyUp = (e: KeyboardEvent) => {
            const key = e.key.toLowerCase();
            const mapping = KEY_TO_NOTE[key];
            if (mapping) {
                const noteName = NOTES[mapping.noteIndex];
                const octave = baseOctave + mapping.octaveOffset;
                const note = `${noteName}${octave}`;

                stopNote(note);
                setActiveNotes(prev => prev.filter(n => n !== note));
                setPressedKeys(prev => {
                    const newSet = new Set(prev);
                    newSet.delete(key);
                    return newSet;
                });
            }
        };

        window.addEventListener('keydown', handleKeyDown);
        window.addEventListener('keyup', handleKeyUp);
        return () => {
            window.removeEventListener('keydown', handleKeyDown);
            window.removeEventListener('keyup', handleKeyUp);
        };
    }, [baseOctave, playNote, stopNote, pressedKeys]); // Re-bind when octave changes or pressedKeys changes

    const handlePlayNote = (note: string) => {
        playNote(note);
        setActiveNotes(prev => [...new Set([...prev, note])]);
    };

    const handleStopNote = (note: string) => {
        stopNote(note);
        setActiveNotes(prev => prev.filter(n => n !== note));
    };

    // Safe wrapper for updateControl to match type signature
    const handleUpdateControl = (key: string, value: number | string) => {
        // We know the keys are valid from Controls component
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        updateControl(key as any, value);
    };

    const [theme, setTheme] = useState('neon');

    useEffect(() => {
        document.documentElement.setAttribute('data-theme', theme);
    }, [theme]);

    return (
        <div className="app-container">
            <header style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1rem' }}>
                <img src="/keyano-logo.png" alt="Keyano" className="app-logo" />
                {!isLoaded && <div className="loading">Loading Audio Engine...</div>}

                <div className="theme-selector">
                    <label style={{ marginRight: '10px', color: 'var(--text-secondary)' }}>Theme:</label>
                    <select
                        value={theme}
                        onChange={(e) => setTheme(e.target.value)}
                        style={{
                            padding: '5px 10px',
                            borderRadius: '4px',
                            border: '1px solid #555',
                            background: '#333',
                            color: 'white'
                        }}
                    >
                        <option value="neon">Neon Dark</option>
                        <option value="midnight">Midnight Purple</option>
                        <option value="ocean">Ocean Blue</option>
                        <option value="sunset">Sunset Warm</option>
                        <option value="classic">Classic Dark</option>
                    </select>
                </div>
            </header>

            {/* Mobile optimizations removed */}

            <main style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', width: '100%' }}>
                <Piano
                    playNote={handlePlayNote}
                    stopNote={handleStopNote}
                    activeNotes={activeNotes}
                    baseOctave={baseOctave}
                />

                <Controls
                    controls={controls}
                    updateControl={handleUpdateControl}
                    baseOctave={baseOctave}
                    setBaseOctave={setBaseOctave}
                />
            </main>
        </div>
    );
}

export default App;
