import textos_projetos from '../../texts/textos_projetos.json'
import { useMemo } from 'react';
import Image from 'next/image';
const labels = {
  pt: { descTittle: 'Descrição:', skillsTittle: 'Habilidades demonstradas:', stacktechTittle:'Tecnologias utilizadas:' },
  en: { descTittle: 'Description:', skillsTittle: 'Skills demonstrated:', stacktechTittle:'Technologies used:' },
};


export function AutoCarView({page, lang}){
  const src = `https://autocar-zojn.onrender.com/${page}`
  let sic
  if(page == '/'){
    sic = 'home'
  }
  else if(page == '/carros/Nissan%20Altima?id=1'){
    sic = 'detalhes carro exemplo'
  }
  else if(page == '/editar/Nissan Altima?id=1'){
    sic = 'editar carro exemplo'
  }
  else{
    sic = page
  }
  return(
        <div className='sliderViewer'>

          <div className='container-iframe'>
            <iframe id='contentFrame' src={src}/>
          </div>

          <div className='container-project-ego'>
              <div>
                <h2>{sic}</h2>
            <div>
              <p>{textos_projetos['autocar'][lang][sic].i}</p>
            </div>
              </div>
            <div>
              <h2 style={{textAlign:'left'}}>Descrição:</h2>
              <h3>{textos_projetos['autocar'][lang][sic].i2}</h3>
            </div>
            <div>
              <p>{textos_projetos['autocar'][lang][sic].i3}</p>
              <br/>
              <p>para melhor visualização do projeto completo clique <a href='https://autocar-zojn.onrender.com/login recrutador' target='_blank'>aqui</a></p>
            </div>
          </div>

        </div>
  )
}
export function AutoCarCard({lang, onClick, style}){
  const { descTittle, skillsTittle, stacktechTittle } = labels[lang] || labels.en
   
  const card = useMemo(
    () => textos_projetos.autocar[lang].cardprojeto,
    [lang]
  );

  return(
    <div onClick={onClick} className='CardProject' style={style}>
            <Image alt='autoCar logo e imagem' src={"/autoCar.png"} width={250} height={125}/>
            <div className="textoCardProject">
              <h3>{descTittle}</h3>
              <p>{card.desc}</p>
    
              <h3>{skillsTittle}</h3>
              <ul>
                {card.skills.map((skill, i) => (
                  <li key={i}>{skill}</li>
                ))
                }
              </ul>
                
    
              <h3>{stacktechTittle}</h3>
                <ul>
                  {card.stacktech.map((tech, i) => (
                    <li key={i}>{tech}</li>
                  ))}
                </ul>
            </div>
          </div>
  )
}