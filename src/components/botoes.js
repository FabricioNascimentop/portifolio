"use client"
import { useState } from "react";
import * as motion from "motion/react-client"
import styles from '../styles/components.module.css'


export function BostaoIdioma({ onToggle, initialState }) {
  let state = initialState === 'en' ? 0 : initialState === 'pt' ? 1 : null;
  const [isOn, setIsOn] = useState(state);

  const toggleSwitch = () => setIsOn(!isOn);

  return (
    <div className={styles.btnLang} onClick={() => {
      onToggle(prev => prev === 'pt' ? 'en' : 'pt');
    }}>
      <p>Português</p>
      <button className={`${styles.langToggle} ${isOn ? styles.left : styles.right}`} onClick={toggleSwitch}>
        <motion.div
          className={styles.langIcon}
          style={{
            backgroundImage: `url(${isOn ? "/Brasil.png" : "/eua.png"})`
          }}
          layout
          transition={{
            type: "spring",
            visualDuration: 0.4,
            bounce: 0.2,
          }}
        />
      </button>
      <p>Inglês</p>
    </div>
  );
}
export function BostaoLigar({item, setItem}){
    const [isOn, setIsOn] = useState(false);
    const handleClick = () => {
        const newState = !isOn
        setIsOn(newState);
        setItem(!item);
    };
  
    return (
      <div>
          <button
            onClick={handleClick}
            style={{'backgroundColor': 'transparent',
              'border': 'none'}}>
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              width="64"
              height="64"
              fill="transparent"
            >
              <path d="M12 2v8m5.657-5.657A8 8 0 1 1 6.343 4.343" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"/>
              <path d="M12 2v8m5.657-5.657A8 8 0 1 1 6.343 4.343" stroke="black" strokeWidth="1" strokeLinecap="round" />
            </svg>
          </button>
      </div>
    );
  };
  
export function BostaoEnviarParecidoComoWpp({onClick}) {
  return (
    <button
      type="button"
      onMouseOver={(e) => e.currentTarget.style.backgroundColor = "#20b058"}
      onMouseOut={(e) => e.currentTarget.style.backgroundColor = "#25D366"}
      onClick={onClick}
      className="botao-whatsapp"
    >
      <svg
        xmlns="http://www.w3.org/2000/svg"
        fill="white"
        viewBox="0 0 24 24"
        width="24"
        height="24"
      >
        <path d="M2 21l21-9L2 3v7l15 2-15 2v7z" />
      </svg>
    </button>
  );
}