"use client";
import React, { useEffect, useRef, useState } from "react";

const CursorDot = () => {
  const dotRef = useRef(null);
  const ringRef = useRef(null);
  const [ripples, setRipples] = useState([]);

  useEffect(() => {
    const dot = dotRef.current;
    const ring = ringRef.current;

    let mouseX = 0,
      mouseY = 0;
    let dotX = 0,
      dotY = 0;
    // The animation loop only runs while the dot is catching up to the
    // mouse. It pauses once the dot reaches the mouse and restarts on the
    // next mousemove, so idle pages and touch devices do no work.
    let rafId = null;

    const follow = () => {
      dotX += (mouseX - dotX) * 0.15;
      dotY += (mouseY - dotY) * 0.15;

      const settled =
        Math.abs(mouseX - dotX) < 0.1 && Math.abs(mouseY - dotY) < 0.1;
      if (settled) {
        dotX = mouseX;
        dotY = mouseY;
      }

      if (dot && ring) {
        dot.style.left = `${dotX}px`;
        dot.style.top = `${dotY}px`;
        ring.style.left = `${dotX}px`;
        ring.style.top = `${dotY}px`;
      }

      rafId = settled ? null : requestAnimationFrame(follow);
    };

    const startFollow = () => {
      if (rafId === null) rafId = requestAnimationFrame(follow);
    };

    const move = (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      startFollow();

      const target = e.target;
      const isOrangeSection =
        target.closest(".orange-section") ||
        [...target.classList].some((cls) => cls.includes("bg-orange"));

      if (isOrangeSection) {
        dot?.classList.add("bg-black");
        dot?.classList.remove("bg-orange-600");
      } else {
        dot?.classList.add("bg-orange-600");
        dot?.classList.remove("bg-black");
      }
    };

    const handleHover = () => {
      dot?.classList.add("scale-150");
      ring?.classList.add("opacity-80", "scale-125");
    };

    const handleLeave = () => {
      dot?.classList.remove("scale-150");
      ring?.classList.remove("opacity-80", "scale-125");
    };

    const handleClick = (e) => {
      const id = Date.now();
      const newRipple = {
        id,
        x: e.clientX,
        y: e.clientY,
      };
      setRipples((prev) => [...prev, newRipple]);

      setTimeout(() => {
        setRipples((prev) => prev.filter((r) => r.id !== id));
      }, 500);
    };

    window.addEventListener("mousemove", move, { passive: true });
    window.addEventListener("click", handleClick);

    document
      .querySelectorAll("a, button, input, textarea, select, label")
      .forEach((el) => {
        el.addEventListener("mouseenter", handleHover);
        el.addEventListener("mouseleave", handleLeave);
      });

    follow();

    return () => {
      if (rafId !== null) cancelAnimationFrame(rafId);
      window.removeEventListener("mousemove", move);
      window.removeEventListener("click", handleClick);
      document
        .querySelectorAll("a, button, input, textarea, select, label")
        .forEach((el) => {
          el.removeEventListener("mouseenter", handleHover);
          el.removeEventListener("mouseleave", handleLeave);
        });
    };
  }, []);

  return (
    <div className="hidden md:block">
      <div
        ref={ringRef}
        className="fixed w-10 h-10 border border-orange-400 rounded-full pointer-events-none z-[9998] transition-transform duration-300 ease-out opacity-50 transform -translate-x-1/2 -translate-y-1/2"
      />
      <div
        ref={dotRef}
        className="fixed w-3 h-3 bg-orange-600 rounded-full pointer-events-none z-[9999] transition-transform duration-75 ease-linear transform -translate-x-1/2 -translate-y-1/2"
      />
      {ripples.map((ripple) => (
        <span
          key={ripple.id}
          className="fixed w-10 h-10 border-2 border-orange-400 rounded-full pointer-events-none animate-ripple z-[9997]"
          style={{
            left: ripple.x,
            top: ripple.y,
            transform: "translate(-50%, -50%)",
          }}
        />
      ))}
      <style jsx>{`
        @keyframes ripple {
          from {
            transform: translate(-50%, -50%) scale(1);
            opacity: 0.8;
          }
          to {
            transform: translate(-50%, -50%) scale(2.5);
            opacity: 0;
          }
        }
        .animate-ripple {
          animation: ripple 0.5s ease-out forwards;
        }
      `}</style>
    </div>
  );
};

export default CursorDot;
