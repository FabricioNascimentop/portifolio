'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { useState, useEffect } from 'react';
import Screen from './screen';

export const LoadingSvg = () => {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setVisible(false), 1750);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="divLoading">
      <AnimatePresence>
        {visible ? (
          <motion.svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 303 184"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
          >
            <motion.circle
              cx="150"
              cy="75"
              r="32"
              fill="none"
              stroke="currentColor"
              strokeWidth="4"
              strokeLinecap="round"
              strokeDasharray="100, 40"
              initial={{ rotate: 0 }}
              animate={{ rotate: 360 }}
              transition={{ repeat: Infinity, duration: 1, ease: 'linear' }}
            />
            <motion.text x="150" y="130" fill="currentColor" textAnchor="middle" className="loading_text">
              loading
            </motion.text>
          </motion.svg>
        ): <Screen/>}
      </AnimatePresence>
    </div>
  );
};




export function OutroLoadingSvg({height}) {
  return (
    <motion.div
      className="outro-loading-container"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
      style={{height: height}}
    >
      <motion.svg
        width="60"
        height="60"
        viewBox="0 0 60 60"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        initial={{ rotate: 0 }}
        animate={{ rotate: 360 }}
        transition={{
          duration: 1.5,
          ease: "linear",
          repeat: Infinity,
        }}
      >
        <motion.path
          d="M30 5 C43.8071 5 55 16.1929 55 30 C55 43.8071 43.8071 55 30 55 C16.1929 55 5 43.8071 5 30 C5 16.1929 16.1929 5 30 5Z"
          stroke="white"
          strokeWidth="4"
          strokeLinecap="round"
          strokeDasharray="100 200" 
          initial={{ rotate: 0 }}
          animate={{ rotate: 360 }} 
          transition={{
            duration: 1,
            ease: "linear",
            repeat: Infinity,
          }}
          style={{ originX: '50%', originY: '50%' }}
        />

        
      </motion.svg>

      <motion.p
        className="loading-text"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3, duration: 0.8, repeat: Infinity, repeatType: "reverse" }}
        style={{
          color: 'white',
          fontSize: '28px',
          fontWeight: 'normal',
          marginTop: '10px',
          position: 'absolute',
          top: 'calc(50% + 40px)'
        }}
      >
        Carregando...
      </motion.p>
    </motion.div>
  );
}

export const SvgFechar = ({ size = 50, color = 'white'}) => {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      viewBox="0 0 25 25"
      fill="none"
      stroke={color}
      strokeWidth="5"
      strokeLinecap="round"
      strokeLinejoin="round"
      className='fechar_svg'
      >
      <path d="M18 6L6 18M6 6l12 12" />
    </svg>
  );
};

export const SVGAquarela = () => {
    return (
        <svg
            xmlns="http://www.w3.org/2000/svg"
            style={{ height: '6rem', width: '6rem', color: '#666666', marginBottom: '1.5rem' }}
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
        >
            {/* Cabo do pincel */}
            <path d="M12 2L12 18"></path>
            {/* Cerdas do pincel */}
            <path d="M10 18H14L12 22Z"></path>
            {/* Detalhe da tinta/aquarela */}
            <path d="M16 10C16 12.21 15.105 14.105 14 15C12.895 14.105 12 12.21 12 10C12 7.79 12.895 5.895 14 5C15.105 5.895 16 7.79 16 10Z" fill="currentColor" stroke="none"></path>
            <path d="M8 10C8 12.21 8.895 14.105 10 15C11.105 14.105 12 12.21 12 10C12 7.79 11.105 5.895 10 5C8.895 5.895 8 7.79 8 10Z" fill="currentColor" stroke="none"></path>
            <path d="M12 10C12 12.21 12.895 14.105 14 15C15.105 14.105 16 12.21 16 10C16 7.79 15.105 5.895 14 5C12.895 5.895 12 7.79 12 10Z" fill="currentColor" stroke="none"></path>
        </svg>
    );
};

export const SVGEngrenagem = () => {
  return(
    <svg
              xmlns="http://www.w3.org/2000/svg"
              className="option-icon icon-color-primary"
              viewBox="0 0 24 24"
              fill="none"
            >
              <circle cx="12" cy="12" r="3"></circle>
              <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 
                0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 
                0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 
                1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 
                0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 
                1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 
                0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 
                1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 
                0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 
                1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 
                0 1.82.33H9a1.65 1.65 0 0 0 1.51-1V3a2 2 0 0 
                1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 
                1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 
                1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 
                0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 
                1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"
              ></path>
            </svg>
  )
}
export const SvgPython = ({ width = 64, height = 64 }) => (
  <svg 
    width={width} 
    height={height} 
    viewBox="0 0 32.00 32.00" 
    fill="none" 
    xmlns="http://www.w3.org/2000/svg" 
    stroke="#000000" 
    strokeWidth="0.00032"
  >
    <g id="SVGRepo_bgCarrier" strokeWidth="0"></g>
    <g id="SVGRepo_tracerCarrier" strokeLinecap="round" strokeLinejoin="round"></g>
    <g id="SVGRepo_iconCarrier"> 
      <path 
        fillRule="evenodd" 
        clipRule="evenodd" 
        d="M13.0164 2C10.8193 2 9.03825 3.72453 9.03825 5.85185V8.51852H15.9235V9.25926H5.97814C3.78107 9.25926 2 10.9838 2 13.1111L2 18.8889C2 21.0162 3.78107 22.7407 5.97814 22.7407H8.27322V19.4815C8.27322 17.3542 10.0543 15.6296 12.2514 15.6296H19.5956C21.4547 15.6296 22.9617 14.1704 22.9617 12.3704V5.85185C22.9617 3.72453 21.1807 2 18.9836 2H13.0164ZM12.0984 6.74074C12.8589 6.74074 13.4754 6.14378 13.4754 5.40741C13.4754 4.67103 12.8589 4.07407 12.0984 4.07407C11.3378 4.07407 10.7213 4.67103 10.7213 5.40741C10.7213 6.14378 11.3378 6.74074 12.0984 6.74074Z" 
        fill="url(#paint0_linear_87_8204)"
      ></path> 
      <path 
        fillRule="evenodd" 
        clipRule="evenodd" 
        d="M18.9834 30C21.1805 30 22.9616 28.2755 22.9616 26.1482V23.4815L16.0763 23.4815L16.0763 22.7408L26.0217 22.7408C28.2188 22.7408 29.9998 21.0162 29.9998 18.8889V13.1111C29.9998 10.9838 28.2188 9.25928 26.0217 9.25928L23.7266 9.25928V12.5185C23.7266 14.6459 21.9455 16.3704 19.7485 16.3704L12.4042 16.3704C10.5451 16.3704 9.03809 17.8296 9.03809 19.6296L9.03809 26.1482C9.03809 28.2755 10.8192 30 13.0162 30H18.9834ZM19.9015 25.2593C19.1409 25.2593 18.5244 25.8562 18.5244 26.5926C18.5244 27.329 19.1409 27.9259 19.9015 27.9259C20.662 27.9259 21.2785 27.329 21.2785 26.5926C21.2785 25.8562 20.662 25.2593 19.9015 25.2593Z" 
        fill="url(#paint1_linear_87_8204)"
      ></path> 
      <defs> 
        <linearGradient 
          id="paint0_linear_87_8204" 
          x1="12.4809" 
          y1="2" 
          x2="12.4809" 
          y2="22.7407" 
          gradientUnits="userSpaceOnUse"
        > 
          <stop stopColor="#327EBD"></stop> 
          <stop offset="1" stopColor="#1565A7"></stop> 
        </linearGradient> 
        <linearGradient 
          id="paint1_linear_87_8204" 
          x1="19.519" 
          y1="9.25928" 
          x2="19.519" 
          y2="30" 
          gradientUnits="userSpaceOnUse"
        > 
          <stop stopColor="#FFDA4B"></stop> 
          <stop offset="1" stopColor="#F9C600"></stop> 
        </linearGradient> 
      </defs> 
    </g>
  </svg>
);

export const SvgJavaScript = ({ width = 64, height = 64 }) => (
  <svg 
    width={width} 
    height={height} 
    viewBox="0 0 256 256" 
    xmlns="http://www.w3.org/2000/svg" 
    preserveAspectRatio="xMinYMin meet" 
    fill="#000000"
  >
    <g id="SVGRepo_bgCarrier" strokeWidth="0"></g>
    <g id="SVGRepo_tracerCarrier" strokeLinecap="round" strokeLinejoin="round"></g>
    <g id="SVGRepo_iconCarrier">
      <path d="M0 0h256v256H0V0z" fill="#F7DF1E"></path>
      <path d="M67.312 213.932l19.59-11.856c3.78 6.701 7.218 12.371 15.465 12.371 7.905 0 12.89-3.092 12.89-15.12v-81.798h24.057v82.138c0 24.917-14.606 36.259-35.916 36.259-19.245 0-30.416-9.967-36.087-21.996M152.381 211.354l19.588-11.341c5.157 8.421 11.859 14.607 23.715 14.607 9.969 0 16.325-4.984 16.325-11.858 0-8.248-6.53-11.17-17.528-15.98l-6.013-2.58c-17.357-7.387-28.87-16.667-28.87-36.257 0-18.044 13.747-31.792 35.228-31.792 15.294 0 26.292 5.328 34.196 19.247L210.29 147.43c-4.125-7.389-8.591-10.31-15.465-10.31-7.046 0-11.514 4.468-11.514 10.31 0 7.217 4.468 10.14 14.778 14.608l6.014 2.577c20.45 8.765 31.963 17.7 31.963 37.804 0 21.654-17.012 33.51-39.867 33.51-22.339 0-36.774-10.654-43.819-24.574"></path>
    </g>
  </svg>
);