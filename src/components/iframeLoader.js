import { useState, useEffect } from 'react';
import { LoadingSvg, OutroLoadingSvg } from './svgs';

export default function IframeLoader({ src, title, style, sandbox }) {
  const [mounted, setMounted] = useState(false);
  const [status, setStatus] = useState('loading');

  useEffect(() => {
    setMounted(true);
  }, []);

  const handleLoad = () => setStatus('loaded');
  const handleError = () => setStatus('error');

  return (
    <div style={{ position: 'relative', ...style }}>
      {!mounted && (
        <div style={{
          position: 'absolute', top: 0, left: 0, right: 0, bottom: 0,
          display: 'flex', alignItems: 'center', justifyContent: 'center'
        }}>
          Carregando componente...
        </div>
      )}
      {mounted && status === 'loading' && (
            <OutroLoadingSvg height={"900px"}/>
      )}
      {mounted && status === 'error' && (
        <div style={{
          position: 'absolute', top: 0, left: 0, right: 0, bottom: 0,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          background: '#f8d7da', color: '#721c24'
        }}>
          Erro ao carregar conteúdo.
        </div>
      )}
      {mounted && (
        <iframe
          title={title}
          src={src}
          style={{
            width: '100%',
            height: '100%',
            border: 'none',
            display: status === 'loaded' ? 'block' : 'none',
          }}
          onLoad={handleLoad}
          onError={handleError}
          sandbox={sandbox}
        />
      )}
    </div>
  );
}
