import './SpeechBubble.css';

interface SpeechBubbleProps {
  message: string;
  side: 'left' | 'right';
  id: number;
}

export function SpeechBubble({ message, side, id }: SpeechBubbleProps) {
  return (
    <div className={`speech-bubble-container ${side}`} key={id}>
      <div className="speech-bubble">{message}</div>
    </div>
  );
}
