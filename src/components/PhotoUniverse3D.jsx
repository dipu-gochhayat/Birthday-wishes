import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { Move, ZoomIn, ZoomOut } from 'lucide-react';
import { birthdayConfig } from '../config/birthdayConfig';

const FLOATING_PHRASES = [
  'Love you ❤️',
  'Miss you 🥺',
  'Like you 💕',
  'Forever ♾️',
  'My Sweety ✨',
  'Always Yours 💖',
  'My Sunshine ☀️',
  'Cutie 🌷',
  'My World 🌍',
  'Soulmate 💫',
  'Pure Magic 🦋',
  'Heart & Soul 💘',
  'Best Smile 😊',
  '23 • 06 • 24 🌹',
  'Happy 20th 🎂',
  'Only You 💛',
];

function createFramedPhotoTexture(photoUrl, caption) {
  const canvas = document.createElement('canvas');
  canvas.width = 420;
  canvas.height = 510;
  const ctx = canvas.getContext('2d');

  const drawFrame = (img) => {
    ctx.fillStyle = '#14141b';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    ctx.strokeStyle = 'rgba(255, 255, 255, 0.25)';
    ctx.lineWidth = 4;
    ctx.strokeRect(4, 4, canvas.width - 8, canvas.height - 8);

    if (img) {
      const targetW = 380;
      const targetH = 405;
      const scale = Math.max(targetW / img.width, targetH / img.height);
      const sw = targetW / scale;
      const sh = targetH / scale;
      const sx = (img.width - sw) / 2;
      const sy = (img.height - sh) / 2;
      ctx.drawImage(img, sx, sy, sw, sh, 20, 20, targetW, targetH);
    } else {
      const g = ctx.createLinearGradient(0, 0, 420, 420);
      g.addColorStop(0, '#ec4899');
      g.addColorStop(1, '#6366f1');
      ctx.fillStyle = g;
      ctx.fillRect(20, 20, 380, 405);
    }

    ctx.fillStyle = '#f4f4f5';
    ctx.font = '600 24px Inter, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(caption, canvas.width / 2, 472);
  };

  drawFrame(null);
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;

  if (photoUrl) {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => {
      drawFrame(img);
      texture.needsUpdate = true;
    };
    img.src = photoUrl;
  }

  return texture;
}

function createFloatingTextTexture(label) {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 140;
  const ctx = canvas.getContext('2d');

  ctx.clearRect(0, 0, canvas.width, canvas.height);

  // Subtle glowing pill backdrop in 3D space
  const glow = ctx.createRadialGradient(256, 70, 10, 256, 70, 230);
  glow.addColorStop(0, 'rgba(244, 114, 182, 0.28)');
  glow.addColorStop(0.55, 'rgba(251, 191, 36, 0.12)');
  glow.addColorStop(1, 'rgba(0, 0, 0, 0)');
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  ctx.font = '700 46px "Inter", "Segoe UI Emoji", "Apple Color Emoji", sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.shadowColor = 'rgba(244, 114, 182, 0.75)';
  ctx.shadowBlur = 18;
  ctx.fillStyle = '#fff5f8';
  ctx.fillText(label, canvas.width / 2, canvas.height / 2);

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

export default function PhotoUniverse3D() {
  const mountRef = useRef(null);
  const cameraDistRef = useRef(19);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const width = container.clientWidth;
    const height = container.clientHeight;

    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x030308, 0.017);

    const camera = new THREE.PerspectiveCamera(60, width / height, 0.1, 200);
    camera.position.set(0, 0, cameraDistRef.current);

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: false });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setClearColor(0x030308, 1);
    container.appendChild(renderer.domElement);

    // 1. Starfield particles
    const starCount = 1900;
    const starPositions = new Float32Array(starCount * 3);
    for (let i = 0; i < starCount; i++) {
      starPositions[i * 3] = (Math.random() - 0.5) * 115;
      starPositions[i * 3 + 1] = (Math.random() - 0.5) * 95;
      starPositions[i * 3 + 2] = (Math.random() - 0.5) * 115;
    }
    const starGeo = new THREE.BufferGeometry();
    starGeo.setAttribute('position', new THREE.BufferAttribute(starPositions, 3));
    const starMat = new THREE.PointsMaterial({
      color: 0xffffff,
      size: 0.22,
      transparent: true,
      opacity: 0.85,
    });
    const stars = new THREE.Points(starGeo, starMat);
    scene.add(stars);

    // 2. Floating 3D Photo Planes for all 17 photos
    const universeGroup = new THREE.Group();
    const bobbingMeshes = [];
    const totalCards = birthdayConfig.photos.length;

    for (let i = 0; i < totalCards; i++) {
      const photo = birthdayConfig.photos[i];
      const tex = createFramedPhotoTexture(photo.src, photo.tag || photo.caption);

      const geo = new THREE.PlaneGeometry(3.1, 3.75);
      const mat = new THREE.MeshBasicMaterial({
        map: tex,
        side: THREE.DoubleSide,
      });
      const mesh = new THREE.Mesh(geo, mat);

      const angle = (i / totalCards) * Math.PI * 2 + (i % 3) * 0.35;
      const radius = 8.5 + (i % 4) * 3.4;
      const yOffset = ((i % 5) - 2) * 3.1;

      mesh.position.set(
        Math.cos(angle) * radius,
        yOffset,
        Math.sin(angle) * radius
      );
      mesh.rotation.y = -angle + Math.PI / 2;
      mesh.rotation.x = ((i % 3) - 1) * 0.14;
      mesh.userData = { baseY: yOffset, phase: i * 0.75 };

      universeGroup.add(mesh);
      bobbingMeshes.push(mesh);
    }

    // 3. Floating 3D Sweet Text Lines with Emojis ("Love you ❤️", "Miss you 🥺", etc.)
    for (let i = 0; i < FLOATING_PHRASES.length; i++) {
      const tex = createFloatingTextTexture(FLOATING_PHRASES[i]);
      const mat = new THREE.SpriteMaterial({
        map: tex,
        transparent: true,
        depthWrite: false,
      });
      const sprite = new THREE.Sprite(mat);
      sprite.scale.set(4.6, 1.25, 1);

      const angle = (i / FLOATING_PHRASES.length) * Math.PI * 2 + 0.22;
      const radius = 6.2 + (i % 3) * 4.5;
      const yOffset = ((i % 6) - 2.5) * 2.6;

      sprite.position.set(
        Math.cos(angle) * radius,
        yOffset,
        Math.sin(angle) * radius
      );
      sprite.userData = { baseY: yOffset, phase: i * 1.15 + 0.5 };

      universeGroup.add(sprite);
      bobbingMeshes.push(sprite);
    }

    scene.add(universeGroup);

    // Interactive Drag-to-Orbit state
    let isDragging = false;
    let prevX = 0;
    let prevY = 0;
    let targetRotY = 0.2;
    let targetRotX = 0.08;
    let currentRotY = 0.2;
    let currentRotX = 0.08;

    const onPointerDown = (e) => {
      isDragging = true;
      prevX = e.clientX;
      prevY = e.clientY;
    };
    const onPointerMove = (e) => {
      if (!isDragging) return;
      const dx = e.clientX - prevX;
      const dy = e.clientY - prevY;
      prevX = e.clientX;
      prevY = e.clientY;
      targetRotY += dx * 0.0055;
      targetRotX = Math.max(-0.7, Math.min(0.7, targetRotX + dy * 0.004));
    };
    const onPointerUp = () => {
      isDragging = false;
    };

    const dom = renderer.domElement;
    dom.addEventListener('pointerdown', onPointerDown);
    window.addEventListener('pointermove', onPointerMove);
    window.addEventListener('pointerup', onPointerUp);

    const onResize = () => {
      if (!container) return;
      const w = container.clientWidth;
      const h = container.clientHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', onResize);

    let rafId;
    const clock = new THREE.Clock();

    const animate = () => {
      rafId = requestAnimationFrame(animate);
      const t = clock.getElapsedTime();

      if (!isDragging) {
        targetRotY += 0.0016;
      }

      currentRotY += (targetRotY - currentRotY) * 0.06;
      currentRotX += (targetRotX - currentRotX) * 0.06;

      universeGroup.rotation.y = currentRotY;
      universeGroup.rotation.x = currentRotX;
      stars.rotation.y = currentRotY * 0.35;

      bobbingMeshes.forEach((m) => {
        m.position.y = m.userData.baseY + Math.sin(t * 1.1 + m.userData.phase) * 0.35;
      });

      camera.position.z += (cameraDistRef.current - camera.position.z) * 0.08;
      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(rafId);
      dom.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerup', onPointerUp);
      window.removeEventListener('resize', onResize);
      renderer.dispose();
      if (dom.parentNode === container) {
        container.removeChild(dom);
      }
    };
  }, []);

  const adjustZoom = (delta) => {
    cameraDistRef.current = Math.max(8, Math.min(28, cameraDistRef.current + delta));
  };

  return (
    <section
      id="photo-universe"
      className="relative h-screen min-h-[680px] w-full bg-[#030308] overflow-hidden select-none"
    >
      <div ref={mountRef} className="w-full h-full cursor-grab active:cursor-grabbing" />

      <div className="pointer-events-none absolute top-7 left-1/2 -translate-x-1/2 z-10 text-center px-4">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/15 text-xs text-zinc-200">
          <Move className="w-3.5 h-3.5 text-amber-300" />
          Drag anywhere to explore our 3D Memory Universe
        </div>
      </div>

      <div className="absolute bottom-20 right-6 z-10 flex flex-col gap-2">
        <button
          type="button"
          onClick={() => adjustZoom(-3)}
          className="w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 border border-white/15 text-white flex items-center justify-center backdrop-blur-md cursor-pointer"
          aria-label="Zoom in 3D universe"
        >
          <ZoomIn className="w-4 h-4" />
        </button>
        <button
          type="button"
          onClick={() => adjustZoom(3)}
          className="w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 border border-white/15 text-white flex items-center justify-center backdrop-blur-md cursor-pointer"
          aria-label="Zoom out 3D universe"
        >
          <ZoomOut className="w-4 h-4" />
        </button>
      </div>
    </section>
  );
}
