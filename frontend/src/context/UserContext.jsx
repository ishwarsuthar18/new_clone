import React ,{createContext} from 'react';
// import { createContext, useState } from 'react'; 
export const userDataContext= createContext();
const UserContext = ({children})=>{



    const user='ishwar';
 return(
    <div>
        <userDataContext.Provider value={{user}}>
            {children}
        </userDataContext.Provider>
    </div>
 )
}   

export default UserContext;
