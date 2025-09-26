import React, { useEffect, useRef, useState } from "react";

const ParallaxTextReveal: React.FC = () => {
  const [progress, setProgress] = useState(0);
  const [idx, setIdx] = useState(0);

  const sectionRef = useRef<HTMLElement | null>(null);
  const slotViewportRef = useRef<HTMLSpanElement | null>(null);
  const slotStackRef = useRef<HTMLSpanElement | null>(null);

  const audiences = ["CRE", "Retail", "Infra", "Property", "Urban"];

  // 3 explicit lines
  const line1 = ["Region", "IQ", "gives"];
  const line2 = ["leaders", "sharper,", "faster", "data"];
  const line3 = ["to", "build,", "invest,", "and", "expand."];

  const allWords = [...line1, "[AUDIENCE]", ...line2, ...line3];

  // ---------- tuning ----------
  const HOLD = 0.06;
  const ROW_EM = 1.18;            // enough for descenders
  const BASELINE_NUDGE_EM = 0.10; // drop the slot slightly
  const SLOT_X_NUDGE_CH = 0.08;   // space after "gives"
  const WIDTH_PAD_PX = 12;        // base buffer

  // only nudge Property
  const xNudgesCh: Record<string, number> = { Property: 0.28 };

  // Simpler scroll handling - reveal text as section enters and stays visible
  useEffect(() => {
    const onScroll = () => {
      if (!sectionRef.current) return;
      const rect = sectionRef.current.getBoundingClientRect();
      const wh = window.innerHeight;
      
      // Start revealing when section is 50% visible
      const triggerPoint = wh * 0.5;
      
      if (rect.top < triggerPoint) {
        // Calculate progress from 0 to 1 over a shorter scroll distance
        const scrollDistance = wh * 0.8; // Reveal completes in 80% of viewport height
        const p = Math.min(1, (triggerPoint - rect.top) / scrollDistance);
        setProgress(p);
      } else {
        setProgress(0);
      }
    };
    
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // slot cycle
  useEffect(() => {
    const id = setInterval(() => setIdx((i) => (i + 1) % audiences.length), 2500);
    return () => clearInterval(id);
  }, []);

  // measure width (longest + right pad) and row height (px)
  const [rowPx, setRowPx] = useState(0);
  useEffect(() => {
    const el = slotViewportRef.current;
    if (!el) return;

    const cs = window.getComputedStyle(el);

    // measurer
    const m = document.createElement("span");
    Object.assign(m.style, {
      position: "absolute",
      visibility: "hidden",
      whiteSpace: "nowrap",
      fontFamily: cs.fontFamily,
      fontSize: cs.fontSize,
      fontWeight: cs.fontWeight,
      letterSpacing: cs.letterSpacing,
      lineHeight: `${ROW_EM}em`,
    } as CSSStyleDeclaration);
    document.body.appendChild(m);

    // width of longest token
    let max = 0;
    for (const t of audiences) {
      m.textContent = t;
      max = Math.max(max, m.getBoundingClientRect().width);
    }

    // convert ch -> px to pad for the largest nudge + a tiny safety
    m.textContent = "0";
    const chPx = m.getBoundingClientRect().width || 0; // width of 1ch
    const maxNudgeCh = Math.max(0, ...Object.values(xNudgesCh));
    const rightPadCh = maxNudgeCh + 0.20;              // small safety
    const rightPadPx = rightPadCh * chPx;

    // set fixed content width and internal right padding so nudged text never clips
    el.style.width = `${Math.ceil(max + WIDTH_PAD_PX + rightPadPx)}px`;
    el.style.paddingRight = `${rightPadCh}ch`;

    document.body.removeChild(m);

    // measure row height (px) for translate
    const measure = () => {
      const h = el.getBoundingClientRect().height;
      if (h) setRowPx(h);
    };
    measure();
    const ro = typeof ResizeObserver !== "undefined" ? new ResizeObserver(measure) : null;
    ro?.observe(el);
    window.addEventListener("resize", measure);
    return () => {
      ro?.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, []);

  // pixel translate
  useEffect(() => {
    if (!slotStackRef.current || !rowPx) return;
    slotStackRef.current.style.transform = `translateY(-${idx * rowPx}px)`;
  }, [idx, rowPx]);

  // reveal with smooth easing
  const eased = Math.min(Math.max((progress - HOLD) / (1 - HOLD), 0), 1);
  const easeOutCubic = (t: number) => 1 - Math.pow(1 - t, 3);
  const reveal = easeOutCubic(eased);
  const getOpacity = (i: number) => {
    const wordsToReveal = Math.floor(reveal * allWords.length * 1.02);
    // Once revealed, stay at full opacity
    return i < wordsToReveal ? 1 : 0.25;
  };

  const slotIndex = line1.length;
  const idxL2Start = slotIndex + 1;
  const idxL3Start = idxL2Start + line2.length;

  return (
    <section ref={sectionRef} className="bg-[hsl(var(--bg-navy))] px-6 md:px-8 py-16">
      <div className="max-w-6xl mx-auto">
        <div className="text-center text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-bold tracking-tight space-y-5">

          {/* LINE 1 */}
          <div className="leading-[1]">
            {line1.map((w, i) => (
              <span
                key={`l1-${i}`}
                className={`inline-block ${i === line1.length - 1 ? "" : "mx-2"} transition-all duration-600`}
                style={{
                  marginRight: i === line1.length - 1 ? `${SLOT_X_NUDGE_CH}ch` : undefined,
                  opacity: getOpacity(i),
                  transform: `translateY(${getOpacity(i) === 1 ? 0 : 12}px)`,
                  color: getOpacity(i) === 1 ? "hsl(var(--ink))" : "hsl(var(--ink-dim))",
                }}
              >
                {w}
              </span>
            ))}

            {/* SLOT — baseline-perfect, padded on the right, and token-specific x-nudges */}
            <span
              className="inline-block align-baseline"
              style={{ position: "relative", top: `${BASELINE_NUDGE_EM}em` }}
            >
              <span
                ref={slotViewportRef}
                className="inline-block overflow-hidden align-baseline transition-all duration-600"
                style={{
                  height: `${ROW_EM}em`,
                  lineHeight: `${ROW_EM}em`,
                  opacity: getOpacity(slotIndex),
                  transform: `translateY(${getOpacity(slotIndex) === 1 ? 0 : 12}px)`,
                  boxSizing: "content-box",
                }}
              >
                <span
                  ref={slotStackRef}
                  className="block transition-transform duration-500 will-change-transform"
                  style={{ transform: "translateY(0px)" }}
                >
                  {audiences.map((aud, k) => (
                    <span
                      key={`aud-${k}`}
                      className="block whitespace-nowrap"
                      style={{
                        lineHeight: `${ROW_EM}em`,
                        transform: `translateX(${(xNudgesCh[aud] ?? 0)}ch)`,
                        background: "linear-gradient(135deg, #7209B7 0%, #6FFFE9 100%)",
                        WebkitBackgroundClip: "text",
                        WebkitTextFillColor: "transparent",
                      }}
                    >
                      {aud}
                    </span>
                  ))}
                </span>
              </span>
            </span>
          </div>

          {/* LINE 2 */}
          <div className="leading-[1]">
            {line2.map((w, j) => {
              const i = idxL2Start + j;
              const isData = w === "data";
              const isRevealed = getOpacity(i) === 1;
              
              return (
                <span
                  key={`l2-${j}`}
                  className={`inline-block mx-2 transition-all duration-600 ${isData && isRevealed ? 'relative' : ''}`}
                  style={{
                    opacity: getOpacity(i),
                    transform: `translateY(${isRevealed ? 0 : 12}px)`,
                    color: isRevealed ? "hsl(var(--ink))" : "hsl(var(--ink-dim))",
                  }}
                >
                  {w}
                  {isData && isRevealed && (
                    /* Glowing underline effect */
                    <span
                      className="absolute bottom-0 left-0 right-0 h-[2px]"
                      style={{
                        background: "linear-gradient(90deg, transparent, #6FFFE9, transparent)",
                        animation: "pulse 2s ease-in-out infinite",
                      }}
                    />
                  )}
                </span>
              );
            })}
          </div>

          {/* LINE 3 */}
          <div className="leading-[1]">
            {line3.map((w, j) => {
              const i = idxL3Start + j;
              return (
                <span
                  key={`l3-${j}`}
                  className="inline-block mx-2 transition-all duration-600"
                  style={{
                    opacity: getOpacity(i),
                    transform: `translateY(${getOpacity(i) === 1 ? 0 : 12}px)`,
                    color: getOpacity(i) === 1 ? "hsl(var(--ink))" : "hsl(var(--ink-dim))",
                  }}
                >
                  {w}
                </span>
              );
            })}
          </div>

        </div>
      </div>
      
      {/* Add keyframe animations */}
      <style jsx>{`
        @keyframes pulse {
          0%, 100% { opacity: 0.3; transform: scaleX(0.5); }
          50% { opacity: 1; transform: scaleX(1); }
        }
      `}</style>
    </section>
  );
};

export default ParallaxTextReveal;