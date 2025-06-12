"use client";
import { Folder, FolderTree, FileCode, Undo2 } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { useRouter, useSearchParams } from "next/navigation";
import '../../styles/backend.css';
import { BostaoIdioma } from '@/components/botoes';
import textos_backend from '../../texts/textos_backend.json';
import { SvgJavaScript, SvgPython } from '@/components/svgs';

export default function Backend() {
  const params = useSearchParams();
  const router = useRouter();

  const initialState = params.get('lang') || 'pt';
  const [lang, setLang] = useState(initialState);
  const [selectedCodeLang, setSelectedCodeLang] = useState(null);
  const [selectedProject, setSelectedProject] = useState(null);

  const codeProjects = textos_backend.projetos[lang][selectedCodeLang] || {};
  const projectNames = Object.keys(codeProjects);

  useEffect(() => {
    setSelectedProject(null)
  },[lang])


  return (
    <>
      <div className="explorer-window">
        <div className="explorer-header">
          <span className="explorer-title">Explorer</span>
          {/* Se quiser implementar fechar: crie setVisible ou remova o botão */}
          <button className="close-btn" onClick={() => router.push('/')} title="Fechar">
            ×
          </button>
        </div>

        <div className="explorer-content">
          <div className="backendos-container">
            {/* Sidebar */}
            <div className="sidebar">
              <h2>{lang === 'en' ? 'Folders' : 'Pastas'}</h2>
              <div className="nav-section">
                <button onClick={() => { setSelectedCodeLang(null); setSelectedProject(null); }} className='foldinho'>
                  📁 Backend
                </button>
                <button onClick={() => { setSelectedCodeLang("Python"); setSelectedProject(null); }}>
                  <FolderTree size={24} color='#333' /> Python
                </button>
                <button onClick={() => { setSelectedCodeLang("Javascript"); setSelectedProject(null); }}>
                  <FolderTree size={24} color='#333' /> Javascript
                </button>
              </div>
            </div>

            {/* Explorer */}
            <div className="explorer">
              <h2 className="title">{selectedCodeLang || 'Backend'}</h2>
              <h3>{textos_backend.geral[lang][selectedCodeLang ? 'sla2' : 'sla']}</h3>

              <div className="folder-grid">
                {!selectedCodeLang ? (
                  <>
                    <div className="folder" onClick={() => setSelectedCodeLang('Javascript')}>
                      <Folder size={64} color="#666" />
                      <span>Javascript</span>
                    </div>
                    <div className="folder" onClick={() => setSelectedCodeLang('Python')}>
                      <Folder size={64} color="#666" />
                      <span>Python</span>
                    </div>
                  </>
                ) : (
                  projectNames.map((projectName) => (
                    <div
                      key={projectName}
                      className="folder"
                      onClick={() =>
                        setSelectedProject({ name: projectName, ...codeProjects[projectName] })
                      }
                    >
                      {selectedCodeLang == 'Python' ? <SvgPython/> : <SvgJavaScript/>}
                      <div className='folder_text'>
                        <span>{projectName}</span>
                        <span className='stack'>
                          [{codeProjects[projectName].stack.join(', ')}]
                        </span>
                      </div>
                    </div>
                  ))
                )}
              </div>

              <div onClick={() => router.push('/')} className='back-button'>
                <Undo2 />
                {lang === 'en' ? 'Go back to the home page' : 'Voltar para a página inicial'}
              </div>
            </div>

            {/* Viewer */}
            <div className="viewer">
              {selectedProject ? (
                <div key={`${selectedProject.name}-${lang}`}>
                  <h3>{selectedProject.name}</h3>
                  <p style={{ margin: '12px 0', fontSize: '16px' }}>{selectedProject.desc}</p>
                  <h4>{lang === 'en' ? 'Technologies used:' : 'Tecnologias usadas:'}</h4>
                  <ul className="stack-list">
                    {selectedProject.stack.map((tech, index) => (
                      <li key={index} className="stack-item">{tech}</li>
                    ))}
                  </ul>
                </div>
              ) : (
                <p className="placeholder">
                  {lang === 'en' ? 'Select a project to view details' : 'Selecione um projeto para visualizar detalhes'}
                </p>
              )}
            </div>
          </div>
        </div>
      </div>

      <BostaoIdioma onToggle={setLang} initialState={initialState} />
    </>
  );
}
