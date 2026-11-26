import { useEffect, useRef } from "react";

export default function CursorBall() {
    const ballRef = useRef(null);

    useEffect(() => {
        const ball = ballRef.current;
        if (!ball) return;

        const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        const isTouchDevice = window.matchMedia("(pointer: coarse)").matches;
        if (prefersReducedMotion || isTouchDevice) {
            ball.style.display = "none";
            return;
        }

        let targetX = window.innerWidth * 0.5;
        let targetY = window.innerHeight * 0.35;
        let currentX = targetX;
        let currentY = targetY;
        let frameId;

        const handleMouseMove = (e) => {
            targetX = e.clientX;
            targetY = e.clientY;
        };

        const animate = () => {
            currentX += (targetX - currentX) * 0.1;
            currentY += (targetY - currentY) * 0.1;
            ball.style.transform = `translate3d(${currentX}px, ${currentY}px, 0) translate(-50%, -50%)`;
            frameId = requestAnimationFrame(animate);
        };

        window.addEventListener("mousemove", handleMouseMove, { passive: true });
        frameId = requestAnimationFrame(animate);

        return () => {
            window.removeEventListener("mousemove", handleMouseMove);
            cancelAnimationFrame(frameId);
        };
    }, []);

    return <div ref={ballRef} className="cursor-ball" aria-hidden="true" />;
}