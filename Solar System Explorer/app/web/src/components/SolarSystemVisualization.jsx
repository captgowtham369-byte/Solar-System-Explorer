import React, { useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';

function SolarSystemVisualization() {
  const canvasRef = useRef(null);
  const navigate = useNavigate();

  const planets = [
    { name: 'Mercury', color: '30 80% 60%', orbitRadius: 60, size: 6, speed: 0.04, path: '/mercury' },
    { name: 'Venus', color: '45 85% 65%', orbitRadius: 90, size: 10, speed: 0.03, path: '/venus' },
    { name: 'Earth', color: '200 80% 55%', orbitRadius: 120, size: 10, speed: 0.025, path: '/earth' },
    { name: 'Mars', color: '10 75% 55%', orbitRadius: 150, size: 8, speed: 0.02, path: '/mars' },
    { name: 'Jupiter', color: '35 70% 60%', orbitRadius: 200, size: 20, speed: 0.012, path: '/jupiter' },
    { name: 'Saturn', color: '45 60% 70%', orbitRadius: 250, size: 18, speed: 0.009, path: '/saturn' },
    { name: 'Uranus', color: '180 60% 65%', orbitRadius: 290, size: 14, speed: 0.006, path: '/uranus' },
    { name: 'Neptune', color: '220 80% 60%', orbitRadius: 320, size: 14, speed: 0.005, path: '/neptune' }
  ];

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    const centerX = canvas.width / 2;
    const centerY = canvas.height / 2;
    let animationId;
    let angles = planets.map(() => Math.random() * Math.PI * 2);

    const drawSun = () => {
      const sunGradient = ctx.createRadialGradient(centerX, centerY, 0, centerX, centerY, 25);
      sunGradient.addColorStop(0, 'hsl(45 100% 70%)');
      sunGradient.addColorStop(0.5, 'hsl(35 100% 60%)');
      sunGradient.addColorStop(1, 'hsl(25 100% 50%)');
      
      ctx.fillStyle = sunGradient;
      ctx.beginPath();
      ctx.arc(centerX, centerY, 25, 0, Math.PI * 2);
      ctx.fill();

      ctx.shadowBlur = 30;
      ctx.shadowColor = 'hsl(45 100% 60%)';
      ctx.fillStyle = 'hsl(45 100% 70% / 0.3)';
      ctx.beginPath();
      ctx.arc(centerX, centerY, 35, 0, Math.PI * 2);
      ctx.fill();
      ctx.shadowBlur = 0;
    };

    const drawOrbit = (radius) => {
      ctx.strokeStyle = 'hsl(var(--border) / 0.3)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.arc(centerX, centerY, radius, 0, Math.PI * 2);
      ctx.stroke();
    };

    const drawPlanet = (planet, angle) => {
      const x = centerX + Math.cos(angle) * planet.orbitRadius;
      const y = centerY + Math.sin(angle) * planet.orbitRadius;

      const gradient = ctx.createRadialGradient(x - planet.size * 0.3, y - planet.size * 0.3, 0, x, y, planet.size);
      gradient.addColorStop(0, `hsl(${planet.color})`);
      gradient.addColorStop(1, `hsl(${planet.color} / 0.6)`);

      ctx.fillStyle = gradient;
      ctx.beginPath();
      ctx.arc(x, y, planet.size, 0, Math.PI * 2);
      ctx.fill();

      ctx.shadowBlur = 10;
      ctx.shadowColor = `hsl(${planet.color} / 0.8)`;
      ctx.fill();
      ctx.shadowBlur = 0;

      return { x, y, radius: planet.size };
    };

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      drawSun();

      planets.forEach((planet) => {
        drawOrbit(planet.orbitRadius);
      });

      planets.forEach((planet, index) => {
        angles[index] += planet.speed;
        drawPlanet(planet, angles[index]);
      });

      animationId = requestAnimationFrame(animate);
    };

    const handleClick = (event) => {
      const rect = canvas.getBoundingClientRect();
      const clickX = event.clientX - rect.left;
      const clickY = event.clientY - rect.top;

      planets.forEach((planet, index) => {
        const x = centerX + Math.cos(angles[index]) * planet.orbitRadius;
        const y = centerY + Math.sin(angles[index]) * planet.orbitRadius;
        const distance = Math.sqrt((clickX - x) ** 2 + (clickY - y) ** 2);

        if (distance <= planet.size + 5) {
          navigate(planet.path);
        }
      });
    };

    canvas.addEventListener('click', handleClick);
    animate();

    return () => {
      cancelAnimationFrame(animationId);
      canvas.removeEventListener('click', handleClick);
    };
  }, [navigate]);

  return (
    <div className="flex items-center justify-center py-12">
      <canvas
        ref={canvasRef}
        width={700}
        height={700}
        className="max-w-full cursor-pointer"
        style={{ filter: 'drop-shadow(0 0 40px hsl(var(--cosmic-blue) / 0.3))' }}
        aria-label="Interactive 3D Solar System Visualization. Click on any planet to navigate to its details page."
      />
    </div>
  );
}

export default SolarSystemVisualization;