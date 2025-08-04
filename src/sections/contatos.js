import Image from 'next/image'
import { useRef, useState } from 'react'
import '../styles/contatos.css'



import { BostaoEnviarParecidoComoWpp } from '@/components/botoes'




export default function Contatos({lang}){
    const ref = useRef()
    const [mensagens, setMensagens] = useState([])


    function handClick(){
        const texto = ref.current?.value.trim();
        if (texto) {
            setMensagens((prev) => [...prev, texto]);
            ref.current.value = "";
    }
    }


    return(
        <div>
        <h2>Fale comigo</h2>
        <div className="celular">
        <Image alt='celular' src="/mockupp.png" height={600} width={300}  priority={true}/>
        <form>
            <div className='chat'>
                    <div className='menssages'>
                        {mensagens.map((msg, index) => (
                        <div className='balao' key={index}>{msg}</div>
                        ))}
                    </div>
                <div style={{display: "flex"}}>
                    <textarea type="text" placeholder={"Digite sua mensagem aqui"} className="msg" ref={ref}/>
                    <BostaoEnviarParecidoComoWpp onClick={handClick}/>
                </div>
            </div>
        </form>
        </div>
        </div>
    )
}