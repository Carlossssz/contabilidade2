import React, { createContext, useContext, useState } from "react";
import { Conta } from "../types/types";

type ContaState = {
    contas: Conta[];
    setContas: React.Dispatch<React.SetStateAction<Conta[]>>
}

// valor padrão "fake" só pra inicializar o contexto
const ContaContext = createContext<ContaState>({
    contas: [],
    setContas: () => { },
})

export const ContaProvider = ({ children } : { children: React.ReactNode }) =>{
    const [contas, setContas] = useState<Conta[]>([]);

    return(
        <ContaContext.Provider value={{contas, setContas}}>
            {children}
        </ContaContext.Provider>
    )
}

//hook para simplificar uso
export const useContas = () => useContext(ContaContext);