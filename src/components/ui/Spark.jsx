import { IMG } from '../../assets';
import useAfterFirstInput from '../../hooks/useAfterFirstInput';

// offset pulls it up and left so the glow lands on the left/top point
export default function Spark({ left, top, width, offset, delay, dx }) {
  const soon = useAfterFirstInput();
  return (
    <div
      className="spark"
      style={{
        left,
        top,
        width,
        margin: `${offset}px 0 0 ${offset}px`,
        animationDelay: `${delay}s`,
        '--dx': `${dx}px`,
      }}
    >
      <img
        src={soon ? IMG.lantern : undefined}
        alt=""
        width="420"
        height="520"
        loading="lazy"
        data-soon=""
      />
    </div>
  );
}
