import { useEffect, useRef } from 'react';
import * as THREE from 'three';

function createParticleTexture() {
  const canvas = document.createElement('canvas');
  canvas.width = 64;
  canvas.height = 64;
  const ctx = canvas.getContext('2d');
  const grad = ctx.createRadialGradient(32, 32, 0, 32, 32, 32);
  grad.addColorStop(0, 'rgba(255, 255, 255, 1)');
  grad.addColorStop(0.3, 'rgba(0, 255, 136, 0.85)');
  grad.addColorStop(0.65, 'rgba(0, 180, 216, 0.35)');
  grad.addColorStop(1, 'rgba(0, 180, 216, 0)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 64, 64);
  const texture = new THREE.CanvasTexture(canvas);
  return texture;
}

function buildAirplane() {
  const plane = new THREE.Group();

  // Materials
  const bodyMat = new THREE.MeshStandardMaterial({
    color: 0xe2e8f0,
    metalness: 0.65,
    roughness: 0.25,
  });

  const darkTrimMat = new THREE.MeshStandardMaterial({
    color: 0x0f172a,
    metalness: 0.8,
    roughness: 0.22,
  });

  const canopyMat = new THREE.MeshPhysicalMaterial({
    color: 0x00b4d8,
    emissive: 0x005577,
    emissiveIntensity: 0.5,
    metalness: 0.2,
    roughness: 0.08,
    clearcoat: 1.0,
    clearcoatRoughness: 0.05,
    transparent: true,
    opacity: 0.9,
  });

  const cyanGlowMat = new THREE.MeshBasicMaterial({ color: 0x00b4d8 });
  const greenGlowMat = new THREE.MeshBasicMaterial({ color: 0x00ff88 });

  // Fuselage profile (Lathe along Y, then rotated so nose points +X)
  const lathePoints = [
    new THREE.Vector2(0.0, -1.95),
    new THREE.Vector2(0.11, -1.75),
    new THREE.Vector2(0.22, -1.1),
    new THREE.Vector2(0.30, -0.3),
    new THREE.Vector2(0.32, 0.45),
    new THREE.Vector2(0.28, 1.05),
    new THREE.Vector2(0.20, 1.5),
    new THREE.Vector2(0.09, 1.9),
    new THREE.Vector2(0.0, 2.15),
  ];
  const fuselageGeo = new THREE.LatheGeometry(lathePoints, 28);
  fuselageGeo.rotateZ(-Math.PI / 2); // +Y becomes +X (nose at +2.15)
  fuselageGeo.scale(1, 0.82, 0.92);
  const fuselage = new THREE.Mesh(fuselageGeo, bodyMat);
  plane.add(fuselage);

  // Belly dark aero stripe
  const bellyGeo = new THREE.CylinderGeometry(0.26, 0.21, 2.6, 20);
  bellyGeo.rotateZ(-Math.PI / 2);
  bellyGeo.scale(1, 0.45, 0.82);
  const belly = new THREE.Mesh(bellyGeo, darkTrimMat);
  belly.position.set(-0.1, -0.14, 0);
  plane.add(belly);

  // Glowing side pinstripe along fuselage
  const stripeGeo = new THREE.BoxGeometry(2.5, 0.025, 0.61);
  const stripe = new THREE.Mesh(stripeGeo, cyanGlowMat);
  stripe.position.set(0.05, 0.02, 0);
  plane.add(stripe);

  // Cockpit canopy
  const canopyGeo = new THREE.SphereGeometry(0.24, 24, 16);
  canopyGeo.scale(2.35, 0.72, 0.82);
  const canopy = new THREE.Mesh(canopyGeo, canopyMat);
  canopy.position.set(0.82, 0.19, 0);
  plane.add(canopy);

  // Swept Main Wings (left & right mirrored)
  const wingShape = new THREE.Shape();
  wingShape.moveTo(0.45, 0.18);
  wingShape.lineTo(-0.55, 2.05);
  wingShape.lineTo(-1.02, 2.05);
  wingShape.lineTo(-0.62, 0.18);
  wingShape.closePath();

  const wingGeo = new THREE.ExtrudeGeometry(wingShape, {
    depth: 0.055,
    bevelEnabled: true,
    bevelThickness: 0.015,
    bevelSize: 0.015,
    bevelSegments: 2,
  });
  wingGeo.rotateX(Math.PI / 2); // X stays X, shape-Y maps to +Z

  const rightWing = new THREE.Mesh(wingGeo, bodyMat);
  rightWing.position.set(0.05, -0.01, 0);
  plane.add(rightWing);

  const leftWing = new THREE.Mesh(wingGeo, bodyMat);
  leftWing.scale.z = -1;
  leftWing.position.set(0.05, -0.01, 0);
  plane.add(leftWing);

  // Winglets + navigation tip glows
  const wingletGeo = new THREE.BoxGeometry(0.38, 0.28, 0.035);
  const rightWinglet = new THREE.Mesh(wingletGeo, darkTrimMat);
  rightWinglet.position.set(-0.74, 0.12, 2.04);
  rightWinglet.rotation.z = 0.25;
  rightWinglet.rotation.x = 0.18;
  plane.add(rightWinglet);

  const leftWinglet = new THREE.Mesh(wingletGeo, darkTrimMat);
  leftWinglet.position.set(-0.74, 0.12, -2.04);
  leftWinglet.rotation.z = 0.25;
  leftWinglet.rotation.x = -0.18;
  plane.add(leftWinglet);

  const tipGeo = new THREE.SphereGeometry(0.045, 12, 12);
  const rightTip = new THREE.Mesh(tipGeo, greenGlowMat);
  rightTip.position.set(-0.82, 0.24, 2.07);
  plane.add(rightTip);

  const leftTip = new THREE.Mesh(tipGeo, cyanGlowMat);
  leftTip.position.set(-0.82, 0.24, -2.07);
  plane.add(leftTip);

  // Horizontal Tail Stabilizers
  const hTailShape = new THREE.Shape();
  hTailShape.moveTo(-1.2, 0.1);
  hTailShape.lineTo(-1.68, 0.85);
  hTailShape.lineTo(-1.95, 0.85);
  hTailShape.lineTo(-1.72, 0.1);
  hTailShape.closePath();

  const hTailGeo = new THREE.ExtrudeGeometry(hTailShape, {
    depth: 0.035,
    bevelEnabled: true,
    bevelThickness: 0.01,
    bevelSize: 0.01,
    bevelSegments: 1,
  });
  hTailGeo.rotateX(Math.PI / 2);

  const rightHTail = new THREE.Mesh(hTailGeo, darkTrimMat);
  rightHTail.position.set(0, 0.04, 0);
  plane.add(rightHTail);

  const leftHTail = new THREE.Mesh(hTailGeo, darkTrimMat);
  leftHTail.scale.z = -1;
  leftHTail.position.set(0, 0.04, 0);
  plane.add(leftHTail);

  // Vertical Tail Fin
  const vTailShape = new THREE.Shape();
  vTailShape.moveTo(-1.1, 0.12);
  vTailShape.lineTo(-1.75, 0.92);
  vTailShape.lineTo(-2.02, 0.92);
  vTailShape.lineTo(-1.82, 0.12);
  vTailShape.closePath();

  const vTailGeo = new THREE.ExtrudeGeometry(vTailShape, {
    depth: 0.04,
    bevelEnabled: true,
    bevelThickness: 0.01,
    bevelSize: 0.01,
    bevelSegments: 2,
  });
  vTailGeo.translate(0, 0, -0.02);
  const vTail = new THREE.Mesh(vTailGeo, darkTrimMat);
  plane.add(vTail);

  // Tail fin glowing accent edge
  const finEdgeGeo = new THREE.BoxGeometry(0.05, 0.72, 0.05);
  const finEdge = new THREE.Mesh(finEdgeGeo, greenGlowMat);
  finEdge.position.set(-1.55, 0.53, 0);
  finEdge.rotation.z = 0.68;
  plane.add(finEdge);

  // Twin Jet Engines under wings
  const enginePositions = [
    new THREE.Vector3(-0.18, -0.14, 0.78),
    new THREE.Vector3(-0.18, -0.14, -0.78),
  ];
  const engineGlows = [];

  enginePositions.forEach((pos) => {
    const engineGroup = new THREE.Group();
    engineGroup.position.copy(pos);

    const nacelleGeo = new THREE.CylinderGeometry(0.14, 0.12, 0.72, 20);
    nacelleGeo.rotateZ(-Math.PI / 2);
    const nacelle = new THREE.Mesh(nacelleGeo, darkTrimMat);
    engineGroup.add(nacelle);

    const intakeGeo = new THREE.TorusGeometry(0.13, 0.02, 12, 24);
    intakeGeo.rotateY(Math.PI / 2);
    const intake = new THREE.Mesh(intakeGeo, bodyMat);
    intake.position.set(0.35, 0, 0);
    engineGroup.add(intake);

    const coreGeo = new THREE.ConeGeometry(0.10, 0.34, 16);
    coreGeo.rotateZ(Math.PI / 2);
    const coreMat = new THREE.MeshBasicMaterial({
      color: 0x00ff88,
      transparent: true,
      opacity: 0.85,
    });
    const core = new THREE.Mesh(coreGeo, coreMat);
    core.position.set(-0.46, 0, 0);
    engineGroup.add(core);
    engineGlows.push(core);

    plane.add(engineGroup);
  });

  // 2 exhaust anchor points in local plane coords
  const exhaustAnchors = [
    new THREE.Vector3(-0.62, -0.14, 0.78),
    new THREE.Vector3(-0.62, -0.14, -0.78),
  ];

  return { plane, engineGlows, exhaustAnchors };
}

export function Airplane3D({ active = true }) {
  const containerRef = useRef(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const scene = new THREE.Scene();

    const width = window.innerWidth;
    const height = window.innerHeight;
    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 100);
    camera.position.set(0, 0.35, 10);

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true, powerPreference: 'high-performance' });
    } catch {
      return;
    }

    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setClearColor(0x000000, 0);
    container.appendChild(renderer.domElement);

    // Lighting
    const ambientLight = new THREE.AmbientLight(0xdbeafe, 1.1);
    scene.add(ambientLight);

    const keyLight = new THREE.DirectionalLight(0xffffff, 2.2);
    keyLight.position.set(5, 8, 7);
    scene.add(keyLight);

    const cyanRim = new THREE.PointLight(0x00b4d8, 4.5, 25);
    cyanRim.position.set(-4, 2, 5);
    scene.add(cyanRim);

    const greenRim = new THREE.PointLight(0x00ff88, 3.8, 25);
    greenRim.position.set(4, -2, 4);
    scene.add(greenRim);

    // 3D Airplane
    const { plane, engineGlows, exhaustAnchors } = buildAirplane();
    scene.add(plane);

    // Subtle 3D Holographic Orbital Rings in Landing Sky
    const orbitalGroup = new THREE.Group();
    const ring1Geo = new THREE.TorusGeometry(2.3, 0.015, 12, 96);
    const ring1Mat = new THREE.MeshBasicMaterial({
      color: 0x00b4d8,
      transparent: true,
      opacity: 0.16,
    });
    const ring1 = new THREE.Mesh(ring1Geo, ring1Mat);
    ring1.rotation.x = 1.15;
    ring1.rotation.y = 0.35;
    orbitalGroup.add(ring1);

    const ring2Geo = new THREE.TorusGeometry(2.8, 0.01, 12, 96);
    const ring2Mat = new THREE.MeshBasicMaterial({
      color: 0x00ff88,
      transparent: true,
      opacity: 0.12,
    });
    const ring2 = new THREE.Mesh(ring2Geo, ring2Mat);
    ring2.rotation.x = 0.85;
    ring2.rotation.y = -0.45;
    orbitalGroup.add(ring2);

    // Floating 3D tech octahedrons around hero sky
    const crystalGeo = new THREE.OctahedronGeometry(0.14, 0);
    const crystalMat = new THREE.MeshStandardMaterial({
      color: 0x00b4d8,
      emissive: 0x00ff88,
      emissiveIntensity: 0.35,
      metalness: 0.8,
      roughness: 0.2,
      wireframe: true,
    });
    const crystals = [];
    for (let i = 0; i < 6; i++) {
      const mesh = new THREE.Mesh(crystalGeo, crystalMat);
      const angle = (i / 6) * Math.PI * 2;
      mesh.position.set(Math.cos(angle) * 3.8, Math.sin(angle) * 2.1, -1.8);
      crystals.push({ mesh, angle, speed: 0.35 + (i % 3) * 0.15 });
      orbitalGroup.add(mesh);
    }
    scene.add(orbitalGroup);

    // Particle Contrail System
    const PARTICLE_COUNT = 120;
    const positions = new Float32Array(PARTICLE_COUNT * 3);
    const ages = new Float32Array(PARTICLE_COUNT);
    const velocities = Array.from({ length: PARTICLE_COUNT }, () => new THREE.Vector3());

    for (let i = 0; i < PARTICLE_COUNT; i++) {
      ages[i] = 999; // inactive initially
      positions[i * 3] = 0;
      positions[i * 3 + 1] = -999;
      positions[i * 3 + 2] = 0;
    }

    const trailGeo = new THREE.BufferGeometry();
    trailGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    const trailTexture = createParticleTexture();
    const trailMat = new THREE.PointsMaterial({
      size: 0.32,
      map: trailTexture,
      transparent: true,
      opacity: 0.75,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const trailPoints = new THREE.Points(trailGeo, trailMat);
    scene.add(trailPoints);

    let nextParticle = 0;
    let spawnAccumulator = 0;

    // Input tracking
    const mouse = { x: 0, y: 0, targetX: 0, targetY: 0 };
    let targetScroll = 0;
    let smoothScroll = 0;

    const updateScrollTarget = () => {
      const maxScroll = Math.max(window.innerHeight * 0.9, 650);
      targetScroll = Math.min(1, Math.max(0, window.scrollY / maxScroll));
    };

    const onMouseMove = (e) => {
      mouse.targetX = (e.clientX / window.innerWidth) * 2 - 1;
      mouse.targetY = -(e.clientY / window.innerHeight) * 2 + 1;
    };

    const onResize = () => {
      const w = window.innerWidth;
      const h = window.innerHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };

    window.addEventListener('scroll', updateScrollTarget, { passive: true });
    window.addEventListener('mousemove', onMouseMove, { passive: true });
    window.addEventListener('resize', onResize);
    updateScrollTarget();

    const clock = new THREE.Clock();
    const tempVec = new THREE.Vector3();
    const backDir = new THREE.Vector3();
    let animId;

    const animateScene = () => {
      const dt = Math.min(clock.getDelta(), 0.05);
      const elapsed = clock.getElapsedTime();

      // Smoothly interpolate scroll & pointer
      const prevSmooth = smoothScroll;
      smoothScroll += (targetScroll - smoothScroll) * 0.075;
      const scrollVelocity = Math.abs(smoothScroll - prevSmooth) * 40;

      mouse.x += (mouse.targetX - mouse.x) * 0.06;
      mouse.y += (mouse.targetY - mouse.y) * 0.06;

      // Compute responsive viewport half-width at z = 0
      const halfH = Math.tan(THREE.MathUtils.degToRad(22.5)) * camera.position.z;
      const halfW = halfH * camera.aspect;
      const isMobile = window.innerWidth < 768;

      // Landing position: upper-left of Hero so headline remains clear & readable
      const startX = isMobile ? -halfW * 0.42 : -halfW * 0.56;
      const startY = isMobile ? 2.15 : 1.35;
      const endX = halfW + 4.2; // Flies cleanly off the right side
      const endY = isMobile ? 2.8 : 2.35;

      const p = smoothScroll;
      const easedP = p * p * (3 - 2 * p); // smoothstep flight curve

      const bobY = Math.sin(elapsed * 1.9) * 0.14 * (1 - easedP * 0.6);
      const bobRoll = Math.sin(elapsed * 1.4) * 0.07;

      // 3D Flight Trajectory toward the right side as user scrolls upward (scrollY increases)
      const posX = THREE.MathUtils.lerp(startX, endX, easedP) + mouse.x * 0.18 * (1 - easedP);
      const posY =
        THREE.MathUtils.lerp(startY, endY, Math.pow(easedP, 1.15)) -
        Math.sin(easedP * Math.PI) * 0.35 +
        bobY +
        mouse.y * 0.14 * (1 - easedP);
      const posZ = Math.sin(easedP * Math.PI) * 1.65 - easedP * 0.8;

      plane.position.set(posX, posY, posZ);

      const baseScale = isMobile ? 0.44 : 0.68;
      plane.scale.setScalar(baseScale * (1 + Math.sin(easedP * Math.PI) * 0.15));

      // 3D Banking, Pitching & Yawing into the right-side flight
      plane.rotation.y = THREE.MathUtils.lerp(-0.36, 0.18, easedP) + mouse.x * 0.12;
      plane.rotation.x =
        0.28 - Math.sin(easedP * Math.PI) * 0.58 + bobRoll - mouse.y * 0.1;
      plane.rotation.z =
        0.06 + Math.sin(easedP * Math.PI * 0.85) * 0.3 + Math.min(0.18, scrollVelocity * 0.15);

      // Engine afterburners pulse & intensify during flight
      const thrustScale = 1 + Math.sin(elapsed * 22) * 0.12 + easedP * 0.85 + Math.min(0.8, scrollVelocity);
      engineGlows.forEach((core) => {
        core.scale.set(thrustScale, 1 + easedP * 0.25, 1 + easedP * 0.25);
      });

      // Ambient orbital rings fade as user leaves the hero
      const heroOpacityFactor = Math.max(0, 1 - easedP * 1.6);
      orbitalGroup.position.set(0, 0.15 - easedP * 1.5, -1.5);
      orbitalGroup.rotation.y = elapsed * 0.12 + mouse.x * 0.15;
      orbitalGroup.rotation.x = mouse.y * 0.1;
      ring1Mat.opacity = 0.16 * heroOpacityFactor;
      ring2Mat.opacity = 0.12 * heroOpacityFactor;
      crystals.forEach((c) => {
        c.mesh.visible = heroOpacityFactor > 0.02;
        c.mesh.rotation.x += dt * c.speed;
        c.mesh.rotation.y += dt * c.speed * 1.3;
        c.mesh.position.y = Math.sin(elapsed * c.speed + c.angle) * 1.9;
      });

      // Spawn engine contrail particles in world space
      const spawnRate = active ? 36 + easedP * 40 : 0;
      spawnAccumulator += dt * spawnRate;
      plane.updateMatrixWorld();

      backDir.set(-1, 0, 0).applyQuaternion(plane.quaternion).normalize();

      while (spawnAccumulator >= 1) {
        spawnAccumulator -= 1;
        const anchor = exhaustAnchors[nextParticle % 2];
        tempVec.copy(anchor).applyMatrix4(plane.matrixWorld);

        const idx = nextParticle % PARTICLE_COUNT;
        positions[idx * 3] = tempVec.x + (Math.random() - 0.5) * 0.04;
        positions[idx * 3 + 1] = tempVec.y + (Math.random() - 0.5) * 0.04;
        positions[idx * 3 + 2] = tempVec.z + (Math.random() - 0.5) * 0.04;
        ages[idx] = 0;
        velocities[idx]
          .copy(backDir)
          .multiplyScalar(2.4 + easedP * 3.0)
          .add(
            new THREE.Vector3(
              (Math.random() - 0.5) * 0.25,
              (Math.random() - 0.5) * 0.25,
              (Math.random() - 0.5) * 0.25
            )
          );
        nextParticle++;
      }

      // Update contrail particles
      for (let i = 0; i < PARTICLE_COUNT; i++) {
        if (ages[i] < 0.9) {
          ages[i] += dt;
          positions[i * 3] += velocities[i].x * dt;
          positions[i * 3 + 1] += velocities[i].y * dt;
          positions[i * 3 + 2] += velocities[i].z * dt;
          if (ages[i] >= 0.9) {
            positions[i * 3 + 1] = -999;
          }
        }
      }
      trailGeo.attributes.position.needsUpdate = true;
      trailMat.opacity = Math.max(0, 0.72 * (1 - Math.max(0, easedP - 0.85) * 6));

      renderer.render(scene, camera);
      animId = requestAnimationFrame(animateScene);
    };

    animateScene();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('scroll', updateScrollTarget);
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('resize', onResize);
      trailGeo.dispose();
      trailMat.dispose();
      trailTexture.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [active]);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="fixed inset-0 z-30 pointer-events-none"
    />
  );
}
