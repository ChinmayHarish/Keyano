import React from 'react';
import '../styles/tooltips.css';

interface TooltipProps {
    text: string;
}

export const Tooltip: React.FC<TooltipProps> = ({ text }) => {
    return (
        <span
            className="tooltip-container"
            role="button"
            tabIndex={0}
            aria-label={text}
        >
            <span className="tooltip-icon" aria-hidden="true">i</span>
            <span className="tooltip-text" aria-hidden="true">{text}</span>
        </span>
    );
};

export default Tooltip;
