"use client";

import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

type Props = {
  /** URL of the glTF scene in /public. */
  src: string;
  className?: string;
  /** Called if WebGL or the model fails, so the caller can show a still image instead. */
  onError?: () => void;
};

/**
 * Renders the Sketchfab "Earth" glTF with three.js. three is imported on demand, so it stays
 * out of the main bundle; phones and data-saver connections get the 2K texture set; rendering
 * pauses whenever the globe is off-screen or the tab is hidden.
 */
export function EarthModel({ src, className, onError }: Props) {
  const host = useRef<HTMLDivElement>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const el = host.current;
    if (!el) return;
    let disposed = false;
    let cleanup = () => {};

    (async () => {
      try {
        const THREE = await import("three");
        const { GLTFLoader } = await import("three/examples/jsm/loaders/GLTFLoader.js");
        if (disposed) return;

        const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        const conn = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
        const small = window.innerWidth < 768 || conn?.saveData;

        const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: "high-performance" });
        renderer.outputColorSpace = THREE.SRGBColorSpace;
        renderer.toneMapping = THREE.ACESFilmicToneMapping;
        renderer.setClearColor(0x000000, 0);
        renderer.domElement.style.width = "100%";
        renderer.domElement.style.height = "100%";
        el.appendChild(renderer.domElement);

        const scene = new THREE.Scene();
        const camera = new THREE.PerspectiveCamera(28, 1, 0.1, 100);
        scene.add(new THREE.AmbientLight(0xffffff, 0.55));
        const sun = new THREE.DirectionalLight(0xffffff, 2.6);
        sun.position.set(-4, 3, 5);
        scene.add(sun);

        const manager = new THREE.LoadingManager();
        if (small) manager.setURLModifier((url) => url.replace("/textures/", "/textures-2k/"));
        const gltf = await new GLTFLoader(manager).loadAsync(src);
        if (disposed) {
          renderer.dispose();
          return;
        }

        const earth = gltf.scene;
        // Normalise to a unit sphere centred on the origin, whatever the source scale.
        const box = new THREE.Box3().setFromObject(earth);
        const size = box.getSize(new THREE.Vector3());
        const centre = box.getCenter(new THREE.Vector3());
        const scale = 2 / Math.max(size.x, size.y, size.z);
        earth.position.sub(centre.multiplyScalar(scale));
        earth.scale.setScalar(scale);

        let clouds: import("three").Object3D | null = null;
        earth.traverse((o) => {
          const mesh = o as import("three").Mesh;
          if (!mesh.isMesh) return;
          const mat = mesh.material as import("three").MeshPhysicalMaterial;
          if (mat.name === "phong1") {
            // City-lights texture is used as emissive; keep it as a soft glow, not a floodlight.
            mat.emissiveIntensity = 0.18;
            mat.metalness = 0;
            mat.roughness = 0.85;
          } else if (mat.name === "lambert6") {
            clouds = mesh.parent;
            mat.depthWrite = false;
          } else if (mat.name === "lambert7") {
            // Thin atmosphere shell: plain transparency instead of a costly transmission pass.
            mat.transmission = 0;
            mat.transparent = true;
            mat.opacity = 0.18;
            mat.depthWrite = false;
          }
        });

        const pivot = new THREE.Group();
        pivot.rotation.x = 0.08; // near-upright, so the northern tropics (India) sit inside the visible band
        pivot.add(earth);
        scene.add(pivot);

        const fit = () => {
          const w = el.clientWidth;
          const h = el.clientHeight;
          if (!w || !h) return;
          // Huge canvases (the hero globe is ~1.4k px wide) don't need retina density.
          renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2, 2200 / w));
          renderer.setSize(w, h, false);
          camera.aspect = w / h;
          const r = 1.02;
          camera.position.set(0, 0, r / Math.sin(THREE.MathUtils.degToRad(camera.fov / 2)));
          camera.lookAt(0, 0, 0);
          camera.updateProjectionMatrix();
        };
        fit();
        const ro = new ResizeObserver(fit);
        ro.observe(el);

        let visible = true;
        const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting), { threshold: 0 });
        io.observe(el);

        // Start with India facing the viewer (calibrated against this model's texture seam).
        const startYaw = THREE.MathUtils.degToRad(-8);
        let frame = 0;
        let last = performance.now();
        let yaw = startYaw;
        const tick = (now: number) => {
          frame = requestAnimationFrame(tick);
          const dt = Math.min(0.05, (now - last) / 1000);
          last = now;
          if (!visible || document.hidden) return;
          if (!reduceMotion) yaw += dt * 0.025;
          const scroll = reduceMotion ? 0 : Math.min(1, window.scrollY / window.innerHeight);
          earth.rotation.y = yaw + scroll * 0.9;
          if (clouds && !reduceMotion) (clouds as import("three").Object3D).rotation.y += dt * 0.012;
          renderer.render(scene, camera);
        };
        frame = requestAnimationFrame(tick);
        setReady(true);

        cleanup = () => {
          cancelAnimationFrame(frame);
          ro.disconnect();
          io.disconnect();
          scene.traverse((o) => {
            const mesh = o as import("three").Mesh;
            if (!mesh.isMesh) return;
            mesh.geometry.dispose();
            const mats = Array.isArray(mesh.material) ? mesh.material : [mesh.material];
            mats.forEach((m) => {
              Object.values(m).forEach((v) => v instanceof THREE.Texture && v.dispose());
              m.dispose();
            });
          });
          renderer.dispose();
          renderer.domElement.remove();
        };
      } catch {
        if (!disposed) onError?.();
      }
    })();

    return () => {
      disposed = true;
      cleanup();
    };
  }, [src, onError]);

  return (
    <div
      ref={host}
      aria-hidden
      className={cn("h-full w-full transition-opacity duration-[1200ms]", ready ? "opacity-100" : "opacity-0", className)}
    />
  );
}
