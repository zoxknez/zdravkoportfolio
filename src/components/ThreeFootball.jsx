import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import confetti from 'canvas-confetti';
import { Sparkles, Trophy } from 'lucide-react';

export default function ThreeFootball({ lang = 'sr' }) {
  const mountRef = useRef(null);
  const [isInteracted, setIsInteracted] = useState(false);
  const [kickCount, setKickCount] = useState(0);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    // 1. Scene Setup
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(45, container.clientWidth / container.clientHeight, 0.1, 1000);
    camera.position.z = 6;

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: "high-performance" });
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.2;
    container.appendChild(renderer.domElement);

    // 2. Lighting (Elite Stadium Floodlights)
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.7);
    scene.add(ambientLight);

    // Key Light (Gold / Warm Stadium Spot)
    const keyLight = new THREE.DirectionalLight(0xffe28a, 2.5);
    keyLight.position.set(4, 5, 5);
    scene.add(keyLight);

    // Rim Light (Cyan / Pitch Green Glow)
    const rimLight = new THREE.DirectionalLight(0x10b981, 2.0);
    rimLight.position.set(-5, 3, -4);
    scene.add(rimLight);

    // Secondary Warm Light
    const fillLight = new THREE.PointLight(0xd4af37, 1.8, 15);
    fillLight.position.set(0, -3, 3);
    scene.add(fillLight);

    // 3. Create High-Quality Procedural Football Texture
    function createSoccerBallCanvasTexture() {
      const canvas = document.createElement('canvas');
      canvas.width = 1024;
      canvas.height = 512;
      const ctx = canvas.getContext('2d');

      // Base leather white / off-white
      ctx.fillStyle = '#f8fafc';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Add leather texture grain
      for (let i = 0; i < 4000; i++) {
        ctx.fillStyle = Math.random() > 0.5 ? 'rgba(0,0,0,0.025)' : 'rgba(255,255,255,0.06)';
        ctx.fillRect(Math.random() * canvas.width, Math.random() * canvas.height, 2, 2);
      }

      // Draw Classic Pentagon / Hexagon geometric panels with gold metallic seams
      const cols = 8;
      const rows = 4;
      const dx = canvas.width / cols;
      const dy = canvas.height / rows;

      ctx.lineWidth = 4;
      ctx.strokeStyle = '#d4af37'; // Gold stitching

      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const cx = c * dx + dx / 2 + ((r % 2) * dx) / 2;
          const cy = r * dy + dy / 2;
          const isPentagon = (r + c) % 2 === 0;

          ctx.beginPath();
          const sides = isPentagon ? 5 : 6;
          const radius = Math.min(dx, dy) * 0.38;

          for (let s = 0; s < sides; s++) {
            const angle = (s * 2 * Math.PI) / sides - Math.PI / 2;
            const px = cx + radius * Math.cos(angle);
            const py = cy + radius * Math.sin(angle);
            if (s === 0) ctx.moveTo(px, py);
            else ctx.lineTo(px, py);
          }
          ctx.closePath();

          if (isPentagon) {
            // Dark obsidian panel with gold border
            const grad = ctx.createRadialGradient(cx, cy, 5, cx, cy, radius);
            grad.addColorStop(0, '#1c2230');
            grad.addColorStop(0.85, '#0a0d14');
            grad.addColorStop(1, '#05070a');
            ctx.fillStyle = grad;
            ctx.fill();
            ctx.stroke();

            // Gold star / badge in central panels
            if (c % 2 === 0 && r === 1) {
              ctx.fillStyle = '#d4af37';
              ctx.font = 'bold 18px sans-serif';
              ctx.textAlign = 'center';
              ctx.textBaseline = 'middle';
              ctx.fillText('★ ZR ★', cx, cy);
            }
          } else {
            // Crisp premium white panel
            ctx.stroke();
          }
        }
      }

      const texture = new THREE.CanvasTexture(canvas);
      texture.wrapS = THREE.RepeatWrapping;
      texture.wrapT = THREE.ClampToEdgeWrapping;
      return texture;
    }

    const ballTexture = createSoccerBallCanvasTexture();

    // 4. Soccer Ball Mesh
    const ballGeometry = new THREE.SphereGeometry(1.8, 64, 64);
    const ballMaterial = new THREE.MeshStandardMaterial({
      map: ballTexture,
      roughness: 0.35,
      metalness: 0.25,
      bumpScale: 0.08
    });

    const ballGroup = new THREE.Group();
    const ballMesh = new THREE.Mesh(ballGeometry, ballMaterial);
    ballGroup.add(ballMesh);
    scene.add(ballGroup);

    // 5. Floating Gold Particle Halo
    const particleCount = 120;
    const particleGeo = new THREE.BufferGeometry();
    const positions = new Float32Array(particleCount * 3);
    const scales = new Float32Array(particleCount);

    for (let i = 0; i < particleCount; i++) {
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(Math.random() * 2 - 1);
      const dist = 2.4 + Math.random() * 1.5;

      positions[i * 3] = dist * Math.sin(phi) * Math.cos(theta);
      positions[i * 3 + 1] = dist * Math.sin(phi) * Math.sin(theta);
      positions[i * 3 + 2] = dist * Math.cos(phi);

      scales[i] = Math.random() * 0.06 + 0.02;
    }

    particleGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));

    const particleMat = new THREE.PointsMaterial({
      color: 0xd4af37,
      size: 0.08,
      transparent: true,
      opacity: 0.85,
      blending: THREE.AdditiveBlending
    });

    const particles = new THREE.Points(particleGeo, particleMat);
    ballGroup.add(particles);

    // 6. Orbital Golden Ring
    const ringGeo = new THREE.TorusGeometry(2.5, 0.02, 16, 100);
    const ringMat = new THREE.MeshBasicMaterial({
      color: 0xd4af37,
      transparent: true,
      opacity: 0.4
    });
    const ring = new THREE.Mesh(ringGeo, ringMat);
    ring.rotation.x = Math.PI / 2.8;
    ballGroup.add(ring);

    // 7. Mouse & Interaction Handlers
    let targetRotationX = 0;
    let targetRotationY = 0;
    let spinVelocity = { x: 0.004, y: 0.007 };
    let impulse = 0;

    const onMouseMove = (e) => {
      const rect = container.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      const y = -(((e.clientY - rect.top) / rect.height) * 2 - 1);

      targetRotationY = x * 0.8;
      targetRotationX = -y * 0.8;
    };

    container.addEventListener('mousemove', onMouseMove);

    // 8. Kick / Click interaction
    const handleKick = () => {
      setIsInteracted(true);
      setKickCount((prev) => prev + 1);
      impulse = 0.35; // Rapid spin impulse

      // Confetti burst with gold & emerald
      confetti({
        particleCount: 50,
        spread: 60,
        origin: { y: 0.6 },
        colors: ['#D4AF37', '#10B981', '#FFFFFF', '#E21A22']
      });
    };

    container.addEventListener('click', handleKick);

    // 9. Animation Loop
    let animationFrameId;
    let clock = new THREE.Clock();

    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);
      const delta = clock.getDelta();
      const time = clock.getElapsedTime();

      // Damped impulse back to normal speed
      if (impulse > 0) {
        ballMesh.rotation.y += impulse;
        ballMesh.rotation.x += impulse * 0.6;
        impulse *= 0.94;
        if (impulse < 0.002) impulse = 0;
      } else {
        ballMesh.rotation.y += spinVelocity.y;
        ballMesh.rotation.x += spinVelocity.x;
      }

      // Smooth mouse tracking
      ballGroup.rotation.y += (targetRotationY - ballGroup.rotation.y) * 0.05;
      ballGroup.rotation.x += (targetRotationX - ballGroup.rotation.x) * 0.05;

      // Float effect
      ballGroup.position.y = Math.sin(time * 1.5) * 0.15;

      // Rotate ring and particles
      ring.rotation.z = time * 0.3;
      particles.rotation.y = time * 0.15;

      renderer.render(scene, camera);
    };

    animate();

    // 10. Responsive Resize
    const handleResize = () => {
      if (!container) return;
      const width = container.clientWidth;
      const height = container.clientHeight;
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height);
    };

    window.addEventListener('resize', handleResize);

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', handleResize);
      container.removeEventListener('mousemove', onMouseMove);
      container.removeEventListener('click', handleKick);
      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
      renderer.dispose();
      ballGeometry.dispose();
      ballMaterial.dispose();
      ballTexture.dispose();
    };
  }, []);

  return (
    <div style={{ position: 'relative', width: '100%', height: '100%', minHeight: '440px' }}>
      {/* 3D WebGL Canvas Container */}
      <div
        ref={mountRef}
        style={{
          width: '100%',
          height: '100%',
          minHeight: '440px',
          cursor: 'pointer',
          touchAction: 'none'
        }}
        title={lang === 'sr' ? 'Kliknite za šut i rotaciju!' : 'Click to kick and spin!'}
      />

      {/* Floating Interactive Badge Indicator */}
      <div
        style={{
          position: 'absolute',
          bottom: '16px',
          left: '50%',
          transform: 'translateX(-50%)',
          background: 'rgba(15, 20, 28, 0.85)',
          backdropFilter: 'blur(12px)',
          border: '1px solid rgba(212, 175, 55, 0.4)',
          borderRadius: '9999px',
          padding: '8px 20px',
          display: 'flex',
          alignItems: 'center',
          gap: '8px',
          fontSize: '0.82rem',
          fontWeight: '600',
          color: '#fbe282',
          boxShadow: '0 8px 25px rgba(0,0,0,0.5)',
          pointerEvents: 'none',
          userSelect: 'none',
          whiteSpace: 'nowrap'
        }}
      >
        <Sparkles size={16} color="#d4af37" />
        <span>
          {lang === 'sr'
            ? isInteracted
              ? `Šutirano ${kickCount}x! Kliknite za novi spin`
              : 'Interaktivna 3D Lopta — Kliknite za šut!'
            : isInteracted
              ? `Kicked ${kickCount}x! Click for new spin`
              : 'Interactive 3D Ball — Click to kick!'}
        </span>
      </div>
    </div>
  );
}
