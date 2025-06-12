import { motion } from 'framer-motion';
import { useEffect, useRef, useState } from "react";
import { SvgFechar,LoadingSvg, OutroLoadingSvg } from './svgs';
import { Palette, Settings } from 'lucide-react';
import { useRouter } from 'next/navigation';


{/*Função da tela do computador, nos primeiros 1,75 segundos mostra apenas uma animação de loading (LoadingSvg) e depois mostra "ChooseOS" (mais detalhes abaixo)*/}
export default function Screen({state, lang}) {
  const [showOS, setShowOS] = useState(false);
  useEffect(() => {
    const timer = setTimeout(() => {
      setShowOS(true);
    }, 1750);

    return () => clearTimeout(timer);
  }, []);

  return <>{showOS ? <ChooseOS  onToggle={() => {state(false)}} lang={lang}/> : <LoadingSvg />}</>;
}

{/*Inicia div com uma animação de crescimento e em seguida mostra 3 "botões" apontando para visualização do front, backend e um botão para fechar*/}
{/* ao se escolher o OS inicia-se uma animação e redireciona para /frontend ou /backend (visualizar pastas respectivas dentro /app para mais detalhes) */}
function ChooseOS({ onToggle, lang }) {
  const [loading, setLoading] = useState(false)
  const containerRef = useRef();
  const router = useRouter()

  
  const handleSelect = (rote) => {
    const timer = setTimeout(() => {
    router.push(`/${rote}?lang=${lang}`);
    }, 1750);
    setLoading(true)
  };

  
  return (
    <motion.div
      ref={containerRef}
      initial={{ opacity: 0, top:'-5px', left:'-5px', width: '315px', height:'180px' }}
      animate={{
        transition: { duration: 1 },
        opacity: 1,
        width: '900px',
        height: '600px',
        top: '-5px',
        left: '-5px'
      }}
      className='telaContent'>
      
        <h2>{lang == 'pt' ? "Escolha seu sistema operacional" : "Choose your operating system"}</h2>
        
        <div ref={containerRef} className="option-card-container">

        {loading ? <OutroLoadingSvg/> : (
          <>
              {/* ========== CARD BACKEND ========== */}
        <div
          className={"option-card backend"}
          onClick={() => handleSelect('backend')}
        >
          <Settings size={96} />
          <span className="option-label">Backend</span>
        
        </div>

          <div
          className={"option-card backend"}
          onClick={() => handleSelect('frontend')}
        >
          <Palette size={96} />
          <span className="option-label">Frontend</span>
        
        </div>
          </>
        )}
    
      </div>
        <div onClick={() => onToggle(false)} className='fechamento'>
          <SvgFechar />
        </div>
    </motion.div>
  );
}

