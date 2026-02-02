import React, { useId } from 'react';
import '../styles/tooltips.css';

interface TooltipProps {
    text: string;
}

const Tooltip: React.FC<TooltipProps> = ({ text }) => {
    const tooltipId = useId();

    return (
        <span
            className="tooltip-container"
            role="button"
            tabIndex={0}
            aria-label="More information"
            aria-describedby={tooltipId}
        >
            <span className="tooltip-icon" aria-hidden="true">i</span>
            <span id={tooltipId} className="tooltip-text" role="tooltip">{text}</span>
        </span>
    );
};

export default Tooltip;
