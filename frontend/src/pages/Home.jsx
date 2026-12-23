import React from 'react';
import { Link } from 'react-router-dom';
const Home= ()=>{
    return (
        <div>
            <div className= ' bg-cover bg-center bg-[url(../assests/home.png)] h-screen pt-8  flex justify-between flex-col w-full bg-red-400'>
                {/* <img src='https://imgs.search.brave.com/gC7NJDpCT-HhYlfPpYCP_WogxX-vNF8956XfWbkn14Q/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly93d3cu/cG5nYWxsLmNvbS93/cC1jb250ZW50L3Vw/bG9hZHMvNC9VYmVy/LVBORy1DbGlwYXJ0/LXRodW1iLndlYnA'/> */}
                <img className='w-16 ml-8' src='https://imgs.search.brave.com/1Ah0D2RCdFvROeXTp-gjbZTsImXgiel-2W8aThfDLAk/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9mcmVl/bG9nb3BuZy5jb20v/aW1hZ2VzL2FsbF9p/bWcvMTY1OTc2MTIw/N3ViZXItYXBwLWxv/Z28tcG5nLnBuZw'/>
                <div className='bg-white py-4 px-4 pb-7 '>
                    <h2 className='text-3xl font-bold '>Get started with uber</h2>
                    <Link to="/login" className='flex items-center justify-center w-full  bg-black text-white py-3 rounded mt-4'>continue</Link>
                    
                </div>
            </div>
        </div>
    )
}
export default Home //what is error ?why ?
//tell me all error in this code and how to fix it
// There are a few issues in the provided code that need to be addressed:1. **Incorrect use of `<link>` tag**: The `<link>` tag is used for linking external resources like stylesheets, not for creating buttons or clickable elements. You should use a `<button>` or an `<a>` tag instead.