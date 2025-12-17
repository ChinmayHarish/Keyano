import React from 'react';

interface KeyProps {
    note: string;
    type: 'white' | 'black';
    label: string; // Keyboard shortcut
    noteLabel: string; // Music note name like 'C'
    isActive: boolean;
    onMouseDown: (note: string) => void;
    onMouseUp: (note: string) => void;
    onMouseEnter: (note: string) => void;
}

const Key: React.FC<KeyProps> = ({
    note,
    type,
    label,
    noteLabel,
    isActive,
    onMouseDown,
    onMouseUp,
    onMouseEnter
}) => {
    const handleMouseDown = (e: React.MouseEvent) => {
        e.preventDefault(); // Prevent text selection
        onMouseDown(note);
    };

    const handleMouseUp = (e: React.MouseEvent) => {
        e.preventDefault();
        onMouseUp(note);
    };

    const handleMouseEnter = (e: React.MouseEvent) => {
        if (e.buttons === 1) { // If mouse button is held down (glissando effect)
            onMouseEnter(note);
        }
    };

    const handleMouseLeave = () => {
        // Optional: could trigger release here if we want to stop sound on leave
        onMouseUp(note);
    };

    return (
        <div
            className={`key ${type} ${isActive ? 'active' : ''}`}
            onMouseDown={handleMouseDown}
            onMouseUp={handleMouseUp}
            onMouseEnter={handleMouseEnter}
            onMouseLeave={handleMouseLeave}
            onTouchStart={(e) => { e.preventDefault(); onMouseDown(note); }}
            onTouchEnd={(e) => { e.preventDefault(); onMouseUp(note); }}
            data-note={note}
        >
            {/* Note Name (Carnatic) */}
            <div className="key-labels">
                <span className="note-name">{noteLabel}</span>
            </div>

            {/* Connector + Badge at Bottom */}
            {label && (
                <div className="key-connector">
                    <div className="connector-line"></div>
                    <span className="connector-label">{label}</span>
                </div>
            )}
        </div>
    );
};

export default Key;
