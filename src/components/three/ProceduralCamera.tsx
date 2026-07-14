import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

interface ProceduralCameraProps {
  scaleMultiplier?: number;
}

const ProceduralCamera: React.FC<ProceduralCameraProps> = ({ scaleMultiplier = 1 }) => {
  const groupRef = useRef<THREE.Group>(null);

  // Smooth hover tilt cursor parallax inside the 3D canvas
  useFrame((state) => {
    const group = groupRef.current;
    if (!group) return;

    // Target rotation based on mouse pointer coordinates
    const targetRotX = state.pointer.y * 0.15;
    const targetRotY = state.pointer.x * 0.15;

    // Smooth lerp
    group.rotation.x += (targetRotX - group.rotation.x) * 0.08;
    group.rotation.y += (targetRotY - group.rotation.y) * 0.08;

    // Subtle breathing float animation
    group.position.y = Math.sin(state.clock.getElapsedTime() * 0.8) * 0.04;
  });

  return (
    <group ref={groupRef} scale={[scaleMultiplier, scaleMultiplier, scaleMultiplier]}>
      {/* 1. Main Camera Body */}
      <mesh position={[0, 0, 0]}>
        <boxGeometry args={[1.2, 0.8, 0.8]} />
        <meshStandardMaterial 
          color="#151412" 
          roughness={0.8} 
          metalness={0.2} 
        />
      </mesh>

      {/* 2. Film Magazine Reels (Two overlapping flat circular drums on top) */}
      <mesh position={[-0.2, 0.6, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.35, 0.35, 0.25, 32]} />
        <meshStandardMaterial 
          color="#11100e" 
          roughness={0.65} 
          metalness={0.3} 
        />
      </mesh>
      <mesh position={[0.3, 0.6, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.35, 0.35, 0.25, 32]} />
        <meshStandardMaterial 
          color="#11100e" 
          roughness={0.65} 
          metalness={0.3} 
        />
      </mesh>
      
      {/* Film reel connection bracket */}
      <mesh position={[0.05, 0.45, 0]}>
        <boxGeometry args={[0.7, 0.15, 0.2]} />
        <meshStandardMaterial color="#1a1917" roughness={0.7} />
      </mesh>

      {/* 3. Lens Mount (Brass collar) */}
      <mesh position={[0.7, 0, 0]} rotation={[0, 0, -Math.PI / 2]}>
        <cylinderGeometry args={[0.26, 0.26, 0.15, 32]} />
        <meshStandardMaterial 
          color="#B88E3C" 
          roughness={0.3} 
          metalness={0.85} 
        />
      </mesh>

      {/* 4. Main Lens Barrel (Dark fluted cylinder) */}
      <mesh position={[0.95, 0, 0]} rotation={[0, 0, -Math.PI / 2]}>
        <cylinderGeometry args={[0.22, 0.22, 0.4, 32]} />
        <meshStandardMaterial 
          color="#22211f" 
          roughness={0.75} 
          metalness={0.4} 
        />
      </mesh>

      {/* 5. Lens Chrome Tip Ring */}
      <mesh position={[1.16, 0, 0]} rotation={[0, 0, -Math.PI / 2]}>
        <cylinderGeometry args={[0.23, 0.23, 0.04, 32]} />
        <meshStandardMaterial 
          color="#d2d2d0" 
          roughness={0.15} 
          metalness={0.9} 
        />
      </mesh>

      {/* 6. Reflective Glass Lens Optic */}
      <mesh position={[1.185, 0, 0]} rotation={[0, 0, -Math.PI / 2]}>
        <cylinderGeometry args={[0.21, 0.21, 0.01, 32]} />
        <meshStandardMaterial 
          color="#0d2b38" 
          roughness={0.05} 
          metalness={0.95} 
          transparent 
          opacity={0.85}
        />
      </mesh>

      {/* 7. Matte Box (Wide barn-doors shield on front of lens) */}
      <mesh position={[1.25, 0, 0]} rotation={[0, 0, -Math.PI / 2]}>
        <cylinderGeometry args={[0.35, 0.24, 0.12, 4, 1, true]} />
        <meshStandardMaterial 
          color="#151412" 
          roughness={0.9} 
          metalness={0.1} 
          side={THREE.DoubleSide}
        />
      </mesh>

      {/* 8. Top Handle bar */}
      <mesh position={[0, 0.8, 0.15]}>
        <boxGeometry args={[0.8, 0.05, 0.05]} />
        <meshStandardMaterial color="#333230" roughness={0.5} metalness={0.7} />
      </mesh>
      
      {/* Handle support brackets */}
      <mesh position={[-0.3, 0.7, 0.15]} rotation={[0, 0, Math.PI / 6]}>
        <cylinderGeometry args={[0.02, 0.02, 0.2, 16]} />
        <meshStandardMaterial color="#222120" metalness={0.6} />
      </mesh>
      <mesh position={[0.3, 0.7, 0.15]} rotation={[0, 0, -Math.PI / 6]}>
        <cylinderGeometry args={[0.02, 0.02, 0.2, 16]} />
        <meshStandardMaterial color="#222120" metalness={0.6} />
      </mesh>

      {/* 9. Focus Follow Dials (Side mount cylinder) */}
      <mesh position={[0.6, -0.22, 0.42]} rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.15, 0.15, 0.1, 32]} />
        <meshStandardMaterial 
          color="#e0e0e0" 
          roughness={0.2} 
          metalness={0.8} 
        />
      </mesh>
      <mesh position={[0.6, -0.22, 0.38]}>
        <boxGeometry args={[0.1, 0.1, 0.2]} />
        <meshStandardMaterial color="#1a1917" roughness={0.8} />
      </mesh>
    </group>
  );
};

export default ProceduralCamera;
