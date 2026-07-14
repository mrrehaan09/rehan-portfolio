import React from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';

const CameraRig: React.FC = () => {
  const { viewport } = useThree();

  useFrame((state) => {
    // Mouse coordinates dampened to rotate/pan camera slightly for depth parallax
    const mouseX = state.pointer.x;
    const mouseY = state.pointer.y;

    // Define target position for camera (fixed Z, small mouse movement X and Y)
    const targetX = mouseX * (viewport.width * 0.022);
    const targetY = mouseY * (viewport.height * 0.022);
    const targetZ = 2.75;

    // Interpolate camera position
    state.camera.position.x = THREE.MathUtils.lerp(state.camera.position.x, targetX, 0.05);
    state.camera.position.y = THREE.MathUtils.lerp(state.camera.position.y, targetY, 0.05);
    state.camera.position.z = THREE.MathUtils.lerp(state.camera.position.z, targetZ, 0.05);

    // Look at center with soft offset
    const lookTarget = new THREE.Vector3(targetX * 0.2, targetY * 0.2, 0);
    state.camera.lookAt(lookTarget);
  });

  return null;
};

export default CameraRig;
