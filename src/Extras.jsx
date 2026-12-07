import { useEffect, useRef } from "react";

/* ---------- Neural-net background: drifting nodes, links and travelling signals ---------- */
export function NeuralBg() {
  const ref = useRef(null);
  useEffect(() => {
    const c = ref.current, x = c.getContext("2d");
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let w, h, raf, nodes = [], sh = null; // sh = shooting star
    const size = () => {
      w = c.width = innerWidth; h = c.height = innerHeight;
      const n = Math.min(70, Math.floor((w * h) / 20000));
      nodes = Array.from({ length: n }, () => ({ x: Math.random() * w, y: Math.random() * h, vx: (Math.random() - 0.5) * 0.35, vy: (Math.random() - 0.5) * 0.35, p: Math.random() }));
    };
    const draw = () => {
      x.clearRect(0, 0, w, h);
      nodes.forEach((a, i) => {
        if (!still) {
          a.x += a.vx; a.y += a.vy; a.p = (a.p + 0.007) % 1;
          if (a.x < 0 || a.x > w) a.vx *= -1;
          if (a.y < 0 || a.y > h) a.vy *= -1;
        }
        for (let j = i + 1; j < nodes.length; j++) {
          const b = nodes[j], d = Math.hypot(a.x - b.x, a.y - b.y);
          if (d > 150) continue;
          x.strokeStyle = `rgba(167,139,250,${(1 - d / 150) * 0.45})`;
          x.beginPath(); x.moveTo(a.x, a.y); x.lineTo(b.x, b.y); x.stroke();
          x.fillStyle = "#2dd4bf"; // signal pixel travelling along the link
          x.fillRect(a.x + (b.x - a.x) * a.p - 1.5, a.y + (b.y - a.y) * a.p - 1.5, 3, 3);
        }
        x.fillStyle = "#a78bfa"; x.fillRect(a.x - 2, a.y - 2, 4, 4);
      });
      if (!still) {
        if (!sh && Math.random() < 0.0025) sh = { x: w * (0.3 + Math.random() * 0.7), y: Math.random() * h * 0.4, t: 0 };
        if (sh) {
          x.strokeStyle = "rgba(230,235,245,.85)"; x.lineWidth = 2;
          x.beginPath(); x.moveTo(sh.x, sh.y); x.lineTo(sh.x + 26, sh.y - 13); x.stroke(); x.lineWidth = 1;
          sh.x -= 8; sh.y += 4; if (++sh.t > 70) sh = null;
        }
        raf = requestAnimationFrame(draw);
      }
    };
    size(); draw(); addEventListener("resize", size);
    return () => { cancelAnimationFrame(raf); removeEventListener("resize", size); };
  }, []);
  return <canvas ref={ref} className="netbg" aria-hidden="true" />;
}

