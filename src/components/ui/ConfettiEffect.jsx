import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';

// Main confetti effect component
const ConfettiEffect = props => props.active ? <Burst {...props} /> : null;

const Burst = ({
    duration = 3000,
    particleCount = 50,
    colors = ['#8B5CF6', '#EC4899', '#F59E0B', '#10B981', '#3B82F6', '#EF4444'],
    onComplete
}) => {
    const [particles] = useState(() => Array.from({ length: particleCount }, (_, i) => ({
            id: i,
            color: colors[Math.floor(Math.random() * colors.length)],
            startX: Math.random() * window.innerWidth,
            startY: -20,
            endX: Math.random() * window.innerWidth,
            endY: window.innerHeight + 20,
            rotation: Math.random() * 360,
            scale: 0.5 + Math.random() * 1,
            delay: Math.random() * 500,
            duration: 2000 + Math.random() * 1000,
    })));

    useEffect(() => {
        const timer = setTimeout(() => onComplete?.(), duration);
        return () => clearTimeout(timer);
    }, [duration, onComplete]);

    return createPortal(
        <div aria-hidden="true" className="fixed inset-0 pointer-events-none z-[9999] overflow-hidden">
            {particles.map((particle) => (
                <div
                    key={particle.id}
                    className="absolute animate-confetti-fall"
                    style={{
                        left: particle.startX,
                        top: particle.startY,
                        '--end-x': `${particle.endX - particle.startX}px`,
                        '--end-y': `${particle.endY}px`,
                        '--rotation': `${particle.rotation}deg`,
                        animationDelay: `${particle.delay}ms`,
                        animationDuration: `${particle.duration}ms`,
                    }}
                >
                    <div
                        className="w-3 h-3"
                        style={{
                            backgroundColor: particle.color,
                            borderRadius: particle.id % 2 ? '50%' : '2px',
                            transform: `scale(${particle.scale})`,
                        }}
                    />
                </div>
            ))}
        </div>,
        document.body
    );
};

export default ConfettiEffect;
