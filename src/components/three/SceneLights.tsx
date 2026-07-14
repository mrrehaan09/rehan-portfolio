import React from 'react';

const SceneLights: React.FC = () => {
  return (
    <>
      <ambientLight intensity={0.74} color="#3a2f24" />

      {/* Main key light with shadow support for physical depth */}
      <directionalLight
        position={[5, 5, 4]}
        intensity={2.8}
        color="#fff4dc"
        castShadow
        shadow-mapSize={[1024, 1024]}
        shadow-bias={-0.0001}
      />

      {/* Golden spotlight focusing on the center to highlight edges and materials */}
      <spotLight
        position={[-6, 3, 5]}
        angle={0.6}
        penumbra={0.8}
        intensity={3.2}
        color="#d0a64e"
      />

      {/* Warm orange point light from the bottom for dimensional under-lighting */}
      <pointLight
        position={[0, -4, 2]}
        intensity={1.45}
        distance={10}
        color="#d7a95c"
      />

      {/* Soft rim light from behind to trace the silhouettes */}
      <directionalLight
        position={[0, 0, -5]}
        intensity={1.35}
        color="#f3dfb8"
      />
    </>
  );
};

export default SceneLights;
