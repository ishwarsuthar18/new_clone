import React ,{createContext} from 'react';
import { useState } from 'react';
import { useContext } from 'react';
// import { createContext, useState } from 'react'; 
export const CaptainDataContext= createContext();


// export const useCaptain = () => {
//     const context = useContext(CaptainDataContext);
//     if (!context) {
//         throw new Error('useCaptain must be used within a CaptainContext');
//     }
//     return context;
// };
const CaptainContext=({children})=>{
    const [captain,setCaptain]=useState(null);
    const [isLoading,setIsLoading]=useState(false);
    const [error,setError]=useState(null);

    const updateCaptain=(captainData)=>{
        setCaptain(captainData);
    }
    const value={
        captain,
        setCaptain,
        isLoading,
        setIsLoading,
        error,
        setError,
        updateCaptain
    }
    return(
        <CaptainDataContext.Provider value={value}>
            {children}
        </CaptainDataContext.Provider>
    )

};
export default CaptainContext;
