import React, { useId } from 'react';
import '../styles/tooltips.css';

interface TooltipProps {
    text: string;
}

const Tooltip: React.FC<TooltipProps> = ({ text }) => {
    const id = useId();
    return (
        <div
            className="tooltip-container"
            role="button"
            tabIndex={0}
            aria-label="More info"
            aria-describedby={id}
        >
            <span className="tooltip-icon" aria-hidden="true">i</span>
            <span id={id} role="tooltip" className="tooltip-text">
                {text}
            </span>
        </div>
    );
};

export default Tooltip;
