import React, { useId } from 'react';
import '../styles/tooltips.css';

interface TooltipProps {
    text: string;
}

const Tooltip: React.FC<TooltipProps> = ({ text }) => {
    const tooltipId = useId();

    return (
        <div
            className="tooltip-container"
            role="button"
            tabIndex={0}
            aria-describedby={tooltipId}
            aria-label="More info"
        >
            <span className="tooltip-icon" aria-hidden="true">i</span>
            <span
                id={tooltipId}
                role="tooltip"
                className="tooltip-text"
            >
                {text}
            </span>
        </div>
    );
};

export default Tooltip;
