"use client";

export default function BirdMessageScene() {
  return (
    <div className="relative h-[400px] w-[400px] md:w-full lg:w-full overflow-hidden font-serif rounded-3xl ">
      <style jsx global>{`
        @keyframes drift {
          0% {
            transform: translateX(0);
            opacity: 0.1;
          }
          15% {
            opacity: 0.85;
          }
          85% {
            opacity: 0.85;
          }
          100% {
            transform: translateX(140vw);
            opacity: 0;
          }
        }

        @keyframes fly {
          0% {
            left: -220px;
            top: 55%;
            transform: translateY(0) rotate(-2deg);
            opacity: 0.05;
          }
          15% {
            top: 38%;
            transform: translateY(-10px) rotate(2deg);
            opacity: 1;
          }
          30% {
            top: 48%;
            transform: translateY(0) rotate(-1deg);
            opacity: 1;
          }
          50% {
            top: 30%;
            transform: translateY(-14px) rotate(2deg);
            opacity: 1;
          }
          65% {
            top: 44%;
            transform: translateY(0) rotate(-2deg);
            opacity: 1;
          }
          80% {
            top: 36%;
            transform: translateY(-8px) rotate(1deg);
            opacity: 0.8;
          }
          100% {
            left: 120vw;
            top: 50%;
            transform: translateY(0) rotate(-2deg);
            opacity: 0;
          }
        }

        @keyframes bob {
          0%,
          100% {
            transform: translateY(0);
          }
          50% {
            transform: translateY(-6px);
          }
        }

        @keyframes swing {
          0%,
          100% {
            transform: rotate(-5deg);
          }
          50% {
            transform: rotate(5deg);
          }
        }

        /* Bubble float animation for caption text */
        @keyframes bubbleFloat {
          0%, 100% {
            transform: translateY(0px) scale(1);
          }
          50% {
            transform: translateY(-8px) scale(1.03);
          }
        }

        /* Pseudo-element cloud fluff using Tailwind standard classes + standard CSS */
        .cloud-shape::before,
        .cloud-shape::after {
          content: "";
          position: absolute;
          background-color: #ffffff;
          border-radius: 50%;
        }

        .cloud1-shape::before {
          width: 60px;
          height: 60px;
          top: -25px;
          left: 15px;
        }
        .cloud1-shape::after {
          width: 50px;
          height: 50px;
          top: -18px;
          left: 60px;
        }

        .cloud2-shape::before {
          width: 46px;
          height: 46px;
          top: -20px;
          left: 10px;
        }
        .cloud2-shape::after {
          width: 38px;
          height: 38px;
          top: -14px;
          left: 44px;
        }

        .cloud3-shape::before {
          width: 70px;
          height: 70px;
          top: -30px;
          left: 20px;
        }
        .cloud3-shape::after {
          width: 58px;
          height: 58px;
          top: -20px;
          left: 78px;
        }
      `}</style>

      {/* Sun */}
      <div className="absolute top-[8%] left-[78%] h-[110px] w-[110px] rounded-full bg-[radial-gradient(circle_at_35%_35%,_#fff6d8,_#ffe9a8_70%)] shadow-[0_0_60px_20px_rgba(255,233,168,0.5)]" />

      {/* Cloud 1 */}
      <div
        className="cloud-shape cloud1-shape absolute top-[18%] left-[-200px] h-[40px] w-[120px] rounded-[50px] bg-white blur-[0.3px]"
        style={{ animation: "drift 26s linear infinite" }}
      />

      {/* Cloud 2 */}
      <div
        className="cloud-shape cloud2-shape absolute top-[32%] left-[-200px] h-[32px] w-[90px] rounded-[50px] bg-white blur-[0.3px]"
        style={{
          animation: "drift 34s linear infinite",
          animationDelay: "-10s",
        }}
      />

      {/* Cloud 3 */}
      <div
        className="cloud-shape cloud3-shape absolute top-[10%] left-[-200px] h-[46px] w-[150px] rounded-[50px] bg-white blur-[0.3px]"
        style={{
          animation: "drift 42s linear infinite",
          animationDelay: "-22s",
        }}
      />

      {/* Flyer (Bird Container) */}
      <div
        className="absolute top-[45%] left-[-220px] h-[140px] w-[180px]"
        style={{ animation: "fly 9s ease-in-out infinite" }}
      >
        <div
          className="h-full w-full origin-center"
          style={{ animation: "bob 0.55s ease-in-out infinite" }}
        >
          <svg
            viewBox="0 0 300 220"
            className="h-full w-full"
            xmlns="http://www.w3.org/2000/svg"
          >
            {/* Message card, swinging, gripped by talons */}
            <g
              className="origin-top"
              style={{
                transformBox: "fill-box",
                animation: "swing 2.1s ease-in-out infinite",
              }}
            >
              <g transform="translate(122,168)">
                <rect
                  x="0"
                  y="0"
                  width="58"
                  height="40"
                  rx="4"
                  fill="#fbf6ea"
                  stroke="#c9bfa5"
                  strokeWidth="2"
                />
                <line
                  x1="9"
                  y1="13"
                  x2="48"
                  y2="13"
                  stroke="#c9bfa5"
                  strokeWidth="2"
                />
                <line
                  x1="9"
                  y1="21"
                  x2="41"
                  y2="21"
                  stroke="#c9bfa5"
                  strokeWidth="2"
                />
                <line
                  x1="9"
                  y1="29"
                  x2="45"
                  y2="29"
                  stroke="#c9bfa5"
                  strokeWidth="2"
                />
                {/* Wax seal */}
                <circle cx="46" cy="9" r="6" fill="#b5432f" />
              </g>
            </g>

            {/* White fanned tail (bald eagle) */}
            <path
              d="M172,138 Q198,146 210,166 Q188,162 175,150
                 M172,140 Q192,158 196,180 Q178,166 170,152
                 M170,142 Q182,166 178,190 Q166,170 165,152"
              fill="#f4f2ec"
              stroke="#d9d5c8"
              strokeWidth="1.5"
              strokeLinejoin="round"
            />

            {/* Back wing (flaps behind body) */}
            <g transform="translate(150,108)">
              <path fill="#3b3226">
                <animate
                  attributeName="d"
                  dur="0.6s"
                  repeatCount="indefinite"
                  values="
                    M0,0 Q-45,-8 -90,18 Q-45,12 -5,22 Z;
                    M0,0 Q-45,-50 -85,-62 Q-42,-18 -5,10 Z;
                    M0,0 Q-45,-8 -90,18 Q-45,12 -5,22 Z
                  "
                />
              </path>
            </g>

            {/* Body: dark brown */}
            <ellipse cx="150" cy="118" rx="56" ry="35" fill="#4a3a28" />
            {/* Lighter breast feathering */}
            <ellipse cx="160" cy="130" rx="32" ry="19" fill="#5c4a34" />

            {/* White head (bald eagle signature) */}
            <circle cx="208" cy="92" r="25" fill="#f6f4ee" />
            <path
              d="M188,80 Q208,64 232,78 Q212,72 190,86 Z"
              fill="#f6f4ee"
            />

            {/* Hooked beak */}
            <path
              d="M230,86 Q252,88 258,96 Q250,98 236,98 Q244,102 250,108 Q234,106 226,98 Z"
              fill="#e0a020"
            />
            {/* Eye */}
            <circle cx="217" cy="86" r="3.2" fill="#111" />
            {/* Brow ridge */}
            <path
              d="M204,76 Q216,72 226,78"
              stroke="#d8b060"
              strokeWidth="3"
              strokeLinecap="round"
              fill="none"
            />

            {/* Talons gripping toward card */}
            <path
              d="M146,150 L138,166 M138,166 L132,164 M138,166 L142,172"
              stroke="#e0a020"
              strokeWidth="3.5"
              strokeLinecap="round"
              fill="none"
            />
            <path
              d="M158,150 L166,166 M166,166 L172,164 M166,166 L162,172"
              stroke="#e0a020"
              strokeWidth="3.5"
              strokeLinecap="round"
              fill="none"
            />

            {/* Front wing (flaps in front, broad eagle wing) */}
            <g transform="translate(150,106)">
              <path fill="#2f2619" stroke="#1c1710" strokeWidth="1">
                <animate
                  attributeName="d"
                  dur="0.6s"
                  repeatCount="indefinite"
                  values="
                    M0,0 Q-50,18 -100,40 Q-48,22 -8,28 Z;
                    M0,0 Q-50,-55 -92,-78 Q-45,-22 -8,10 Z;
                    M0,0 Q-50,18 -100,40 Q-48,22 -8,28 Z
                  "
                />
              </path>
              {/* Wingtip feather notches */}
              <path
                fill="none"
                stroke="#161209"
                strokeWidth="1"
                opacity="0.5"
              >
                <animate
                  attributeName="d"
                  dur="0.6s"
                  repeatCount="indefinite"
                  values="
                    M-70,30 L-100,40 M-55,26 L-80,36;
                    M-70,-58 L-92,-78 M-55,-48 L-75,-64;
                    M-70,30 L-100,40 M-55,26 L-80,36
                  "
                />
              </path>
            </g>
          </svg>
        </div>
      </div>

      {/* Floating text inside a semi-transparent glass bubble */}
      <div className="absolute bottom-[6%] left-1/2 -translate-x-1/2 select-none pointer-events-none">
        <div
          className="px-5 py-2 rounded backdrop-blur-md   shadow-lg text-center text-[14px] tracking-[0.5px] text-[#b2edf5] font-medium"
          style={{ animation: "bubbleFloat 3.5s ease-in-out infinite" }}
        >
          carrying a little message across the sky
        </div>
      </div>
    </div>
  );
}