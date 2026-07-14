import React from 'react';
import { Canvas } from '@react-three/fiber';
import SceneLights from './SceneLights';
import CameraRig from './CameraRig';
import IdentityCard from './IdentityCard';
import * as THREE from 'three';

interface ThreeCanvasProps {
  cardRef: React.RefObject<THREE.Group | null>;
}

const ThreeCanvas: React.FC<ThreeCanvasProps> = ({ cardRef }) => {
  return (
    <div className="webgl-container" style={{ position: 'fixed', top: 0, left: 0, width: '100vw', height: '100vh', zIndex: 25, pointerEvents: 'none' }}>
      <Canvas
        shadows="basic"
        dpr={[1, 1.5]} // Optimize DPR cap for performance on high-density screens
        camera={{ position: [0, 0, 2.75], fov: 45 }}
        style={{ pointerEvents: 'auto' }} // Allow mouse hover events on the 3D canvas
        gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      >
        {/* Lights Rig */}
        <SceneLights />

        {/* Dynamic Card Object */}
        <IdentityCard cardRef={cardRef} />

        {/* Camera mouse tilt and responsive alignment */}
        <CameraRig />
      </Canvas>
    </div>
  );
};

export default ThreeCanvas;
