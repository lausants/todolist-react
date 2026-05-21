import { useState } from "react"

export function useAuth (){
    //Inicia já lendo o usuário salvo no navegador
    // persiste mesmo após F5
    const [usuario, setUsuario] = useState(() =>{
        try{
            return JSON.parse(localStorage.getItem("usuario"));
        }catch{
            return null;
        }
    });

    function login(data){
        //Salva o token e os dados do usuário no localStorage
        localStorage.setItem("token", data.token);
        localStorage.setItem("usuario", JSON.stringify(data.usuario));
        setUsuario(data.usuario);
    }

    function logout(data){
        //Salva o token e os dados do usuário no localStorage
        localStorage.removeItem("token");
        localStorage.removeItem("usuario");
        setUsuario(null);
    }
        
    return  { usuario, login, logout }
}
