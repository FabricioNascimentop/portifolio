import { useState } from 'react';
import Image from 'next/image';
import { Navigation } from 'swiper/modules';
import { Swiper, SwiperSlide } from 'swiper/react';


import textos_projetos from '../../texts/textos_projetos.json'

import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/navigation';
import IframeLoader from '../iframeLoader';




export default function AutoCar({lang}) {

  return (
    <AutoCarView lang={lang}/>
  );
}

function AutoCarView({lang}){
  const pages = ['/', 'contatos', 'carros', '/carros/Nissan%20Altima?id=1', '/editar/Nissan Altima?id=1', 'adicionar carro'];
  
  return(
    <div className='AutoCar'>
          <h3>AutoCar</h3>
          <Swiper
            navigation={true}
            modules={[Navigation]}
            className='mySwiper'
          >
            {pages.map((page, idx) => (
              <SwiperSlide key={idx}>
                <AutoCarPages page={page} lang={lang} />
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
  )
}
function AutoCarPages({page, lang}){
  const src = `https://autocar-zojn.onrender.com/${page}`
    const pageMap = {
      '/': 'home',
      '/carros/Nissan%20Altima?id=1': 'detalhes carro exemplo',
      '/editar/Nissan Altima?id=1': 'editar carro exemplo',
    };
  const sic = pageMap[page] || page.replace("/^\\//", '');
  
  const labels = {
    pt: { descTittle: 'Descrição:', skillsTittle: 'Habilidades demonstradas:', stacktechTittle:'Tecnologias utilizadas:' },
    en: { descTittle: 'Description:', skillsTittle: 'Skills demonstrated:', stacktechTittle:'Technologies used:' },
  };
  const { descTittle, skillsTittle, stacktechTittle } = labels[lang] || labels.pt
   

  return(
        <div className='sliderViewer'>

          <div className='container-iframe'>
            <IframeLoader
              src={src}
              title={`AutoCar-${sic}`}
              className="contentFrame"
              sandbox="allow-scripts allow-same-origin allow-forms"
              style={{height:"100%"}}
            />
          </div>

          <div className='container-project-ego'>
              <div>
                <h2>{sic}</h2>
            <div>
              <p>{textos_projetos["autocar"][lang][sic].i}</p>
            </div>
              </div>
            <div>
              <h2 style={{textAlign:'left'}}>{descTittle}</h2>
              <h3>{textos_projetos['autocar'][lang][sic].i2}</h3>
            </div>
            <div>
              <p>{textos_projetos['autocar'][lang][sic].i3}</p>
              <br/>
              <p>
                {lang === 'pt'
                  ? <>para melhor visualização do projeto completo clique <a href='https://autocar-zojn.onrender.com/login recrutador' target='_blank'>aqui</a></>
                  : <>for a better view of the full project, click <a href='https://autocar-zojn.onrender.com/login recrutador' target='_blank'>here</a></>}
              </p>

            </div>
          </div>

        </div>
  )
}


function AutoCarCard({lang, onClick}){
  const labels = {
  pt: { descTittle: 'Descrição:', skillsTittle: 'Habilidades demonstradas:', stacktechTittle:'Tecnologias utilizadas:' },
  en: { descTittle: 'Description:', skillsTittle: 'Skills demonstrated:', stacktechTittle:'Technologies used:' },
};
  const { descTittle, skillsTittle, stacktechTittle } = labels[lang] || labels.pt
   
  
  return(
    <div className='CardProject' onClick={onClick}>
            <Image alt='autoCar logo e imagem' src={"/autoCar.png"} width={250} height={125}/>
            <div className="textoCardProject">
              <h3>{descTittle}</h3>
              <p>{textos_projetos.autocar[lang].cardprojeto.desc}</p>
    
              <h3>{skillsTittle}</h3>
              <ul>
                {textos_projetos.autocar[lang].cardprojeto.skills.map((skill, i) => (
                  <li key={i}>{skill}</li>
                ))}
              </ul>
                
    
              <h3>{stacktechTittle}</h3>
                <ul>
                  {textos_projetos.autocar[lang].cardprojeto.stacktech.map((tech, i) => (
                    <li key={i}>{tech}</li>
                  ))}
                </ul>
            </div>
      </div>
  )
}