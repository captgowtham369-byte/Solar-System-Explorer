import React, { useEffect, useRef } from 'react';

function Planet3D({ color, size = 200, rotationSpeed = 20 }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    const centerX = canvas.width / 2;
    const centerY = canvas.height / 2;
    const radius = size / 2;
    let rotation = 0;
    let animationId;

    const drawPlanet = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      const gradient = ctx.createRadialGradient(
        centerX - radius * 0.3,
        centerY - radius * 0.3,
        radius * 0.1,
        centerX,
        centerY,
        radius
      );
      
      gradient.addColorStop(0, `hsl(${color} / 1)`);
      gradient.addColorStop(0.7, `hsl(${color} / 0.8)`);
      gradient.addColorStop(1, `hsl(${color} / 0.3)`);

      ctx.fillStyle = gradient;
      ctx.beginPath();
      ctx.arc(centerX, centerY, radius, 0, Math.PI * 2);
      ctx.fill();

      const stripeCount = 8;
      for (let i = 0; i < stripeCount; i++) {
        const angle = (rotation + (i * Math.PI * 2) / stripeCount) % (Math.PI * 2);
        const x = centerX + Math.cos(angle) * radius * 0.7;
        const y = centerY + Math.sin(angle) * radius * 0.3;
        
        ctx.fillStyle = `hsl(${color} / 0.2)`;
        ctx.beginPath();
        ctx.ellipse(centerX, centerY, radius, radius * 0.8, angle, 0, Math.PI * 2);
        ctx.fill();
      }

      const shadowGradient = ctx.createRadialGradient(
        centerX + radius * 0.3,
        centerY + radius * 0.3,
        0,
        centerX,
        centerY,
        radius
      );
      shadowGradient.addColorStop(0, 'rgba(0, 0, 0, 0)');
      shadowGradient.addColorStop(1, 'rgba(0, 0, 0, 0.4)');
      
      ctx.fillStyle = shadowGradient;
      ctx.beginPath();
      ctx.arc(centerX, centerY, radius, 0, Math.PI * 2);
      ctx.fill();

      rotation += 0.01;
    };

    const animate = () => {
      drawPlanet();
      animationId = requestAnimationFrame(animate);
    };

    animate();

    // Cleanup animation frame on unmount to prevent memory leaks
    return () => {
      if (animationId) {
        cancelAnimationFrame(animationId);
      }
    };
  }, [color, size, rotationSpeed]);

  return (
    <div className="flex items-center justify-center">
      <canvas
        ref={canvasRef}
        width={size * 1.5}
        height={size * 1.5}
        className="planet-glow"
        style={{ filter: `drop-shadow(0 0 20px hsl(${color} / 0.5))` }}
      />
    </div>
  );
}

export default Planet3D;