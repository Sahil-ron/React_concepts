import { createContext } from "react";
import main from "../config/synapsea";

export const Context = createContext();

const ContextProvider=(props)=>{

    const onSent=async (prompt)=>{
        await main(prompt)
    }

    onSent("What is react js")




    const contextValue={

    }
    return (
        <ContextProvider value={contextValue}>
            {props.children}
        </ContextProvider>
    )
}

export default ContextProvider;