import React from 'react';
import type { WaveformType } from '../hooks/useAudio';
import { Tooltip } from './Tooltip';
import '../styles/controls.css';
import '../styles/tooltips.css';

interface ControlsProps {
    controls: {
        volume: number;
        waveform: WaveformType;
        attack: number;
        decay: number;
        sustain: number;
        release: number;
    };
    updateControl: (key: string, value: number | string) => void;
    baseOctave: number;
    setBaseOctave: (octave: number) => void;
}

const Controls: React.FC<ControlsProps> = ({
    controls,
    updateControl,
    baseOctave,
    setBaseOctave
}) => {
    return (
        <div className="controls-panel">
            <div className="controls-top-row">
                {/* Waveform Selector */}
                <div className="control-group">
                    <label className="control-label">
                        Waveform
                        <Tooltip
                            text="Waveform shapes the character of the sound. Sine: Smooth (flute). Square: Hollow (clarinet). Sawtooth: Bright (brass). Triangle: Soft."
                            label="Info about Waveform"
                        />
                    </label>
                    <select
                        className="control-select"
                        value={controls.waveform}
                        onChange={(e) => updateControl('waveform', e.target.value)}
                    >
                        <option value="sine">Sine</option>
                        <option value="square">Square</option>
                        <option value="sawtooth">Sawtooth</option>
                        <option value="triangle">Triangle</option>
                    </select>
                </div>

                {/* Octave Shifter */}
                <div className="control-group">
                    <label className="control-label">
                        Octave ({baseOctave})
                        <Tooltip
                            text="Octave sets the pitch range. Lower (1-3): Deep bass. Middle (4-5): Standard. Higher (6-8): Bright treble."
                            label="Info about Octave"
                        />
                    </label>
                    <div className="octave-buttons">
                        <button
                            className="btn-octave"
                            onClick={() => setBaseOctave(Math.max(1, baseOctave - 1))}
                            disabled={baseOctave <= 1}
                            aria-label="Decrease Octave"
                        >
                            -
                        </button>
                        <button
                            className="btn-octave"
                            onClick={() => setBaseOctave(Math.min(7, baseOctave + 1))}
                            disabled={baseOctave >= 7}
                            aria-label="Increase Octave"
                        >
                            +
                        </button>
                    </div>
                </div>

                {/* Volume */}
                <div className="control-group">
                    <label className="control-label">
                        Volume ({Math.round(controls.volume)})
                        <Tooltip
                            text="Volume controls loudness. Slide left for quieter, right for louder. 0 dB is max."
                            label="Info about Volume"
                        />
                    </label>
                    <input
                        type="range"
                        min="-60"
                        max="0"
                        value={controls.volume}
                        onChange={(e) => updateControl('volume', parseFloat(e.target.value))}
                        style={{ width: '120px' }}
                    />
                </div>
            </div>

            <div className="adsr-grid">
                <div className="control-group">
                    <label className="control-label">
                        Attack
                        <Tooltip
                            text="Attack is how fast sound reaches full volume. Low: Instant (percussive). High: Slow fade-in (strings)."
                            label="Info about Attack"
                        />
                    </label>
                    <input
                        type="range"
                        min="0" max="2" step="0.01"
                        value={controls.attack} onChange={(e) => updateControl('attack', parseFloat(e.target.value))}
                    />
                </div>
                <div className="control-group">
                    <label className="control-label">
                        Decay
                        <Tooltip
                            text="Decay is how fast sound drops to sustain level. Low: Stays loud. High: Quickly softens."
                            label="Info about Decay"
                        />
                    </label>
                    <input
                        type="range"
                        min="0" max="2" step="0.01"
                        value={controls.decay} onChange={(e) => updateControl('decay', parseFloat(e.target.value))}
                    />
                </div>
                <div className="control-group">
                    <label className="control-label">
                        Sustain
                        <Tooltip
                            text="Sustain is volume level while holding a key. Low: Fades to quiet. High: Stays loud."
                            label="Info about Sustain"
                        />
                    </label>
                    <input
                        type="range"
                        min="0" max="1" step="0.01"
                        value={controls.sustain} onChange={(e) => updateControl('sustain', parseFloat(e.target.value))}
                    />
                </div>
                <div className="control-group">
                    <label className="control-label">
                        Release
                        <Tooltip
                            text="Release is how long sound fades after releasing key. Low: Stops immediately. High: Gradual fade-out."
                            label="Info about Release"
                        />
                    </label>
                    <input
                        type="range"
                        min="0" max="2" step="0.01"
                        value={controls.release} onChange={(e) => updateControl('release', parseFloat(e.target.value))}
                    />
                </div>
            </div>
        </div>
    );
};

export default Controls;
