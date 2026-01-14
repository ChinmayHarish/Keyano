import { useEffect, useRef, useState, useCallback } from 'react';
import * as Tone from 'tone';

export type WaveformType = 'sine' | 'square' | 'sawtooth' | 'triangle';

interface AudioControls {
    volume: number;
    waveform: WaveformType;
    attack: number;
    decay: number;
    sustain: number;
    release: number;
}

export const useAudio = () => {
    const synth = useRef<Tone.PolySynth | null>(null);
    const [isLoaded, setIsLoaded] = useState(false);

    const [controls, setControls] = useState<AudioControls>({
        volume: -10,
        waveform: 'triangle',
        attack: 0.005,
        decay: 0.1,
        sustain: 0.3,
        release: 1
    });

    useEffect(() => {
        // Initialize synth
        const newSynth = new Tone.PolySynth(Tone.Synth, {
            oscillator: {
                type: controls.waveform
            },
            envelope: {
                attack: controls.attack,
                decay: controls.decay,
                sustain: controls.sustain,
                release: controls.release
            }
        }).toDestination(); // Connect to master output

        newSynth.volume.value = controls.volume;

        synth.current = newSynth;

        // Mark as loaded
        const timer = setTimeout(() => setIsLoaded(true), 0);

        return () => {
            newSynth.dispose();
            clearTimeout(timer);
        };
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []); // Run once on mount, updates handled via setters

    // Update params when controls change
    useEffect(() => {
        if (synth.current) {
            synth.current.volume.value = controls.volume;
            synth.current.set({
                oscillator: { type: controls.waveform },
                envelope: {
                    attack: controls.attack,
                    decay: controls.decay,
                    sustain: controls.sustain,
                    release: controls.release
                }
            });
        }
    }, [controls]);

    const startContext = useCallback(async () => {
        await Tone.start();
        console.log('Audio Context Started');
    }, []);

    const playNote = useCallback((note: string) => {
        if (synth.current && Tone.context.state === 'running') {
            synth.current.triggerAttack(note);
        } else {
            startContext().then(() => {
                synth.current?.triggerAttack(note);
            });
        }
    }, [startContext]);

    const stopNote = useCallback((note: string) => {
        if (synth.current) {
            synth.current.triggerRelease(note);
        }
    }, []);

    const updateControl = useCallback((key: keyof AudioControls, value: number | string) => {
        setControls(prev => ({ ...prev, [key]: value }));
    }, []);

    return {
        isLoaded,
        startContext,
        playNote,
        stopNote,
        controls,
        updateControl
    };
};
