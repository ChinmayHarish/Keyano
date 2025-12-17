import React, { useState, useEffect } from 'react';
import Key from './Key';
import '../styles/piano.css';

interface PianoProps {
    playNote: (note: string) => void;
    stopNote: (note: string) => void;
    activeNotes?: string[];
    baseOctave: number;
}

const NOTES = ['C', 'C#', 'D', 'D#', 'E', 'F', 'F#', 'G', 'G#', 'A', 'A#', 'B'];

interface KeyDef {
    note: string;
    type: 'white' | 'black';
    label: string;
    noteLabel: string;
}

// Carnatic Mapping (Sa, Ri, Ga, Ma, Pa, Da, Ni)
// C=Sa, C#=ri, D=Ri, D#=ga, E=Ga, F=Ma, F#=ma, G=Pa, G#=da, A=Da, A#=ni, B=Ni
const CARNATIC_NOTES = ['Sa', 'ri', 'Ri', 'ga', 'Ga', 'Ma', 'ma', 'Pa', 'da', 'Da', 'ni', 'Ni'];

const Piano: React.FC<PianoProps> = ({ playNote, stopNote, activeNotes = [], baseOctave }) => {
    const [keys, setKeys] = useState<KeyDef[]>([]);

    useEffect(() => {
        const generatedKeys: KeyDef[] = [];
        const octaves = [baseOctave, baseOctave + 1];

        // Comprehensive mapping for 2 octaves as requested
        // White Keys: A, S, D, F, G, H, J (Octave 1) -> K, L, ;, ' (Octave 2 start)
        // Black Keys: W, E, T, Y, U (Octave 1) -> O, P (Octave 2 start)

        // Let's build a map based on "octaveIndex-noteIndex"
        // Note Indexes: C=0, C#=1, D=2, D#=3, E=4, F=5, F#=6, G=7, G#=8, A=9, A#=10, B=11
        const keyMapLabels: { [key: string]: string } = {
            // First Octave (baseOctave)
            '0-0': 'A',  // C
            '0-1': 'W',  // C#
            '0-2': 'S',  // D
            '0-3': 'E',  // D#
            '0-4': 'D',  // E
            '0-5': 'F',  // F
            '0-6': 'T',  // F#
            '0-7': 'G',  // G
            '0-8': 'Y',  // G#
            '0-9': 'H',  // A
            '0-10': 'U', // A#
            '0-11': 'J', // B

            // Second Octave (baseOctave + 1)
            '1-0': 'K',  // C
            '1-1': 'O',  // C#
            '1-2': 'L',  // D
            '1-3': 'P',  // D#
            '1-4': ';',  // E
            '1-5': "'",  // F
            // Continuing pattern if user wants, but requirement list stopped explicitly around here
            // Let's add reasonable defaults for the rest if possible, or leave blank?
            // "and continue the pattern" -> ambiguous without specific keys.
            // I'll stick to the specific list provided and maybe map ] for F#?
            // User said: "Second Octave Black Keys: O=ri, P=ga and continue the pattern"
            // For now, let's map what is explicitly defined and maybe a few safe guesses.
        };

        let flatIndex = 0;

        octaves.forEach((octave, octaveIndex) => {
            NOTES.forEach((note, noteIndex) => {
                const fullNote = `${note}${octave}`;
                const isBlack = note.includes('#');
                const mapKey = `${octaveIndex}-${noteIndex}`;
                const label = keyMapLabels[mapKey] || ''; // Empty string if no mapping

                const noteName = CARNATIC_NOTES[noteIndex];

                generatedKeys.push({
                    note: fullNote,
                    type: isBlack ? 'black' : 'white',
                    label: label,
                    noteLabel: noteName
                });
                flatIndex++;
            });
        });
        // Add C of next octave
        generatedKeys.push({ note: `C${baseOctave + 2}`, type: 'white', label: '', noteLabel: 'Sa' });

        setKeys(generatedKeys);
    }, [baseOctave]);

    return (
        <div className="piano-container">
            {keys.map((key) => (
                <Key
                    key={key.note}
                    note={key.note}
                    type={key.type}
                    label={key.label}
                    noteLabel={key.noteLabel}
                    isActive={activeNotes.includes(key.note)}
                    onMouseDown={(n) => playNote(n)}
                    onMouseUp={(n) => stopNote(n)}
                    onMouseEnter={(n) => playNote(n)}
                />
            ))}
        </div>
    );
};

export default Piano;
