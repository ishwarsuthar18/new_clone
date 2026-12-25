import React from 'react';
import { Link } from 'react-router-dom';
import uberLogo from '../assets/image.png';

const Start = () => {
    return (
        <div>
            <div className="relative grid min-h-screen min-h-dvh w-full place-items-center px-4 bg-white bg-[url('/home.png')] bg-cover bg-center bg-no-repeat py-28 sm:py-36">
                <img src={uberLogo} alt="Uber" width="927" height="322"
                    className="mx-auto mb-7 h-auto w-24 sm:w-28" />
                <div className="w-full max-w-md rounded-3xl bg-white p-6 text-center shadow-xl sm:p-8">
                    <h2 className="text-2xl font-bold tracking-tight text-zinc-950 sm:text-3xl">Get started with Uber</h2>
                    <Link to="/login" className="mt-5 flex min-h-12 w-full items-center justify-center rounded-xl bg-black px-4 py-3 font-semibold text-white transition-colors hover:bg-zinc-800 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-black">
                        Continue
                    </Link>
                </div>
            </div>
        </div>
    )
}

export default Start;