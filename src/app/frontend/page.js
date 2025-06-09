"use client";
import { useRef, useState, useEffect } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Text as DreiText, Stars } from "@react-three/drei";
import { ArrowRight, ArrowLeft, Undo2 } from "lucide-react";
import { useRouter, useSearchParams } from "next/navigation";
import * as THREE from "three";

import textos_frontend from "../../texts/textos_frontend.json";
import { BostaoIdioma } from "@/components/botoes";
import "../../styles/frontend.css";

export default function Frontend() {
  const params = useSearchParams();
  const router = useRouter();

  const initialState = params.get("lang") || "pt";
  const [lang, setLang] = useState(initialState);
  const [rotationAngle, setRotationAngle] = useState(0);
  const [bloco, setBloco] = useState(0);

  const textos = ["React", "Next.js", "JavaScript", lang === "en" ? "Animations" : "Animações", "CSS"];
  const numCubes = textos.length;
  const colors = ["cyan", "hotpink","midnightblue","springgreen","rebeccapurple"];
  const radius = 12;
  const angleRefs = useRef(new Array(numCubes).fill(0));

  const handleClick = (op) => {
    const delta = (2 * Math.PI) / numCubes;
    setRotationAngle((prev) => prev + (op === "soma" ? delta : -delta));
  };

  return (
    <>
      <div className="frontend-container">
        <div className="displayFrontend">
          <h2>{textos[bloco]}</h2>
          <div className="skills-list">
            {(textos_frontend[textos[bloco]?.replace("Animations", "Animações")]?.[lang] || []).map((skill, i) => (
              <p key={i}>{skill}</p>
            ))}
          </div>
        </div>

        <div className="setinhas">
          <div className="esq">
            <ArrowLeft onClick={() => handleClick("sub")} className="arrow-icon" />
          </div>
          <div className="meio" onClick={() => router.push("/")}>
            <Undo2 color="white" className="voltar" />
            {lang == 'pt' ? 'Voltar' : 'Go Back'}
          </div>
          <div className="dir">
            <ArrowRight onClick={() => handleClick("soma")} className="arrow-icon" />
          </div>
        </div>

        <Canvas
          style={{ backgroundColor: "black", height: "45vw", width: "70%", borderRadius: "15px" }}
          camera={{ position: [5, 0, 15] }}
        >
          <ambientLight intensity={0.3} />
          <directionalLight position={[8, 0, 0]} intensity={1} />
          <directionalLight position={[-8, 0, 0]} intensity={1} />
          <directionalLight position={[0, 0, 16]} intensity={1} />

          <Stars />
          <Planet position={[0, 0, 0]} size={4} color="gray" lang={lang} />

          {textos.map((text, i) => (
            <Cube
              key={i}
              index={i}
              total={numCubes}
              rotationAngle={rotationAngle}
              angleRefs={angleRefs}
              size={[2.75, 1, 1]}
              color={colors[i % colors.length]}
              texto={text}
              radius={radius}
            />
          ))}

          <SyncBloco angleRefs={angleRefs} radius={radius} setBloco={setBloco} />
        </Canvas>
      </div>

      <BostaoIdioma onToggle={setLang} initialState={initialState} />
    </>
  );
}

function Cube({ index, total, rotationAngle, size, color, texto, angleRefs, radius }) {
  const ref = useRef();
  const currentAngleRef = useRef(0);

  useFrame(() => {
    const baseAngle = (index / total) * 2 * Math.PI;
    const targetAngle = baseAngle + rotationAngle;

    currentAngleRef.current = THREE.MathUtils.lerp(currentAngleRef.current, targetAngle, 0.1);

    const angle = currentAngleRef.current;
    angleRefs.current[index] = angle;

    ref.current.position.x = Math.cos(angle) * radius;
    ref.current.position.z = Math.sin(angle) * radius;
    ref.current.lookAt(0, 0, 0);
  });

  return (
    <group ref={ref}>
      <mesh>
        <boxGeometry args={size} />
        <meshStandardMaterial color={color} />
      </mesh>
      <DreiText
        position={[0, 0, -0.75]}
        fontSize={0.5}
        color="white"
        anchorX="center"
        anchorY="middle"
        outlineWidth={0.1}
        outlineColor="black"
        scale={[-1, 1, 0]}
      >
        {texto}
      </DreiText>
    </group>
  );
}

function Planet({ position, size, color, lang }) {
  const ref = useRef();
  const refGroup = useRef();
  const camera = useThree((state) => state.camera);

  const text = lang === "pt" ? "Minhas Habilidades Frontend" : "My Frontend Skills";

  useFrame(({ clock }) => {
    ref.current.rotation.y = clock.elapsedTime * 0.5;
    ref.current.rotation.x = clock.elapsedTime * 0.3;
    refGroup.current.lookAt(camera.position);
  });

  return (
    <group ref={refGroup}>
      <mesh ref={ref} position={position}>
        <icosahedronGeometry args={[size, 1]} />
        <meshStandardMaterial color={color} wireframe />
      </mesh>
      <DreiText
        position={[0, 5, 0]}
        color="white"
        anchorX="center"
        anchorY="middle"
        outlineWidth={0.1}
        outlineColor="black"
      >
        {text}
      </DreiText>
    </group>
  );
}

function SyncBloco({ angleRefs, radius, setBloco }) {
  useFrame(() => {
    let maxZ = -Infinity;
    let currentFront = 0;

    angleRefs.current.forEach((angle, i) => {
      const z = Math.sin(angle) * radius;
      if (z > maxZ) {
        maxZ = z;
        currentFront = i;
      }
    });

    setBloco(currentFront);
  });

  return null;
}
