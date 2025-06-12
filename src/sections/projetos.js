"use client";

import React, { useState } from "react";

import textos from '../texts/textos.json'

import '../styles/projetos.css'




export default function Projetos({ lang, children }) {

  return (
    <>
      <h2>{textos[lang].nav[2]}</h2>
      <section className='projetos'>
        <div className='CardProjectContainer'>
          {children}
        </div>
      </section>
    </>
  );
}









