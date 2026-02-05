import { useId } from 'react';
import '../styles/tooltips.css';

interface TooltipProps {
  text: string;
}

const Tooltip = ({ text }: TooltipProps) => {
  const id = useId();
  return (
    <div className="tooltip-container">
      <span
        className="tooltip-icon"
        tabIndex={0}
        role="button"
        aria-label="More info"
        aria-describedby={id}
      >
        i
      </span>
      <span className="tooltip-text" id={id} role="tooltip">
        {text}
      </span>
    </div>
  );
};

export default Tooltip;
