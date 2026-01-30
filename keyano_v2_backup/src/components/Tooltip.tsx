import { useId } from 'react';
import '../styles/tooltips.css';

interface TooltipProps {
    text: string;
    label?: string; // Accessible label for the trigger button
}

export const Tooltip = ({ text, label = 'More info' }: TooltipProps) => {
    const tooltipId = useId();

    return (
        <div className="tooltip-container">
            <button
                type="button"
                className="tooltip-icon"
                aria-describedby={tooltipId}
                aria-label={label}
            >
                i
            </button>
            <div
                id={tooltipId}
                className="tooltip-text"
                role="tooltip"
            >
                {text}
            </div>
        </div>
    );
};
