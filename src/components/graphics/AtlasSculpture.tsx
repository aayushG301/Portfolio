import { useEffect, useRef } from 'react';
import * as THREE from 'three';

interface AtlasSculptureProps {
  /** 0..1 normalized scroll or section state to subtly evolve the geometry */
  scrollFactor?: number;
  /** Simplified geometry on mobile or low-power viewports */
  simplified?: boolean;
  /** Disable ambient motion when reduced motion or quick mode is active */
  reducedMotion?: boolean;
}

/**
 * Custom procedural 3D computational sculpture for The Living Systems Atlas.
 * Combines a nested geodesic lattice, orbital spline paths, glowing signal nodes,
 * and a subtle particle field that responds smoothly to pointer movement.
 */
export function AtlasSculpture({
  scrollFactor = 0,
  simplified = false,
  reducedMotion = false,
}: AtlasSculptureProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const scrollRef = useRef(scrollFactor);
  scrollRef.current = scrollFactor;

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const width = container.clientWidth || 520;
    const height = container.clientHeight || 520;

    const scene = new THREE.Scene();

    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 100);
    camera.position.set(0, 0.15, 6.2);

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: !simplified,
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch {
      return;
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio, simplified ? 1.5 : 2));
    renderer.setSize(width, height);
    renderer.setClearColor(0x000000, 0);
    container.appendChild(renderer.domElement);

    // Lighting — restrained studio setup
    const ambient = new THREE.AmbientLight(0xf1f0e9, 0.65);
    scene.add(ambient);

    const keyLight = new THREE.DirectionalLight(0x365bff, 2.1);
    keyLight.position.set(4, 5, 5);
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0xd6ef54, 0.8);
    rimLight.position.set(-5, -3, 3);
    scene.add(rimLight);

    const rootGroup = new THREE.Group();
    scene.add(rootGroup);

    // 1. Core nested polyhedral structure (glassy dark core + outer lattice)
    const coreGeo = new THREE.IcosahedronGeometry(1.15, simplified ? 0 : 1);
    const coreMat = new THREE.MeshPhysicalMaterial({
      color: 0x20242c,
      metalness: 0.35,
      roughness: 0.25,
      transparent: true,
      opacity: 0.72,
      flatShading: true,
    });
    const coreMesh = new THREE.Mesh(coreGeo, coreMat);
    rootGroup.add(coreMesh);

    const wireGeo = new THREE.EdgesGeometry(new THREE.IcosahedronGeometry(1.58, 1));
    const wireMat = new THREE.LineBasicMaterial({
      color: 0xa4a9b2,
      transparent: true,
      opacity: 0.36,
    });
    const outerLattice = new THREE.LineSegments(wireGeo, wireMat);
    rootGroup.add(outerLattice);

    // 2. Signal nodes at outer icosahedron vertices
    const vertexPos = new THREE.IcosahedronGeometry(1.58, 1).attributes.position;
    const uniqueVerts: THREE.Vector3[] = [];
    const seen = new Set<string>();
    for (let i = 0; i < vertexPos.count; i++) {
      const v = new THREE.Vector3().fromBufferAttribute(vertexPos, i);
      const key = `${v.x.toFixed(2)},${v.y.toFixed(2)},${v.z.toFixed(2)}`;
      if (!seen.has(key)) {
        seen.add(key);
        uniqueVerts.push(v);
      }
    }

    const nodeGeo = new THREE.SphereGeometry(0.042, 12, 12);
    const blueNodeMat = new THREE.MeshBasicMaterial({ color: 0x365bff });
    const ivoryNodeMat = new THREE.MeshBasicMaterial({ color: 0xf1f0e9 });
    const limeNodeMat = new THREE.MeshBasicMaterial({ color: 0xd6ef54 });

    const nodesGroup = new THREE.Group();
    uniqueVerts.forEach((v, idx) => {
      const mat = idx % 9 === 0 ? limeNodeMat : idx % 3 === 0 ? blueNodeMat : ivoryNodeMat;
      const mesh = new THREE.Mesh(nodeGeo, mat);
      mesh.position.copy(v);
      nodesGroup.add(mesh);
    });
    rootGroup.add(nodesGroup);

    // 3. Orbital spline paths representing flowing system connections
    const ringConfigs = [
      { radius: 2.1, tiltX: 0.48, tiltY: 0.25, color: 0x365bff, opacity: 0.65 },
      { radius: 2.38, tiltX: -0.62, tiltY: 0.82, color: 0xa4a9b2, opacity: 0.28 },
      { radius: 1.9, tiltX: 1.15, tiltY: -0.45, color: 0x365bff, opacity: 0.42 },
    ];

    const rings: THREE.Line[] = [];
    ringConfigs.forEach((cfg) => {
      const curve = new THREE.EllipseCurve(0, 0, cfg.radius, cfg.radius * 0.88, 0, Math.PI * 2, false, 0);
      const pts = curve.getPoints(simplified ? 48 : 88).map((p) => new THREE.Vector3(p.x, p.y, 0));
      const geo = new THREE.BufferGeometry().setFromPoints(pts);
      const mat = new THREE.LineBasicMaterial({
        color: cfg.color,
        transparent: true,
        opacity: cfg.opacity,
      });
      const line = new THREE.Line(geo, mat);
      line.rotation.set(cfg.tiltX, cfg.tiltY, 0);
      rings.push(line);
      rootGroup.add(line);
    });

    // 4. Subtle computational particle field
    const particleCount = simplified ? 55 : 140;
    const particlePositions = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i++) {
      const r = 1.85 + Math.random() * 1.45;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      particlePositions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      particlePositions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      particlePositions[i * 3 + 2] = r * Math.cos(phi);
    }
    const particleGeo = new THREE.BufferGeometry();
    particleGeo.setAttribute('position', new THREE.BufferAttribute(particlePositions, 3));
    const particleMat = new THREE.PointsMaterial({
      color: 0xf1f0e9,
      size: 0.026,
      transparent: true,
      opacity: 0.55,
    });
    const particles = new THREE.Points(particleGeo, particleMat);
    rootGroup.add(particles);

    // Pointer interaction
    const targetRot = { x: 0, y: 0 };
    const currentRot = { x: 0, y: 0 };

    const onPointerMove = (e: PointerEvent) => {
      if (reducedMotion) return;
      const rect = container.getBoundingClientRect();
      const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      const ny = ((e.clientY - rect.top) / rect.height) * 2 - 1;
      targetRot.y = nx * 0.28;
      targetRot.x = -ny * 0.22;
    };

    const onPointerLeave = () => {
      targetRot.x = 0;
      targetRot.y = 0;
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    container.addEventListener('pointerleave', onPointerLeave);

    // Resize observer
    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth || 520;
      const h = container.clientHeight || 520;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };

    const ro = new ResizeObserver(handleResize);
    ro.observe(container);

    // Entrance scale settle
    let startTime = performance.now();
    let rafId = 0;

    const animate = (now: number) => {
      const elapsed = (now - startTime) * 0.001;
      const entrance = reducedMotion ? 1 : Math.min(1, elapsed / 1.1);
      const easedEntrance = 1 - Math.pow(1 - entrance, 3);

      const scale = 0.72 + 0.28 * easedEntrance;
      rootGroup.scale.setScalar(scale);

      if (!reducedMotion) {
        currentRot.x += (targetRot.x - currentRot.x) * 0.05;
        currentRot.y += (targetRot.y - currentRot.y) * 0.05;

        const scrollOffset = scrollRef.current * 0.8;
        rootGroup.rotation.y = elapsed * 0.14 + currentRot.y + scrollOffset;
        rootGroup.rotation.x = currentRot.x + Math.sin(elapsed * 0.35) * 0.08;

        coreMesh.rotation.y = -elapsed * 0.22;
        coreMesh.rotation.z = elapsed * 0.1;

        rings.forEach((ring, idx) => {
          ring.rotation.z = elapsed * (0.12 + idx * 0.05) * (idx % 2 === 0 ? 1 : -1);
        });

        particles.rotation.y = -elapsed * 0.06;
      } else {
        rootGroup.rotation.set(0.2, 0.45, 0);
      }

      renderer.render(scene, camera);

      if (!reducedMotion) {
        rafId = requestAnimationFrame(animate);
      }
    };

    if (reducedMotion) {
      animate(performance.now());
    } else {
      rafId = requestAnimationFrame(animate);
    }

    return () => {
      cancelAnimationFrame(rafId);
      ro.disconnect();
      window.removeEventListener('pointermove', onPointerMove);
      container.removeEventListener('pointerleave', onPointerLeave);

      coreGeo.dispose();
      coreMat.dispose();
      wireGeo.dispose();
      wireMat.dispose();
      nodeGeo.dispose();
      blueNodeMat.dispose();
      ivoryNodeMat.dispose();
      limeNodeMat.dispose();
      particleGeo.dispose();
      particleMat.dispose();
      rings.forEach((r) => {
        r.geometry.dispose();
        (r.material as THREE.Material).dispose();
      });

      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [simplified, reducedMotion]);

  return (
    <div
      ref={containerRef}
      style={{ width: '100%', height: '100%', minHeight: 340 }}
      aria-hidden="true"
    />
  );
}
