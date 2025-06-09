"use client";
import {Text as DreiText, Stars } from "@react-three/drei";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { useRef, useState, useEffect } from "react";
import { ArrowRight, ArrowLeft, Undo2} from "lucide-react"
import { useRouter } from "next/navigation";
import * as THREE from "three";

import "../../styles/frontend.css";

const habilidades = {
  "React": [
    "Desenvolvimento de componentes reutilizáveis com hooks personalizados",
    "Gerenciamento de estado com Context API e Redux",
    "Otimização de performance com memoização e lazy loading",
    "Boas práticas com TypeScript e ESLint"
  ],
  "Next.js": [
    "Renderização híbrida (SSR, SSG e ISR)",
    "API Routes e middlewares para lógica backend integrada",
    "Autenticação segura com NextAuth",
    "Incremental Static Regeneration (ISR) aplicado em projetos reais"
  ],
  "JavaScript": [
    "Programação assíncrona (Promises, async/await, fetch)",
    "Manipulação avançada de arrays e objetos",
    "Design Patterns aplicados no frontend",
    "Integração com APIs REST e WebSockets"
  ],
  "Animações": [
    "Animações fluidas com Framer Motion e GSAP",
    "Transições entre páginas e microinterações",
    "Controle baseado em scroll e viewport",
    "Aplicações interativas com Three.js"
  ],
  "CSS": [
    "Design responsivo com Tailwind CSS",
    "Animações CSS3 e transições customizadas",
    "Utilização de pré-processadores como SASS",
    "Acessibilidade (WCAG) e boas práticas de UI/UX"
  ]
};


export default function Frontend() {
  let lang = "pt";

  const router = useRouter()

  const [rotationAngle, setRotationAngle] = useState(0);
  const [bloco, setBloco] = useState(0);

  const texts = ["React", "Next.js", "JavaScript", "Animações", "CSS"];
  const colors = ["cyan", "hotpink"];
  const numCubes = texts.length;

  const radius = 12;
  const angleRefs = useRef(new Array(numCubes).fill(0));

  const handleClick = (op) => {
    const delta = (2 * Math.PI) / numCubes;
    if (op == 'soma'){
      setRotationAngle((prev) => prev + delta);
    }
    if (op == 'sub'){
      setRotationAngle((prev) => prev - delta);
    }
  };

  return (
    <>
    <div className="frontend-container"> 
        <div className="displayFrontend">
          <h2>{texts[bloco]}</h2>
          <div className="skills-list"> 
            {habilidades[texts[bloco]]?.map((skill, index) => (
              <p key={index}>{skill}</p> 
            ))}
          </div>
        </div>

        <div className="setinhas">
          <div className="esq">
            <ArrowLeft onClick={() => handleClick('sub')} className="arrow-icon" />
          </div>
          <div className="meio" onClick={() => {router.push('/')}}>
              <Undo2 color="white" className="voltar"/>
              voltar
          </div>
          <div className="dir">
            <ArrowRight onClick={() => handleClick('soma')} className="arrow-icon" />
          </div>
        </div>

        <Canvas
          style={{ backgroundColor: "black", height: "45vw", width: "70%", borderRadius: "15px" }} // Adiciona border-radius ao canvas
          camera={{ position: [5, 0, 15] }}
        >
          <directionalLight position={[8, 0, 0]} intensity={1} />
          <directionalLight position={[-8, 0, 0]} intensity={1} />
          <directionalLight position={[0, 0, 16]} intensity={1} />
          <ambientLight intensity={0.3} />

          <Stars />

          <Planet position={[0, 0, 0]} size={4} color={"gray"} lang={lang} />

          {texts.map((text, i) => (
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
    </>
  );
}
function Cube({index,total,rotationAngle,onClick,size,color,texto,angleRefs,radius}) {
  const ref = useRef();
  const currentAngleRef = useRef(0);

  useFrame(() => {
    const baseAngle = (index / total) * 2 * Math.PI;
    const targetAngle = baseAngle + rotationAngle;

    currentAngleRef.current = THREE.MathUtils.lerp(
      currentAngleRef.current,
      targetAngle,
      0.1
    );

    const angle = currentAngleRef.current;
    angleRefs.current[index] = angle;

    ref.current.position.x = Math.cos(angle) * radius;
    ref.current.position.z = Math.sin(angle) * radius;

    ref.current.lookAt(0, 0, 0);
  });

  return (
    <group ref={ref}>
      <mesh onClick={onClick}>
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
  const textScreen =
    lang === "pt" ? "Minhas Habilidades Frontend" : "My Frontend Skills";

  const ref = useRef();
  const refGroup = useRef();
  const camera = useThree((state) => state.camera);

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
        {textScreen}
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