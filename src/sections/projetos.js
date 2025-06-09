import textos from '../texts/textos.json'
import React, { act, useEffect, useRef, useState } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';

import '../styles/projetos.css'

import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/navigation';

import { Navigation } from 'swiper/modules';
import { AutoCarCard, AutoCarView } from '@/components/projetosViews/autocar';

import {CircleX} from 'lucide-react'


const pages = ['/', 'contatos', 'carros', '/carros/Nissan%20Altima?id=1', '/editar/Nissan Altima?id=1', 'adicionar carro'];

export default function Projetos({ lang, children }) {
  const [activeId, setActiveId] = useState(null);

  const childrenWithProps = React.Children.map(children, (child, index) => {
    if (!React.isValidElement(child)) return child;

    return React.cloneElement(child, {
      lang,
      id: index, // pode ser slug ou outro identificador único
      activeId,
      setActiveId,
    });
  });

  return (
    <>
      <h2>{textos[lang].nav[2]}</h2>
      <section className='projetos'>
        <div className='CardProjectContainer'>
          {childrenWithProps}
        </div>
      </section>
    </>
  );
}





export function AutoCar({ lang, id, activeId, setActiveId }) {
  if (activeId !== null && activeId !== id) return null;

  const pagination = {
    clickable: true,
    renderBullet: (index, className) =>
      `<span class="${className}">${index + 1}</span>`,
  };

  const handleClick = () => setActiveId(id);
  const handleClose = () => setActiveId(null); // opcional: botão de "voltar"

  return (
    <>
      {activeId === id ? (
        <div className='AutoCar'>
          <div onClick={handleClose} className='fechar'>
            <CircleX />
          </div>
          <h3>AutoCar</h3>
          <Swiper
            pagination={pagination}
            navigation={true}
            modules={[Navigation]}
            className='mySwiper'
          >
            {pages.map((page, idx) => (
              <SwiperSlide key={idx}>
                <AutoCarView page={page} lang={lang} />
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      ) : (
        <AutoCarCard
          onClick={handleClick}
          lang={lang}
        />
      )}
    </>
  );
}



