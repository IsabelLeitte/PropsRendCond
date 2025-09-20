import { useState } from "react";
function Condicional(){

    const [email, setEmail] = useState()
    const [userEmail, setUserEmail] = useState()

    function enviarEmail(e){
        e.preventDefault()
        setUserEmail(email)
        console.log("testando")
    }
    function limparEmail(){
        setUserEmail('')
    }
    return(
        <div>
            <h2>Cadastre seu login</h2>
            <form>
                <input 
                    type="email" 
                    placeholder="Digite seu e-mail" 
                    onChange={(e)=> setEmail(e.target.value)}
                />
                <input 
                    type="password" 
                    placeholder="Digite sua senha" 
                    onChange={(e)=> setEmail(e.target.value)}
                />
                <button type="submit" onClick={enviarEmail}>Enviar E-mail</button>
                {userEmail && (
                    <div>
                        <p>o E-mail do usuario é: {userEmail}</p>
                        <button onClick={limparEmail}>Limpar E-mail</button>
                    </div>
                )}
            </form>
        </div>
    )
}
export default Condicional