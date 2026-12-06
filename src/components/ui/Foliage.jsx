import { IMG } from '../../assets';
import useAfterFirstInput from '../../hooks/useAfterFirstInput';

// side: which edge of the section the branch hangs from ('left' or 'right')
export default function Foliage({ side, top, width, delay, img }) {
  // below the hero, so the picture is only asked for after the first scroll (see useAfterFirstInput)
  const soon = useAfterFirstInput();
  return (
    <div
      className={`foliage foliage--${side}`}
      style={{ [side]: -34, top, width, animationDelay: `${delay}s` }}
    >
      <img src={soon ? IMG[img] : undefined} alt="" loading="lazy" data-soon="" />
    </div>
  );
}
