import { useEffect, useRef } from "react";
import * as THREE from "three";

// A lightweight rotating wireframe polyhedron (icosahedron) component
// size: canvas size in px; radius: polyhedron radius inside canvas
export function RotatingPolyhedron({ size = 160, radius = 1.25, color = "#6366f1", speed = 0.4 }) {
  const mountRef = useRef(null);
  const frameRef = useRef(0);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;

    const scene = new THREE.Scene();
    scene.background = null; // transparent

    const camera = new THREE.PerspectiveCamera(28, 1, 0.1, 1000);
    camera.position.set(0, 0, 6);

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(size, size);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    mount.appendChild(renderer.domElement);

    // Geometry & material
  const geometry = new THREE.IcosahedronGeometry(radius, 0);
    const wireMaterial = new THREE.LineBasicMaterial({ color, transparent: true, opacity: 0.9 });

    // Convert to wireframe lines
    const wireframe = new THREE.LineSegments(new THREE.WireframeGeometry(geometry), wireMaterial);
    scene.add(wireframe);

    // Soft glow by adding a faint duplicate
    const glowMaterial = new THREE.LineBasicMaterial({ color, transparent: true, opacity: 0.2 });
    const glow = new THREE.LineSegments(new THREE.WireframeGeometry(geometry.clone()), glowMaterial);
    glow.scale.multiplyScalar(1.06);
    scene.add(glow);

    // Lighting (subtle, mainly for potential future filled meshes)
    const keyLight = new THREE.DirectionalLight(0xffffff, 0.3);
    keyLight.position.set(5, 5, 10);
    scene.add(keyLight);

    const animate = () => {
      wireframe.rotation.x += 0.005 * speed;
      wireframe.rotation.y += 0.01 * speed;
      wireframe.rotation.z += 0.004 * speed;
      glow.rotation.copy(wireframe.rotation);
      renderer.render(scene, camera);
      frameRef.current = requestAnimationFrame(animate);
    };
    animate();

    const handleResize = () => {
      const newSize = size; // fixed square for simplicity inside layout
      renderer.setSize(newSize, newSize);
      camera.aspect = 1;
      camera.updateProjectionMatrix();
    };
    window.addEventListener("resize", handleResize);

    return () => {
      cancelAnimationFrame(frameRef.current);
      window.removeEventListener("resize", handleResize);
      mount.removeChild(renderer.domElement);
      renderer.dispose();
      geometry.dispose();
      wireMaterial.dispose();
      glowMaterial.dispose();
    };
  }, [size, radius, color, speed]);

  return (
    <div
      ref={mountRef}
      style={{
        width: size,
        height: size,
        margin: "0 auto 1.5rem auto",
        filter: "drop-shadow(0 4px 12px rgba(0,0,0,0.25))",
      }}
      aria-label="Decorative rotating polyhedron"
      role="img"
    />
  );
}
