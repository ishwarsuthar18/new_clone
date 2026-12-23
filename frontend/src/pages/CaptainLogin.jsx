import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import uberLogo from '../assets/image.png';

const CaptainLogin = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [Userdata, setUserdata] = useState({});
    const submitHandler = (e) => {
        e.preventDefault();
        setUserdata({ email, password });
        console.log(Userdata);
        setEmail('');
        setPassword('');
    };

    const field = 'mt-2 w-full rounded-xl border border-zinc-300 bg-zinc-50 px-4 py-3 text-base placeholder:text-zinc-500 focus:border-orange-600 focus:bg-white focus:outline-none focus:ring-2 focus:ring-orange-100';

    return (
        <div className="flex min-h-screen min-h-dvh flex-col items-center justify-center gap-5 bg-zinc-100 px-4 py-8 text-zinc-950">
            <div className="w-full max-w-md rounded-3xl bg-white px-6 py-8 text-center shadow-lg ring-1 ring-black/5 sm:p-10">
                <div className="mb-8 flex items-center justify-center gap-3">
                    <img className="h-auto w-24 sm:w-28" src={uberLogo} alt="Uber" />
                    <span className="rounded-lg bg-orange-100 px-3 py-1.5 text-sm font-bold tracking-wide text-orange-900">Captain</span>
                </div>
                <h1 className="mb-6 text-2xl font-bold tracking-tight sm:text-3xl">Welcome back, Captain</h1>
                <form onSubmit={submitHandler} className="text-left">
                    <label htmlFor="captain-email" className="block text-sm font-semibold">Email address</label>
                    <input id="captain-email" autoComplete="username" className={field}
                        value={email} onChange={(e) => setEmail(e.target.value)}
                        required type="email" placeholder="email@example.com" />
                    <label htmlFor="captain-password" className="mt-5 block text-sm font-semibold">Password</label>
                    <input id="captain-password" autoComplete="current-password" className={field}
                        value={password} onChange={(e) => setPassword(e.target.value)}
                        required type="password" placeholder="Enter your password" />
                    <button className="mt-6 w-full rounded-xl bg-black px-4 py-3.5 font-semibold text-white transition-colors hover:bg-zinc-800"
                        type="submit">Login</button>
                </form>
                <Link className="mt-6 inline-block text-sm font-semibold text-orange-800 underline-offset-4 hover:underline" to="/signup">Create a new account</Link>
            </div>
            <div className="w-full max-w-md">
                <Link to="/captainlogin" className="block rounded-xl border border-zinc-300  bg-white  hover:bg-blue-400 py-3 text-center font-semibold transition-colors hover:bg-zinc-50">Sign in as user</Link>
            </div>
        </div>
    );
};

export default CaptainLogin;
