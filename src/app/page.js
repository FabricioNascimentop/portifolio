"use client"
import { useState } from "react";

import { BostaoIdioma } from "@/components/botoes";

import Inicio from "@/sections/inicio";
import Sobre from "@/sections/sobre";
import Projetos from "@/sections/projetos";
import Contatos from "@/sections/contatos";


import AutoCar  from "@/components/projetosFolder/autocar";
import SiteLogin from "@/components/projetosFolder/sitelogin"

  export default function App(){
  const [lang,setLang] = useState('pt')
  return(
    <>
    <BostaoIdioma onToggle={setLang} initialState={lang}/>

    <Inicio lang={lang}/>
    
    {/* página Sobre que contem pc, explicado em detalhes ao clicar */}
    <Sobre lang={lang}/>

    <Projetos lang={lang}>
      <AutoCar lang={lang}/>
      <SiteLogin lang={lang}/>
    </Projetos>

    

    <Contatos lang={lang}/>

    <div style={{height: '200px'}}></div>
    </>
  )
}
