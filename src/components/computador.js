import { useState } from "react";
import Screen from "./screen";
import { BostaoLigar } from "./botoes";

{/* div computador, tem o botão ligar e quando se clica se liga, quando ligado mostra screen */}
export function Computador({lang}){
const [tela, setTela] = useState(false);
return (
    <div className="pc">
    <p>Frontend</p>

    {/* Monitor */}
    <div className={tela ? "telaOn" : "telaOff"}>
    {tela && <Screen state={setTela} lang={lang}/>} {/*div screen*/}
    </div>

    {/* Botão para o monitor */}
    <div className="cont-botao-monitor">
    <BostaoLigar item={tela} setItem={setTela} part="monitor" />
    </div>
</div>
)
}

