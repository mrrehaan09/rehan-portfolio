import React, { useEffect, useState, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { RoundedBox } from '@react-three/drei';
import * as THREE from 'three';
import rehanPortrait from '../../assets/images/rehan-portrait.png';

interface IdentityCardProps {
  cardRef: React.RefObject<THREE.Group | null>;
  side?: 'front' | 'back';
}

const IdentityCard: React.FC<IdentityCardProps> = ({ cardRef, side = 'front' }) => {
  const innerRef = useRef<THREE.Group>(null);
  const [frontTexture, setFrontTexture] = useState<THREE.CanvasTexture | null>(null);
  const [backTexture, setBackTexture] = useState<THREE.CanvasTexture | null>(null);

  // Dynamic drawing of front and back card designs using CanvasTextures
  useEffect(() => {
    const frontCanvas = document.createElement('canvas');
    frontCanvas.width = 1024;
    frontCanvas.height = 646;
    const frontCtx = frontCanvas.getContext('2d')!;

    const backCanvas = document.createElement('canvas');
    backCanvas.width = 1024;
    backCanvas.height = 646;
    const backCtx = backCanvas.getContext('2d')!;

    const img = new Image();

    const drawFront = (imageLoaded: boolean) => {
      // Clear with transparency so rounded corners show through
      frontCtx.clearRect(0, 0, 1024, 646);

      // Clip canvas drawing to card shape (rounded corners)
      frontCtx.save();
      frontCtx.beginPath();
      frontCtx.roundRect(0, 0, 1024, 646, 36);
      frontCtx.clip();

      // 1. Warm charcoal base background
      frontCtx.fillStyle = '#1c1815';
      frontCtx.fillRect(0, 0, 1024, 646);

      // Fine film grain simulation
      for (let i = 0; i < 22000; i++) {
        const x = Math.sin(i * 99) * 1024;
        const y = Math.cos(i * 37) * 646;
        const opacity = Math.random() * 0.035;
        frontCtx.fillStyle = `rgba(255, 255, 255, ${opacity})`;
        frontCtx.fillRect(Math.abs(x), Math.abs(y), 1.2, 1.2);
      }

      // 2. Gold Border
      frontCtx.strokeStyle = '#d4af37';
      frontCtx.lineWidth = 8;
      frontCtx.beginPath();
      frontCtx.roundRect(20, 20, 1024 - 40, 646 - 40, 24);
      frontCtx.stroke();

      // Nested thin border
      frontCtx.strokeStyle = 'rgba(212, 175, 55, 0.2)';
      frontCtx.lineWidth = 1.5;
      frontCtx.beginPath();
      frontCtx.roundRect(32, 32, 1024 - 64, 646 - 64, 18);
      frontCtx.stroke();

      // 3. Grid line accents
      frontCtx.strokeStyle = 'rgba(212, 175, 55, 0.08)';
      frontCtx.lineWidth = 1;
      frontCtx.beginPath();
      frontCtx.moveTo(390, 110);
      frontCtx.lineTo(940, 110);
      frontCtx.moveTo(390, 460);
      frontCtx.lineTo(940, 460);
      frontCtx.stroke();

      // 4. Drawing portrait of Rehan
      const pX = 65, pY = 118, pW = 280, pH = 350;

      // Gold frame around portrait
      frontCtx.strokeStyle = '#d4af37';
      frontCtx.lineWidth = 4;
      frontCtx.strokeRect(pX - 6, pY - 6, pW + 12, pH + 12);

      // Brackets
      frontCtx.strokeStyle = 'rgba(212, 175, 55, 0.85)';
      frontCtx.lineWidth = 3.5;
      const bSize = 18;
      frontCtx.beginPath();
      // TL
      frontCtx.moveTo(pX - 14, pY + bSize); frontCtx.lineTo(pX - 14, pY - 14); frontCtx.lineTo(pX + bSize, pY - 14);
      // TR
      frontCtx.moveTo(pX + pW + 14, pY + bSize); frontCtx.lineTo(pX + pW + 14, pY - 14); frontCtx.lineTo(pX + pW - bSize, pY - 14);
      // BL
      frontCtx.moveTo(pX - 14, pY + pH - bSize); frontCtx.lineTo(pX - 14, pY + pH + 14); frontCtx.lineTo(pX + bSize, pY + pH + 14);
      // BR
      frontCtx.moveTo(pX + pW + 14, pY + pH - bSize); frontCtx.lineTo(pX + pW + 14, pY + pH + 14); frontCtx.lineTo(pX + pW - bSize, pY + pH + 14);
      frontCtx.stroke();

      if (imageLoaded) {
        frontCtx.save();
        frontCtx.beginPath();
        frontCtx.rect(pX, pY, pW, pH);
        frontCtx.clip();
        frontCtx.drawImage(img, pX, pY, pW, pH);
        frontCtx.restore();
      } else {
        frontCtx.fillStyle = '#2b201a';
        frontCtx.fillRect(pX, pY, pW, pH);
        frontCtx.fillStyle = '#d4af37';
        frontCtx.font = 'bold 12px "Courier New"';
        frontCtx.textAlign = 'center';
        frontCtx.fillText('LOADING PORTRAIT...', pX + pW/2, pY + pH/2);
      }

      // 5. Card text content
      frontCtx.textAlign = 'left';
      
      // Top Access Label
      frontCtx.fillStyle = 'rgba(245, 240, 235, 0.5)';
      frontCtx.font = '600 12px "Inter", sans-serif';
      frontCtx.letterSpacing = '6px';
      frontCtx.fillText('CREATIVE ACCESS', 390, 92);

      // Top ID Label (Right Aligned)
      frontCtx.textAlign = 'right';
      frontCtx.fillStyle = '#d4af37';
      frontCtx.font = '600 12px "Inter", sans-serif';
      frontCtx.letterSpacing = '3px';
      frontCtx.fillText('EDITOR // 001', 940, 92);

      frontCtx.textAlign = 'left';

      // Name: REHAN AHMAD
      frontCtx.fillStyle = '#f5f0eb';
      frontCtx.font = '800 58px "Outfit", sans-serif';
      frontCtx.letterSpacing = '1px';
      frontCtx.fillText('REHAN AHMAD', 390, 168);

      // Professional Title
      frontCtx.fillStyle = '#d4af37';
      frontCtx.font = '600 16px "Inter", sans-serif';
      frontCtx.letterSpacing = '7px';
      frontCtx.fillText('CREATIVE VIDEO EDITOR', 390, 212);

      // Divider line
      frontCtx.strokeStyle = 'rgba(212, 175, 55, 0.2)';
      frontCtx.lineWidth = 1;
      frontCtx.beginPath();
      frontCtx.moveTo(390, 238);
      frontCtx.lineTo(940, 238);
      frontCtx.stroke();

      // Details Grid
      const details = [
        { label: 'LOCATION', val: 'DELHI, INDIA' },
        { label: 'EXPERIENCE', val: '01+ YEAR' },
        { label: 'STATUS', val: 'AVAILABLE FOR FREELANCE' },
        { label: 'FOCUS', val: 'VISUAL STORYTELLING' }
      ];

      details.forEach((item, index) => {
        const col = index % 2;
        const row = Math.floor(index / 2);
        const x = 390 + col * 285;
        const y = 285 + row * 85;

        // Label
        frontCtx.fillStyle = 'rgba(212, 175, 55, 0.6)';
        frontCtx.font = 'bold 9px "Inter", sans-serif';
        frontCtx.letterSpacing = '4px';
        frontCtx.fillText(item.label, x, y);

        // Value
        frontCtx.fillStyle = '#f5f0eb';
        frontCtx.font = '600 13px "Outfit", sans-serif';
        frontCtx.letterSpacing = '1px';
        frontCtx.fillText(item.val, x, y + 22);
      });

      // Speciality Area
      const specY = 445;
      frontCtx.fillStyle = 'rgba(212, 175, 55, 0.6)';
      frontCtx.font = 'bold 9px "Inter", sans-serif';
      frontCtx.letterSpacing = '4px';
      frontCtx.fillText('SPECIALITY FOCUS', 390, specY);

      frontCtx.fillStyle = '#f5f0eb';
      frontCtx.font = '600 12px "Outfit", sans-serif';
      frontCtx.letterSpacing = '2px';
      frontCtx.fillText('VISUAL STORYTELLING  //  CINEMATIC EDITING  //  COLOR GRADING', 390, specY + 22);

      // Fine Barcode details at the bottom
      const bX = 390, bY = 515, bW = 550, bH = 34;
      let currX = bX;
      frontCtx.fillStyle = '#d4af37';
      
      let seed = 0.829;
      const pseudoRandom = () => {
        const x = Math.sin(seed++) * 10000;
        return x - Math.floor(x);
      };

      while (currX < bX + bW) {
        const stripeW = pseudoRandom() * 6 + 1.5;
        const gap = pseudoRandom() * 5 + 1.5;
        frontCtx.fillRect(currX, bY, stripeW, bH);
        currX += stripeW + gap;
      }

      frontCtx.fillStyle = 'rgba(245, 240, 235, 0.25)';
      frontCtx.font = '10px "Courier New"';
      frontCtx.textAlign = 'center';
      frontCtx.fillText('R E H A N  A H M A D  //  C R E A T I V E  E D I T O R', bX + bW/2, bY + bH + 15);

      frontCtx.restore();
    };

    let drawBack = () => {
      // Clear transparent
      backCtx.clearRect(0, 0, 1024, 646);

      // Clip canvas drawing to card shape
      backCtx.save();
      backCtx.beginPath();
      backCtx.roundRect(0, 0, 1024, 646, 36);
      backCtx.clip();

      // 1. Warm dark background
      backCtx.fillStyle = '#161310';
      backCtx.fillRect(0, 0, 1024, 646);

      // Fine grain
      for (let i = 0; i < 22000; i++) {
        const x = Math.sin(i * 99) * 1024;
        const y = Math.cos(i * 37) * 646;
        const opacity = Math.random() * 0.035;
        backCtx.fillStyle = `rgba(255, 255, 255, ${opacity})`;
        backCtx.fillRect(Math.abs(x), Math.abs(y), 1.2, 1.2);
      }

      // Border (dashed)
      backCtx.strokeStyle = 'rgba(212, 175, 55, 0.3)';
      backCtx.lineWidth = 4;
      backCtx.setLineDash([12, 12]);
      backCtx.beginPath();
      backCtx.roundRect(20, 20, 1024 - 40, 646 - 40, 24);
      backCtx.stroke();
      backCtx.setLineDash([]); // Reset

      // Viewfinder corners
      backCtx.strokeStyle = '#d4af37';
      backCtx.lineWidth = 3;
      const offset = 55;
      const size = 30;
      backCtx.beginPath();
      // TL
      backCtx.moveTo(offset, offset + size); backCtx.lineTo(offset, offset); backCtx.lineTo(offset + size, offset);
      // TR
      backCtx.moveTo(1024 - offset, offset + size); backCtx.lineTo(1024 - offset, offset); backCtx.lineTo(1024 - offset - size, offset);
      // BL
      backCtx.moveTo(offset, 646 - offset - size); backCtx.lineTo(offset, 646 - offset); backCtx.lineTo(offset + size, 646 - offset);
      // BR
      backCtx.moveTo(1024 - offset, 646 - offset - size); backCtx.lineTo(1024 - offset, 646 - offset); backCtx.lineTo(1024 - offset - size, 646 - offset);
      backCtx.stroke();

      // Technical grids
      backCtx.strokeStyle = 'rgba(212, 175, 55, 0.06)';
      backCtx.lineWidth = 1;
      const gInset = 50;
      const gW = 1024 - 100;
      const gH = 646 - 100;
      for (let i = 1; i < 4; i++) {
        backCtx.beginPath();
        backCtx.moveTo(gInset + (gW * i) / 4, gInset); backCtx.lineTo(gInset + (gW * i) / 4, gInset + gH);
        backCtx.moveTo(gInset, gInset + (gH * i) / 4); backCtx.lineTo(gInset + gW, gInset + (gH * i) / 4);
        backCtx.stroke();
      }

      // Background watermark text
      backCtx.textAlign = 'center';
      backCtx.fillStyle = 'rgba(212, 175, 55, 0.015)';
      backCtx.font = '800 85px "Outfit", sans-serif';
      backCtx.fillText('STORY BEFORE EFFECTS', 1024/2, 230);
      backCtx.fillText('DELHI // INDIA', 1024/2, 450);

      // Identity & Title
      backCtx.fillStyle = '#f5f0eb';
      backCtx.font = '800 36px "Outfit", sans-serif';
      backCtx.letterSpacing = '4px';
      backCtx.fillText('REHAN AHMAD', 1024/2, 160);

      backCtx.fillStyle = '#d4af37';
      backCtx.font = '600 14px "Inter", sans-serif';
      backCtx.letterSpacing = '8px';
      backCtx.fillText('CREATIVE VIDEO EDITOR', 1024/2, 205);

      // Philosophy statements
      backCtx.fillStyle = 'rgba(245, 240, 235, 0.9)';
      backCtx.font = 'italic 16px "Playfair Display", serif';
      backCtx.fillText('“STORY BEFORE EFFECTS.”', 1024/2, 255);

      backCtx.fillStyle = 'rgba(245, 240, 235, 0.8)';
      backCtx.font = '600 12px "Inter", sans-serif';
      backCtx.letterSpacing = '3px';
      backCtx.fillText('EVERY CUT SHOULD HAVE A PURPOSE.', 1024/2, 290);
      backCtx.fillText('EVERY TRANSITION SHOULD SUPPORT THE RHYTHM.', 1024/2, 315);
      backCtx.fillText('EVERY FRAME SHOULD MOVE THE STORY FORWARD.', 1024/2, 340);

      // Divider line
      backCtx.strokeStyle = 'rgba(212, 175, 55, 0.15)';
      backCtx.lineWidth = 1;
      backCtx.beginPath();
      backCtx.moveTo(250, 375);
      backCtx.lineTo(1024 - 250, 375);
      backCtx.stroke();

      // Focus items
      backCtx.fillStyle = 'rgba(212, 175, 55, 0.6)';
      backCtx.font = 'bold 9px "Inter", sans-serif';
      backCtx.letterSpacing = '4px';
      backCtx.fillText('CORE FOCUS DISCIPLINE', 1024/2, 405);

      backCtx.fillStyle = '#f5f0eb';
      backCtx.font = '600 12px "Outfit", sans-serif';
      backCtx.letterSpacing = '2px';
      backCtx.fillText('VIDEO EDITING  /  VISUAL STORYTELLING  /  MOTION GRAPHICS', 1024/2, 435);
      backCtx.fillText('CINEMATIC EDITING  /  COLOR GRADING  /  SOCIAL CONTENT', 1024/2, 462);

      // Micro Details
      backCtx.fillStyle = 'rgba(245, 240, 235, 0.35)';
      backCtx.font = '10px "Courier New"';
      backCtx.fillText('REHAN / CREATIVE ACCESS SYSTEM / DELHI, INDIA / FREELANCE', 1024/2, 515);

      // Circuit chip icon at the bottom
      const cW = 80, cH = 54;
      const cX = 1024/2 - cW/2;
      const cY = 538;

      backCtx.fillStyle = '#16120e';
      backCtx.beginPath();
      backCtx.roundRect(cX, cY, cW, cH, 8);
      backCtx.fill();
      backCtx.strokeStyle = '#d4af37';
      backCtx.lineWidth = 2;
      backCtx.stroke();

      backCtx.beginPath();
      backCtx.moveTo(1024/2, cY); backCtx.lineTo(1024/2, cY + cH);
      backCtx.moveTo(1024/2 - 20, cY); backCtx.lineTo(1024/2 - 20, cY + cH);
      backCtx.moveTo(1024/2 + 20, cY); backCtx.lineTo(1024/2 + 20, cY + cH);
      backCtx.moveTo(cX, cY + cH/2); backCtx.lineTo(cX + cW, cY + cH/2);
      backCtx.stroke();

      backCtx.restore();
    };

    drawBack = () => {
      backCtx.clearRect(0, 0, 1024, 646);

      backCtx.save();
      backCtx.beginPath();
      backCtx.roundRect(0, 0, 1024, 646, 36);
      backCtx.clip();

      backCtx.fillStyle = '#17120f';
      backCtx.fillRect(0, 0, 1024, 646);

      const creamGlow = backCtx.createRadialGradient(760, 160, 20, 760, 160, 520);
      creamGlow.addColorStop(0, 'rgba(255, 246, 225, 0.18)');
      creamGlow.addColorStop(0.38, 'rgba(210, 166, 80, 0.07)');
      creamGlow.addColorStop(1, 'rgba(255, 246, 225, 0)');
      backCtx.fillStyle = creamGlow;
      backCtx.fillRect(0, 0, 1024, 646);

      for (let i = 0; i < 18000; i++) {
        const x = Math.abs(Math.sin(i * 37.17) * 1024);
        const y = Math.abs(Math.cos(i * 21.91) * 646);
        const opacity = (Math.sin(i * 0.77) + 1) * 0.014;
        backCtx.fillStyle = `rgba(255, 255, 255, ${opacity})`;
        backCtx.fillRect(x, y, 1, 1);
      }

      backCtx.strokeStyle = '#d0a64e';
      backCtx.lineWidth = 7;
      backCtx.beginPath();
      backCtx.roundRect(20, 20, 984, 606, 24);
      backCtx.stroke();

      backCtx.strokeStyle = 'rgba(255, 241, 210, 0.16)';
      backCtx.lineWidth = 1.5;
      backCtx.beginPath();
      backCtx.roundRect(36, 36, 952, 574, 18);
      backCtx.stroke();

      backCtx.strokeStyle = 'rgba(208, 166, 78, 0.11)';
      backCtx.lineWidth = 1;
      for (let x = 150; x <= 850; x += 175) {
        backCtx.beginPath();
        backCtx.moveTo(x, 72);
        backCtx.lineTo(x, 574);
        backCtx.stroke();
      }
      for (let y = 150; y <= 500; y += 88) {
        backCtx.beginPath();
        backCtx.moveTo(72, y);
        backCtx.lineTo(952, y);
        backCtx.stroke();
      }

      backCtx.fillStyle = 'rgba(208, 166, 78, 0.035)';
      backCtx.font = '800 92px "Outfit", sans-serif';
      backCtx.textAlign = 'center';
      backCtx.fillText('STORY', 512, 258);
      backCtx.fillText('PURPOSE', 512, 438);

      backCtx.textAlign = 'left';
      backCtx.fillStyle = 'rgba(255, 246, 225, 0.62)';
      backCtx.font = '600 13px "Inter", sans-serif';
      backCtx.fillText('BACK SIDE // EDITING PHILOSOPHY', 72, 86);

      backCtx.textAlign = 'right';
      backCtx.fillStyle = '#d0a64e';
      backCtx.font = '700 13px "Inter", sans-serif';
      backCtx.fillText('DELHI, INDIA', 952, 86);

      backCtx.textAlign = 'left';
      backCtx.fillStyle = '#fff4dc';
      backCtx.font = '800 48px "Outfit", sans-serif';
      backCtx.fillText('REHAN AHMAD', 72, 158);

      backCtx.fillStyle = '#d0a64e';
      backCtx.font = '700 17px "Inter", sans-serif';
      backCtx.fillText('CREATIVE VIDEO EDITOR', 72, 198);

      backCtx.strokeStyle = 'rgba(208, 166, 78, 0.28)';
      backCtx.lineWidth = 1;
      backCtx.beginPath();
      backCtx.moveTo(72, 228);
      backCtx.lineTo(952, 228);
      backCtx.stroke();

      backCtx.fillStyle = '#fff4dc';
      backCtx.font = '800 34px "Outfit", sans-serif';
      backCtx.fillText('STORY BEFORE EFFECTS.', 72, 286);

      const statements = [
        'EVERY CUT SHOULD HAVE PURPOSE.',
        'EVERY TRANSITION SHOULD SUPPORT THE RHYTHM.',
        'EVERY FRAME SHOULD MOVE THE STORY FORWARD.',
      ];

      backCtx.fillStyle = 'rgba(255, 244, 220, 0.86)';
      backCtx.font = '700 15px "Inter", sans-serif';
      statements.forEach((statement, index) => {
        backCtx.fillText(statement, 72, 336 + index * 32);
      });

      backCtx.strokeStyle = 'rgba(208, 166, 78, 0.18)';
      backCtx.beginPath();
      backCtx.moveTo(592, 264);
      backCtx.lineTo(592, 478);
      backCtx.stroke();

      backCtx.fillStyle = '#d0a64e';
      backCtx.font = '800 15px "Inter", sans-serif';
      backCtx.fillText('FOCUS:', 640, 286);

      const focusItems = [
        'VIDEO EDITING',
        'VISUAL STORYTELLING',
        'MOTION GRAPHICS',
        'CINEMATIC EDITING',
        'COLOR GRADING',
      ];

      backCtx.fillStyle = '#fff4dc';
      backCtx.font = '700 17px "Outfit", sans-serif';
      focusItems.forEach((item, index) => {
        backCtx.fillText(item, 640, 326 + index * 31);
      });

      backCtx.fillStyle = 'rgba(255, 244, 220, 0.44)';
      backCtx.font = '600 12px "Inter", sans-serif';
      backCtx.fillText('AVAILABLE FOR FREELANCE', 72, 540);
      backCtx.fillText('DELHI, INDIA', 72, 568);

      backCtx.textAlign = 'right';
      backCtx.fillStyle = 'rgba(208, 166, 78, 0.55)';
      backCtx.font = '11px "Courier New"';
      backCtx.fillText('REHAN / CREATIVE ACCESS / STORY-FIRST EDITING', 952, 556);

      backCtx.restore();
    };

    // Draw initially to avoid flashes of white
    drawFront(false);
    drawBack();

    const textureFrontInit = new THREE.CanvasTexture(frontCanvas);
    textureFrontInit.minFilter = THREE.LinearFilter;
    textureFrontInit.generateMipmaps = false;

    const textureBackInit = new THREE.CanvasTexture(backCanvas);
    textureBackInit.minFilter = THREE.LinearFilter;
    textureBackInit.generateMipmaps = false;

    setFrontTexture(textureFrontInit);
    setBackTexture(textureBackInit);

    // Register onload BEFORE setting src
    img.onload = () => {
      drawFront(true);
      // Create a brand new CanvasTexture reference to ensure R3F detects mutation and re-binds
      const updatedTexture = new THREE.CanvasTexture(frontCanvas);
      updatedTexture.minFilter = THREE.LinearFilter;
      updatedTexture.generateMipmaps = false;
      updatedTexture.needsUpdate = true;
      setFrontTexture(updatedTexture);
    };
    img.src = rehanPortrait;

    return () => {
      textureFrontInit.dispose();
      textureBackInit.dispose();
    };
  }, []);

  useEffect(() => {
    if (!cardRef.current) return;
    cardRef.current.rotation.y = side === 'back' ? Math.PI : 0;
  }, [cardRef, side]);

  // useFrame controls the child mesh's pointer tilt.
  // The outer group (cardRef) is reserved exclusively for GSAP scrolling, preventing conflicts.
  useFrame((state) => {
    if (innerRef.current) {
      // Tilt max ~15 degrees in rotation based on mouse coordinates
      const targetTiltY = state.pointer.x * 0.25; // Y axis rotation (tilts side to side)
      const targetTiltX = -state.pointer.y * 0.20; // X axis rotation (tilts up and down)

      innerRef.current.rotation.x = THREE.MathUtils.lerp(innerRef.current.rotation.x, targetTiltX, 0.08);
      innerRef.current.rotation.y = THREE.MathUtils.lerp(innerRef.current.rotation.y, targetTiltY, 0.08);
    }
  });

  if (!frontTexture || !backTexture) return null;

  return (
    <group ref={cardRef} rotation={[0, side === 'back' ? Math.PI : 0, 0]}>
      <group ref={innerRef}>
        {/* RoundedBox creates the beveled physical card edges and provides thickness */}
        <RoundedBox
          args={[3.17, 2.0, 0.05]} // Aspect ratio 1.586
          radius={0.06}
          smoothness={4}
          castShadow
          receiveShadow
        >
          {/* Main card body material. Anodized dark bronze plastic style */}
          <meshStandardMaterial color="#211a14" roughness={0.65} metalness={0.4} />
        </RoundedBox>

        {/* Front Face Layer Plane: Offset slightly in front (+Z) to prevent z-fighting */}
        <mesh position={[0, 0, 0.026]} castShadow receiveShadow>
          <planeGeometry args={[3.17, 2.0]} />
          <meshStandardMaterial
            map={frontTexture}
            transparent={true}
            roughness={0.25}
            metalness={0.15}
            alphaTest={0.01}
          />
        </mesh>

        {/* Back Face Layer Plane: Offset slightly in back (-Z) and rotated 180 degrees */}
        <mesh position={[0, 0, -0.026]} rotation={[0, Math.PI, 0]} castShadow receiveShadow>
          <planeGeometry args={[3.17, 2.0]} />
          <meshStandardMaterial
            map={backTexture}
            transparent={true}
            roughness={0.3}
            metalness={0.1}
            alphaTest={0.01}
          />
        </mesh>
      </group>
    </group>
  );
};

export default IdentityCard;
