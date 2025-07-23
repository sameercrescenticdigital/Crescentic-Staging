"use client";
import React, { useEffect, useState } from "react";

const TypewriterEffect = ({ text = "", speed = 50, pause = 8000 }) => {
    const [index, setIndex] = useState(0);

    useEffect(() => {
        let timeout;

        if (index < text.length) {
            timeout = setTimeout(() => {
                setIndex((prev) => prev + 1);
            }, speed);
        } else {
            // All text typed, wait `pause` ms, then restart
            timeout = setTimeout(() => {
                setIndex(0); // Restart
            }, pause);
        }

        return () => clearTimeout(timeout);
    }, [index, text, speed, pause]);

    return (
        <span className="typewriter-effect">
            {text.slice(0, index)}
        </span>
    );
};

export default TypewriterEffect;
