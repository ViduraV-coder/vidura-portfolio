import { IMG } from '../../assets';
import useAfterFirstInput from '../../hooks/useAfterFirstInput';

export default function Lantern({ left, top, width, offset, dur, delay, hue, label }) {
  const soon = useAfterFirstInput();
  return (
    <div
      className="lantern"
      style={{
        left,
        top,
        width,
        margin: `${offset}px 0 0 ${offset}px`,
        animationDuration: `${dur}s`,
        animationDelay: `${delay}s`,
      }}
    >
      <img
        src={soon ? IMG.lantern : undefined}
        alt=""
        width="420"
        height="520"
        style={{ filter: `hue-rotate(${hue}deg) saturate(1.08)` }}
        loading="lazy"
        data-soon=""
      />
      <span>{label}</span>
    </div>
  );
}
