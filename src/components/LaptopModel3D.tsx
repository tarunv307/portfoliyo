import React, { Component, Suspense, useEffect, useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import {
  ContactShadows,
  Environment,
  Html,
  Lightformer,
  RoundedBox,
} from '@react-three/drei';
import type { MotionValue } from 'framer-motion';
import * as THREE from 'three';
import type { FeaturedProject } from '../types/portfolio';
import { ProjectShowcase } from './ProjectShowcase';

interface LaptopModel3DProps {
  scrollProgress: MotionValue<number>;
  activeProject: FeaturedProject;
  reducedMotion: boolean;
  onOpenLive: () => void;
}

class WebGLErrorBoundary extends Component<
  { fallback: React.ReactNode; children: React.ReactNode },
  { hasError: boolean }
> {
  constructor(props: { fallback: React.ReactNode; children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback;
    }
    return this.props.children;
  }
}

/*
 * Exact MacBook Pro 16" Proportions:
 * - Outer lid & base width: 3.12 world units
 * - Lid height: 2.00 world units
 * - Inner 16:10 Display Plane: 2.92 x 1.825 world units
 * - Drei <Html transform> at default distanceFactor (10): 1 world unit = 40 CSS px.
 *   For a 1280 x 800 px desktop webpage to fill 2.92 x 1.825 units edge-to-edge:
 *   scale = 2.92 / (1280 / 40) = 0.09125
 */
const DISPLAY_WIDTH = 2.94;
const DISPLAY_HEIGHT = 1.8375;
const HTML_CSS_WIDTH = 1280;
const HTML_CSS_HEIGHT = 800;
const HTML_TRANSFORM_SCALE = DISPLAY_WIDTH / (HTML_CSS_WIDTH / 40);

interface RigProps extends LaptopModel3DProps {
  isCompact: boolean;
}

const MacBookRig: React.FC<RigProps> = ({
  scrollProgress,
  activeProject,
  reducedMotion,
  isCompact,
  onOpenLive,
}) => {
  const rootRef = useRef<THREE.Group>(null);
  const lidRef = useRef<THREE.Group>(null);

  useFrame((state, delta) => {
    // On compact/mobile viewports, settle faster with minimal 3D rotation
    const p = reducedMotion ? 1 : scrollProgress.get();
    const reveal = THREE.MathUtils.clamp(p / (isCompact ? 0.28 : 0.42), 0, 1);
    const eased = 1 - Math.pow(1 - reveal, 3);

    // Tight responsive camera framing so MacBook fills ~85-92% of its stage without clipping
    const aspect = state.size.width / Math.max(1, state.size.height);
    const aspectPullback = Math.max(1, 1.24 / Math.max(0.65, aspect));

    const pointerScaleX = reducedMotion || isCompact ? 0 : state.pointer.x * 0.06;
    const pointerScaleY = reducedMotion || isCompact ? 0 : state.pointer.y * 0.04;

    const targetCamX = THREE.MathUtils.lerp(isCompact ? 0.25 : 0.65, 0, eased);
    const targetCamY = THREE.MathUtils.lerp(isCompact ? 0.9 : 1.15, 0.6, eased);
    const targetCamZ =
      THREE.MathUtils.lerp(isCompact ? 4.85 : 5.15, isCompact ? 4.05 : 4.0, eased) *
      aspectPullback;

    state.camera.position.x = THREE.MathUtils.damp(
      state.camera.position.x,
      targetCamX + pointerScaleX,
      5,
      delta
    );
    state.camera.position.y = THREE.MathUtils.damp(
      state.camera.position.y,
      targetCamY + pointerScaleY,
      5,
      delta
    );
    state.camera.position.z = THREE.MathUtils.damp(
      state.camera.position.z,
      targetCamZ,
      5,
      delta
    );
    state.camera.lookAt(0, THREE.MathUtils.lerp(0.42, 0.64, eased), 0);

    if (rootRef.current) {
      const startRotY = isCompact ? -0.14 : -0.32;
      const targetRotY =
        THREE.MathUtils.lerp(startRotY, 0, eased) +
        (reducedMotion || isCompact ? 0 : state.pointer.x * 0.045);
      const targetRotX =
        THREE.MathUtils.lerp(isCompact ? 0.06 : 0.14, 0.02, eased) -
        (reducedMotion || isCompact ? 0 : state.pointer.y * 0.02);
      const targetScale = THREE.MathUtils.lerp(isCompact ? 0.9 : 0.84, 1.0, eased);

      rootRef.current.rotation.y = THREE.MathUtils.damp(
        rootRef.current.rotation.y,
        targetRotY,
        6,
        delta
      );
      rootRef.current.rotation.x = THREE.MathUtils.damp(
        rootRef.current.rotation.x,
        targetRotX,
        6,
        delta
      );
      rootRef.current.scale.setScalar(
        THREE.MathUtils.damp(rootRef.current.scale.x, targetScale, 6, delta)
      );
    }

    if (lidRef.current) {
      const openAngle = THREE.MathUtils.lerp(
        isCompact ? -0.36 : -0.64,
        -0.11,
        eased
      );
      lidRef.current.rotation.x = THREE.MathUtils.damp(
        lidRef.current.rotation.x,
        openAngle,
        5,
        delta
      );
    }
  });

  const aluminumColor = '#d7d3d0';
  const spaceBlack = '#141213';

  return (
    <group ref={rootRef} position={[0, -0.32, 0]} scale={0.86}>
      {/* MacBook Pro Unibody Base */}
      <RoundedBox
        args={[3.12, 0.095, 2.12]}
        radius={0.04}
        smoothness={4}
        position={[0, 0, 0.3]}
      >
        <meshStandardMaterial
          color={aluminumColor}
          metalness={0.86}
          roughness={0.24}
        />
      </RoundedBox>

      {/* Recessed Keyboard Well */}
      <RoundedBox
        args={[2.7, 0.016, 0.92]}
        radius={0.02}
        smoothness={2}
        position={[0, 0.046, -0.04]}
      >
        <meshStandardMaterial color="#181315" metalness={0.35} roughness={0.68} />
      </RoundedBox>

      {/* Sculpted Keycap Rows */}
      {[-0.36, -0.2, -0.04, 0.12, 0.28].map((zPos, i) => (
        <mesh key={i} position={[0, 0.056, zPos]}>
          <boxGeometry args={[2.58, 0.01, 0.11]} />
          <meshStandardMaterial color="#251f21" metalness={0.2} roughness={0.78} />
        </mesh>
      ))}

      {/* Force Touch Trackpad */}
      <RoundedBox
        args={[1.06, 0.008, 0.64]}
        radius={0.015}
        smoothness={2}
        position={[0, 0.046, 0.84]}
      >
        <meshStandardMaterial color="#c8c2bf" metalness={0.68} roughness={0.18} />
      </RoundedBox>

      {/* Rear Hinge */}
      <mesh position={[0, 0.055, -0.74]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.04, 0.04, 2.48, 24]} />
        <meshStandardMaterial color="#211a1d" metalness={0.72} roughness={0.32} />
      </mesh>

      {/* Articulated MacBook Pro Lid */}
      <group ref={lidRef} position={[0, 0.055, -0.74]} rotation={[-0.11, 0, 0]}>
        <RoundedBox
          args={[3.12, 2.00, 0.052]}
          radius={0.036}
          smoothness={4}
          position={[0, 1.00, 0]}
        >
          <meshStandardMaterial
            color={aluminumColor}
            metalness={0.86}
            roughness={0.22}
          />
        </RoundedBox>

        <RoundedBox
          args={[3.02, 1.92, 0.012]}
          radius={0.025}
          smoothness={2}
          position={[0, 1.00, 0.024]}
        >
          <meshStandardMaterial
            color={spaceBlack}
            metalness={0.45}
            roughness={0.16}
          />
        </RoundedBox>

        {/* Backing Plane */}
        <mesh position={[0, 1.005, 0.031]}>
          <planeGeometry args={[DISPLAY_WIDTH, DISPLAY_HEIGHT]} />
          <meshBasicMaterial color="#0e0b0c" />
        </mesh>

        {/* Actual Live Project Website Mapped 1:1 Edge-to-Edge */}
        <Html
          transform
          position={[0, 1.005, 0.034]}
          scale={HTML_TRANSFORM_SCALE}
          style={{
            width: `${HTML_CSS_WIDTH}px`,
            height: `${HTML_CSS_HEIGHT}px`,
            pointerEvents: 'auto',
          }}
        >
          <div className="relative h-full w-full overflow-hidden rounded-[6px] bg-white">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute left-1/2 top-0 z-30 flex h-[22px] w-[140px] -translate-x-1/2 items-center justify-center rounded-b-[12px] bg-[#141213]"
            >
              <span className="h-[7px] w-[7px] rounded-full bg-[#2a3634]" />
            </div>
            <ProjectShowcase project={activeProject} onOpenLive={onOpenLive} />
          </div>
        </Html>
      </group>
    </group>
  );
};

export const LaptopModel3D: React.FC<LaptopModel3DProps> = ({
  scrollProgress,
  activeProject,
  reducedMotion,
  onOpenLive,
}) => {
  const [isCompact, setIsCompact] = useState(false);
  const [isLowPower, setIsLowPower] = useState(false);

  useEffect(() => {
    const sync = () => setIsCompact(window.innerWidth < 768);
    sync();
    window.addEventListener('resize', sync);
    return () => window.removeEventListener('resize', sync);
  }, []);

  useEffect(() => {
    const nav = navigator as Navigator & {
      connection?: { saveData?: boolean };
      deviceMemory?: number;
    };
    const lowCores =
      typeof navigator.hardwareConcurrency === 'number' &&
      navigator.hardwareConcurrency <= 2;
    const lowMem =
      typeof nav.deviceMemory === 'number' && nav.deviceMemory <= 2;
    const saveData = Boolean(nav.connection?.saveData);
    setIsLowPower(lowCores || lowMem || saveData);
  }, []);

  const fallbackMarkup = (
    <div className="mx-auto w-full max-w-[620px]">
      <div className="overflow-hidden rounded-t-2xl border-[5px] border-[#d6d2cf] bg-[#141416] p-1 shadow-2xl sm:border-[6px]">
        <div className="aspect-[16/10] w-full overflow-hidden rounded bg-white">
          <ProjectShowcase project={activeProject} onOpenLive={onOpenLive} />
        </div>
      </div>
      <div
        aria-hidden="true"
        className="mx-auto h-3 w-full rounded-b-xl"
        style={{
          background:
            'linear-gradient(180deg, #eceae8 0%, #c9c4c0 55%, #8f8985 100%)',
        }}
      />
    </div>
  );

  if (reducedMotion || isLowPower) {
    return fallbackMarkup;
  }

  return (
    <WebGLErrorBoundary fallback={fallbackMarkup}>
      <div className="relative h-[240px] w-full min-[390px]:h-[280px] sm:h-[380px] lg:h-[520px] xl:h-[560px]">
        <Canvas
          dpr={isCompact ? [1, 1.5] : [1, 2]}
          camera={{ position: [0.5, 1.15, 5.15], fov: 35 }}
          gl={{
            antialias: !isCompact,
            alpha: true,
            powerPreference: isCompact ? 'default' : 'high-performance',
          }}
        >
          <Suspense fallback={null}>
            <ambientLight intensity={0.8} color="#fff7f3" />
            <directionalLight position={[4, 6, 4]} intensity={1.55} color="#fffaf5" />
            <directionalLight position={[-4, 3, -2]} intensity={0.75} color="#f3c5cf" />

            <Environment resolution={isCompact ? 64 : 256}>
              <group rotation={[-Math.PI / 3, 0, 1]}>
                <Lightformer
                  form="rect"
                  intensity={2.4}
                  color="#fff8f2"
                  position={[0, 5, -3]}
                  scale={[10, 4, 1]}
                />
                <Lightformer
                  form="rect"
                  intensity={1.3}
                  color="#8a1c33"
                  position={[-5, 2, 2]}
                  scale={[6, 4, 1]}
                />
                <Lightformer
                  form="rect"
                  intensity={1.7}
                  color="#f7f1e7"
                  position={[5, 1, 2]}
                  scale={[6, 4, 1]}
                />
              </group>
            </Environment>

            <MacBookRig
              scrollProgress={scrollProgress}
              activeProject={activeProject}
              reducedMotion={reducedMotion}
              isCompact={isCompact}
              onOpenLive={onOpenLive}
            />

            {!isCompact && (
              <ContactShadows
                position={[0, -0.38, 0.25]}
                opacity={0.28}
                scale={8.2}
                blur={2}
                far={2.4}
                frames={1}
                resolution={256}
                color="#4a0918"
              />
            )}
          </Suspense>
        </Canvas>
      </div>
    </WebGLErrorBoundary>
  );
};
