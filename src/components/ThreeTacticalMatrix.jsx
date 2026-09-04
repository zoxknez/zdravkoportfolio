import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

export default function ThreeTacticalMatrix() {
  const mountRef = useRef(null);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    // 1. Scene & Camera Setup
    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x050608, 0.045);

    const camera = new THREE.PerspectiveCamera(50, container.clientWidth / container.clientHeight, 0.1, 1000);
    camera.position.set(0, 7, 10);
    camera.lookAt(0, 0, 0);

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: "high-performance" });
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    container.appendChild(renderer.domElement);

    // 2. Tactical Pitch Wireframe Grid
    const pitchGroup = new THREE.Group();
    scene.add(pitchGroup);

    // Pitch Dimensions
    const length = 14;
    const width = 9;

    // Outer Pitch Boundary Line
    const pitchPoints = [
      new THREE.Vector3(-width / 2, 0, -length / 2),
      new THREE.Vector3(width / 2, 0, -length / 2),
      new THREE.Vector3(width / 2, 0, length / 2),
      new THREE.Vector3(-width / 2, 0, length / 2),
      new THREE.Vector3(-width / 2, 0, -length / 2),
    ];
    const pitchGeo = new THREE.BufferGeometry().setFromPoints(pitchPoints);
    const pitchMat = new THREE.LineBasicMaterial({ color: 0x10b981, transparent: true, opacity: 0.8, linewidth: 2 });
    const pitchBoundary = new THREE.Line(pitchGeo, pitchMat);
    pitchGroup.add(pitchBoundary);

    // Center Half-way Line
    const halfLineGeo = new THREE.BufferGeometry().setFromPoints([
      new THREE.Vector3(-width / 2, 0, 0),
      new THREE.Vector3(width / 2, 0, 0)
    ]);
    const halfLine = new THREE.Line(halfLineGeo, new THREE.LineBasicMaterial({ color: 0x10b981, transparent: true, opacity: 0.6 }));
    pitchGroup.add(halfLine);

    // Center Circle
    const circleCurve = new THREE.EllipseCurve(0, 0, 1.6, 1.6, 0, 2 * Math.PI, false, 0);
    const circlePoints = circleCurve.getPoints(64).map(p => new THREE.Vector3(p.x, 0, p.y));
    const circleGeo = new THREE.BufferGeometry().setFromPoints(circlePoints);
    const centerCircle = new THREE.Line(circleGeo, new THREE.LineBasicMaterial({ color: 0xd4af37, transparent: true, opacity: 0.7 }));
    pitchGroup.add(centerCircle);

    // Penalty Boxes (Top & Bottom)
    const boxW = 5;
    const boxL = 2.4;
    const boxPointsTop = [
      new THREE.Vector3(-boxW / 2, 0, -length / 2),
      new THREE.Vector3(-boxW / 2, 0, -length / 2 + boxL),
      new THREE.Vector3(boxW / 2, 0, -length / 2 + boxL),
      new THREE.Vector3(boxW / 2, 0, -length / 2),
    ];
    const boxTop = new THREE.Line(
      new THREE.BufferGeometry().setFromPoints(boxPointsTop),
      new THREE.LineBasicMaterial({ color: 0x10b981, transparent: true, opacity: 0.5 })
    );
    pitchGroup.add(boxTop);

    const boxPointsBottom = [
      new THREE.Vector3(-boxW / 2, 0, length / 2),
      new THREE.Vector3(-boxW / 2, 0, length / 2 - boxL),
      new THREE.Vector3(boxW / 2, 0, length / 2 - boxL),
      new THREE.Vector3(boxW / 2, 0, length / 2),
    ];
    const boxBottom = new THREE.Line(
      new THREE.BufferGeometry().setFromPoints(boxPointsBottom),
      new THREE.LineBasicMaterial({ color: 0x10b981, transparent: true, opacity: 0.5 })
    );
    pitchGroup.add(boxBottom);

    // Subtle Tactical Grid Floor
    const gridHelper = new THREE.GridHelper(20, 20, 0x1e293b, 0x0f172a);
    gridHelper.position.y = -0.05;
    pitchGroup.add(gridHelper);

    // 3. Glowing Tactical Player Nodes & Data Pulses (4-3-3 Formation)
    const playerPositions = [
      // GK
      { x: 0, z: 5.8, role: 'GK', color: 0xf59e0b },
      // Defenders
      { x: -3.2, z: 4.0, role: 'LB', color: 0x38bdf8 },
      { x: -1.2, z: 4.4, role: 'CB', color: 0x38bdf8 },
      { x: 1.2, z: 4.4, role: 'CB', color: 0x38bdf8 },
      { x: 3.2, z: 4.0, role: 'RB', color: 0x38bdf8 },
      // Midfielders
      { x: 0, z: 2.2, role: 'DM', color: 0xd4af37 },
      { x: -1.8, z: 0.8, role: 'CM', color: 0xd4af37 },
      { x: 1.8, z: 0.8, role: 'CM', color: 0xd4af37 },
      // Attackers
      { x: -3.0, z: -2.5, role: 'LW', color: 0xe21a22 },
      { x: 0, z: -3.4, role: 'ST', color: 0xe21a22 },
      { x: 3.0, z: -2.5, role: 'RW', color: 0xe21a22 },
    ];

    const nodeGroup = new THREE.Group();
    const nodeMeshes = [];

    playerPositions.forEach((pos) => {
      // Core Glowing Node
      const nodeGeo = new THREE.SphereGeometry(0.2, 16, 16);
      const nodeMat = new THREE.MeshBasicMaterial({ color: pos.color });
      const nodeMesh = new THREE.Mesh(nodeGeo, nodeMat);
      nodeMesh.position.set(pos.x, 0.25, pos.z);

      // Radar Ring around node
      const ringGeo = new THREE.RingGeometry(0.35, 0.42, 24);
      const ringMat = new THREE.MeshBasicMaterial({ color: pos.color, side: THREE.DoubleSide, transparent: true, opacity: 0.6 });
      const ringMesh = new THREE.Mesh(ringGeo, ringMat);
      ringMesh.rotation.x = Math.PI / 2;
      ringMesh.position.set(pos.x, 0.05, pos.z);

      nodeGroup.add(nodeMesh);
      nodeGroup.add(ringMesh);
      nodeMeshes.push({ mesh: nodeMesh, ring: ringMesh, baseY: pos.z });
    });

    pitchGroup.add(nodeGroup);

    // 4. Laser Passing Network Vectors
    const passLines = [
      [1, 5], [2, 5], [3, 5], [4, 5], // back to DM
      [5, 6], [5, 7], // DM to CMs
      [6, 8], [7, 10], // CMs to Wingers
      [6, 9], [7, 9],  // CMs to ST
      [8, 9], [10, 9]  // Wingers to ST
    ];

    const laserLinesGroup = new THREE.Group();
    passLines.forEach(([i1, i2]) => {
      const p1 = playerPositions[i1];
      const p2 = playerPositions[i2];
      const lineGeo = new THREE.BufferGeometry().setFromPoints([
        new THREE.Vector3(p1.x, 0.2, p1.z),
        new THREE.Vector3(p2.x, 0.2, p2.z)
      ]);
      const lineMat = new THREE.LineDashedMaterial({
        color: 0xd4af37,
        dashSize: 0.4,
        gapSize: 0.2,
        transparent: true,
        opacity: 0.55
      });
      const line = new THREE.Line(lineGeo, lineMat);
      line.computeLineDistances();
      laserLinesGroup.add(line);
    });
    pitchGroup.add(laserLinesGroup);

    // 5. Floating Golden Dust Embers
    const emberCount = 100;
    const emberGeo = new THREE.BufferGeometry();
    const emberPos = new Float32Array(emberCount * 3);
    for (let i = 0; i < emberCount; i++) {
      emberPos[i * 3] = (Math.random() - 0.5) * 16;
      emberPos[i * 3 + 1] = Math.random() * 6;
      emberPos[i * 3 + 2] = (Math.random() - 0.5) * 20;
    }
    emberGeo.setAttribute('position', new THREE.BufferAttribute(emberPos, 3));
    const emberMat = new THREE.PointsMaterial({
      color: 0xd4af37,
      size: 0.06,
      transparent: true,
      opacity: 0.6,
      blending: THREE.AdditiveBlending
    });
    const embers = new THREE.Points(emberGeo, emberMat);
    scene.add(embers);

    // 6. Smooth Mouse Tilt Interaction
    let targetRotY = 0;
    let targetRotX = 0.3;

    const onMouseMove = (e) => {
      const rect = container.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      const y = ((e.clientY - rect.top) / rect.height) * 2 - 1;

      targetRotY = x * 0.4;
      targetRotX = 0.3 + y * 0.25;
    };

    window.addEventListener('mousemove', onMouseMove);

    // 7. Animation Loop
    let animId;
    let clock = new THREE.Clock();

    const animate = () => {
      animId = requestAnimationFrame(animate);
      const time = clock.getElapsedTime();

      // Smooth pitch rotation toward target mouse tilt
      pitchGroup.rotation.y += (targetRotY - pitchGroup.rotation.y) * 0.05;
      pitchGroup.rotation.x += (targetRotX - pitchGroup.rotation.x) * 0.05;

      // Pulse rings
      nodeMeshes.forEach((item, index) => {
        const pulse = 1 + Math.sin(time * 3 + index) * 0.25;
        item.ring.scale.set(pulse, pulse, 1);
        item.mesh.position.y = 0.25 + Math.sin(time * 2 + index) * 0.05;
      });

      // Slowly elevate embers
      const positions = emberGeo.attributes.position.array;
      for (let i = 0; i < emberCount; i++) {
        positions[i * 3 + 1] += 0.015;
        if (positions[i * 3 + 1] > 6) {
          positions[i * 3 + 1] = 0;
        }
      }
      emberGeo.attributes.position.needsUpdate = true;

      renderer.render(scene, camera);
    };

    animate();

    const handleResize = () => {
      if (!container) return;
      camera.aspect = container.clientWidth / container.clientHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(container.clientWidth, container.clientHeight);
    };

    window.addEventListener('resize', handleResize);

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('resize', handleResize);
      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
      renderer.dispose();
    };
  }, []);

  return (
    <div style={{ position: 'relative', width: '100%', height: '100%' }}>
      <div ref={mountRef} style={{ width: '100%', height: '100%', pointerEvents: 'none' }} />
    </div>
  );
}
