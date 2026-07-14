import React from 'react';

const NoiseOverlay: React.FC = () => {
  return (
    <>
      <div className="noise-overlay" aria-hidden="true" />
      <div className="cinematic-vignette" aria-hidden="true" />
      {/* Atmospheric light blobs */}
      <div className="atmos-glow atmos-glow--amber" aria-hidden="true" />
      <div className="atmos-glow atmos-glow--cream" aria-hidden="true" />
      <div className="atmos-glow atmos-glow--warm" aria-hidden="true" />
    </>
  );
};

export default NoiseOverlay;
