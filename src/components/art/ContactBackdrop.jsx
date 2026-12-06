// sunrise behind the contact section, plus the sleeping cat
import { IMG } from '../../assets';
import useAfterFirstInput from '../../hooks/useAfterFirstInput';
import { Twinkle } from './svg';

export default function ContactBackdrop() {
  // the sunrise is at the very bottom of the page, its pictures wait for the first scroll
  const soon = useAfterFirstInput();
  return (
    <>
      <div
        style={{
          left: '62%',
          bottom: 110,
          width: 1560,
          height: 900,
          transform: 'translateX(-50%)',
          background:
            'radial-gradient(ellipse 50% 50% at 50% 74%,rgba(255,206,142,0.95) 0%,rgba(255,164,114,0.55) 22%,rgba(255,122,126,0.22) 50%,rgba(255,122,126,0) 78%)',
          animation: 'sunPulse 9s ease-in-out infinite',
        }}
      />
      <div
        style={{
          left: '62%',
          bottom: 268,
          width: 170,
          height: 170,
          transform: 'translateX(-50%)',
          borderRadius: '50%',
          background:
            'radial-gradient(circle,#FFF6D8 0%,#FFE0A6 38%,rgba(255,196,128,0.55) 56%,rgba(255,196,128,0) 74%)',
        }}
      />
      <svg
        style={{ left: 0, top: 0, width: '100%', height: 420, overflow: 'visible' }}
        viewBox="0 0 1440 420"
        preserveAspectRatio="xMidYMin slice"
      >
        <g style={{ animation: 'birdsFly 90s linear -24s infinite' }}>
          <g transform="translate(1340.4 73.9) scale(1.7)">
            <path
              d="M0 0 q5 -7 10 0 q5 -7 10 0"
              fill="none"
              stroke="#2C1B3F"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <animate
                attributeName="d"
                values="M0 0 q5 -7 10 0 q5 -7 10 0;M0 0 q5 4 10 0 q5 4 10 0;M0 0 q5 -7 10 0 q5 -7 10 0"
                dur="0.9s"
                begin="-0.6s"
                repeatCount="indefinite"
              />
            </path>
          </g>
          <g transform="translate(1286.9 15.4) scale(2.3)">
            <path
              d="M0 0 q5 -7 10 0 q5 -7 10 0"
              fill="none"
              stroke="#2C1B3F"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <animate
                attributeName="d"
                values="M0 0 q5 -7 10 0 q5 -7 10 0;M0 0 q5 4 10 0 q5 4 10 0;M0 0 q5 -7 10 0 q5 -7 10 0"
                dur="0.8s"
                begin="-0.2s"
                repeatCount="indefinite"
              />
            </path>
          </g>
          <g transform="translate(1652.3 65.7) scale(2.3)">
            <path
              d="M0 0 q5 -7 10 0 q5 -7 10 0"
              fill="none"
              stroke="#2C1B3F"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <animate
                attributeName="d"
                values="M0 0 q5 -7 10 0 q5 -7 10 0;M0 0 q5 4 10 0 q5 4 10 0;M0 0 q5 -7 10 0 q5 -7 10 0"
                dur="0.9s"
                begin="-0.6s"
                repeatCount="indefinite"
              />
            </path>
          </g>
          <g transform="translate(1343.2 83.8) scale(2.3)">
            <path
              d="M0 0 q5 -7 10 0 q5 -7 10 0"
              fill="none"
              stroke="#2C1B3F"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <animate
                attributeName="d"
                values="M0 0 q5 -7 10 0 q5 -7 10 0;M0 0 q5 4 10 0 q5 4 10 0;M0 0 q5 -7 10 0 q5 -7 10 0"
                dur="0.9s"
                begin="-0.7s"
                repeatCount="indefinite"
              />
            </path>
          </g>
          <g transform="translate(1553.1 21) scale(2.2)">
            <path
              d="M0 0 q5 -7 10 0 q5 -7 10 0"
              fill="none"
              stroke="#2C1B3F"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <animate
                attributeName="d"
                values="M0 0 q5 -7 10 0 q5 -7 10 0;M0 0 q5 4 10 0 q5 4 10 0;M0 0 q5 -7 10 0 q5 -7 10 0"
                dur="0.9s"
                begin="-0.3s"
                repeatCount="indefinite"
              />
            </path>
          </g>
          <g transform="translate(1321.8 109.2) scale(1.9)">
            <path
              d="M0 0 q5 -7 10 0 q5 -7 10 0"
              fill="none"
              stroke="#2C1B3F"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <animate
                attributeName="d"
                values="M0 0 q5 -7 10 0 q5 -7 10 0;M0 0 q5 4 10 0 q5 4 10 0;M0 0 q5 -7 10 0 q5 -7 10 0"
                dur="1s"
                begin="-0.9s"
                repeatCount="indefinite"
              />
            </path>
          </g>
          <g transform="translate(1593.4 115.3) scale(1.8)">
            <path
              d="M0 0 q5 -7 10 0 q5 -7 10 0"
              fill="none"
              stroke="#2C1B3F"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <animate
                attributeName="d"
                values="M0 0 q5 -7 10 0 q5 -7 10 0;M0 0 q5 4 10 0 q5 4 10 0;M0 0 q5 -7 10 0 q5 -7 10 0"
                dur="1s"
                begin="-0.4s"
                repeatCount="indefinite"
              />
            </path>
          </g>
        </g>
      </svg>
      <div style={{ left: 0, bottom: 0, width: '100%', aspectRatio: '1420/744' }}>
        <img
          src={soon ? IMG.dawnCity : undefined}
          alt=""
          loading="lazy"
          decoding="async"
          data-soon=""
          style={{
            position: 'absolute',
            inset: 0,
            width: '100%',
            height: '100%',
            display: 'block',
          }}
        />
        <svg
          className="fx"
          style={{ position: 'absolute', inset: 0, width: '100%', height: '100%' }}
          viewBox="0 0 1420 744"
          preserveAspectRatio="none"
        >
          <Twinkle
            fill="#FFC25E"
            values="0.05;1;0.15000000000000002"
            dur="5.0s"
            begin="-2.6s"
            dots={[
              [1020, 581, 2.6],
              [432, 592, 1.8],
              [1429, 591, 2.5],
              [980, 621, 1.5],
              [688, 579, 1.9],
              [766, 743, 2.3],
              [954, 526, 2.4],
              [872, 670, 2.7],
              [686, 612, 2.1],
              [889, 527, 1.9],
              [586, 680, 2],
              [1097, 538, 2.5],
            ]}
          />
          <Twinkle
            fill="#FFC25E"
            values="0.05;0.75;0.15000000000000002"
            dur="3.7s"
            begin="-3s"
            dots={[
              [231, 624, 2.5],
              [263, 605, 2],
              [568, 585, 1.8],
              [346, 708, 2.5],
              [456, 656, 1.9],
              [401, 497, 2.3],
              [1186, 482, 1.9],
              [603, 558, 1.9],
              [765, 537, 1.8],
              [686, 496, 2.7],
              [1046, 581, 2.6],
              [390, 540, 2.5],
            ]}
          />
          <Twinkle
            fill="#FFC25E"
            values="0.25;0.9;0.35"
            dur="4.8s"
            begin="-3.2s"
            dots={[
              [822, 498, 2.2],
              [1030, 617, 2.4],
              [813, 617, 2.1],
              [544, 600, 1.7],
              [557, 628, 1.9],
              [708, 650, 2],
              [786, 674, 2.4],
              [309, 503, 2.7],
              [520, 512, 2.2],
              [841, 665, 2.1],
              [325, 572, 2],
              [656, 585, 2.3],
            ]}
          />
          <Twinkle
            fill="#FFC25E"
            values="0.25;0.75;0.35"
            dur="6.1s"
            begin="-4.2s"
            dots={[
              [953, 617, 1.9],
              [501, 511, 2.6],
              [871, 611, 1.6],
              [1214, 573, 2],
              [894, 602, 1.6],
              [378, 605, 1.9],
              [299, 714, 2.4],
              [414, 650, 2.4],
              [776, 582, 2],
              [754, 602, 2],
              [454, 558, 2.3],
              [906, 743, 2.5],
            ]}
          />
          <Twinkle
            fill="#FFC25E"
            values="0.25;0.75;0.35"
            dur="3.1s"
            begin="-0.1s"
            dots={[
              [922, 561, 2.2],
              [723, 500, 2.1],
              [368, 537, 2.2],
              [483, 600, 1.8],
              [1276, 734, 2.3],
              [377, 577, 1.7],
              [962, 498, 2.5],
              [1045, 522, 2.8],
              [368, 670, 2.4],
              [734, 589, 2],
              [819, 666, 2.6],
            ]}
          />
          <Twinkle
            fill="#FFC25E"
            values="0.25;0.75;0.35"
            dur="4.2s"
            begin="-3.8s"
            dots={[
              [1195, 564, 2],
              [261, 725, 1.9],
              [487, 559, 2.8],
              [666, 570, 2],
              [1233, 581, 1.9],
              [1429, 641, 2.5],
              [749, 581, 2],
              [653, 612, 2.8],
              [428, 737, 2.3],
              [519, 629, 1.7],
              [346, 671, 2.4],
            ]}
          />
        </svg>
      </div>
      <div
        className="mistR"
        style={{
          left: '-10%',
          top: '56%',
          width: '70%',
          height: '15%',
          animation: 'mistDrift 52s ease-in-out infinite alternate',
        }}
      />
      <div
        className="mistR"
        style={{
          left: '36%',
          top: '62%',
          width: '80%',
          height: '14%',
          opacity: 0.75,
          animation: 'mistDrift2 64s ease-in-out infinite alternate',
        }}
      />
      <div
        style={{
          left: 0,
          right: 0,
          bottom: 0,
          height: 190,
          background:
            'linear-gradient(0deg,rgba(14,9,32,0.94) 0%,rgba(14,9,32,0.55) 55%,rgba(14,9,32,0) 100%)',
        }}
      />
      <div
        style={{
          left: '5.5%',
          bottom: 68,
          width: 260,
          height: 40,
          borderRadius: '50%',
          background: 'radial-gradient(ellipse at center,rgba(8,5,20,0.75) 0%,rgba(8,5,20,0) 70%)',
          filter: 'blur(3px)',
        }}
      />
      <img
        src={soon ? IMG.cat : undefined}
        alt="A calico cat asleep"
        loading="lazy"
        data-soon=""
        style={{
          left: '6%',
          bottom: 80,
          width: 240,
          height: 'auto',
          transformOrigin: '50% 100%',
          animation: 'catB 4.2s ease-in-out infinite',
          filter: 'drop-shadow(0 0 14px rgba(255,170,110,0.35)) brightness(1.06)',
        }}
      />
      <span
        className="zz"
        style={{
          left: 'calc(6% + 190px)',
          bottom: 208,
          fontFamily: "'Fraunces',serif",
          fontStyle: 'italic',
          fontSize: 22,
          color: '#FFE6B0',
          animation: 'zzz 4.6s ease-out infinite',
        }}
      >
        z
      </span>
      <span
        className="zz"
        style={{
          left: 'calc(6% + 214px)',
          bottom: 228,
          fontFamily: "'Fraunces',serif",
          fontStyle: 'italic',
          fontSize: 17,
          color: '#FFE6B0',
          animation: 'zzz 4.6s ease-out -1.5s infinite',
        }}
      >
        z
      </span>
      <span
        className="zz"
        style={{
          left: 'calc(6% + 236px)',
          bottom: 246,
          fontFamily: "'Fraunces',serif",
          fontStyle: 'italic',
          fontSize: 13,
          color: '#FFE6B0',
          animation: 'zzz 4.6s ease-out -3s infinite',
        }}
      >
        z
      </span>
    </>
  );
}
