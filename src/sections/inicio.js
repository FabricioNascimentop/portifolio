import imagem from '../../public/fabricio.png'

import '../styles/inicio.css'

export default function Inicio({lang}){
    return(
        <>
        <div className="titulo">
            <div className="info">
            <h2>Bosco Fabrício Cabral Nascimento</h2>
            <p>fullstack developer</p>
            </div>
            <div className="image"><img src={imagem.src} alt="" /></div>
        </div>
        </>
    )
}