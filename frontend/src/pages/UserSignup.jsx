import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import {userDataContext} from '../context/UserContext';

const UserSignup = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [firstname, setFirstname] = useState('');
    const [lastname, setLastname] = useState('');
    const [userdata, setUserdata] = useState({});

    const navigate = useNavigate();
    const {user,setUser}=React.useContext(userDataContext);

    const submitHandler = async(e) => {
        e.preventDefault();
        const newUser={
            email: email,
            password: password,
            fullname: {
                firstname: firstname,
                lastname: lastname
            }
        };
        // const newUser = userdata;
        const response=await axios.post(`${import.meta.env.VITE_BASE_URL}/users/register`,newUser);
        if(response.status===201){
            const data=response.data;
            setUser(data.user);
            localStorage.setItem('token',data.token);
            navigate('/home');
        }
        setEmail('');
        setPassword('');
        setFirstname('');
        setLastname('');
    }

    return (
        <main className='flex min-h-screen  items-center justify-center bg-zinc-100 px-4 py-8 text-zinc-950 sm:px-8'>
            <div className='w-full max-w-lg rounded-3xl bg-white px-6 py-8 shadow-lg ring-1 ring-black/5 sm:p-10'>
                <div className='mb-7 flex justify-center'>
                    <img
                        className='h-auto w-24 sm:w-28'
                        src='https://upload.wikimedia.org/wikipedia/commons/5/58/Uber_logo_2018.svg'
                        alt='Uber'
                    />
                </div>
                <form onSubmit={submitHandler} className='space-y-5'>
                    <h1 className='text-center text-2xl font-bold tracking-tight sm:text-3xl'>Create your account</h1>
                    <div>
                        <h2 className='mb-2 text-base font-semibold'>What is your name?</h2>
                        <div className='grid gap-4 sm:grid-cols-2'>
                            <input className='w-full rounded-xl border border-zinc-300 bg-zinc-50 px-4 py-3 text-base placeholder:text-zinc-500 focus:border-blue-600 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-100' required type='text' placeholder='First name' value={firstname} onChange={(e) => setFirstname(e.target.value)} />
                            <input className='w-full rounded-xl border border-zinc-300 bg-zinc-50 px-4 py-3 text-base placeholder:text-zinc-500 focus:border-blue-600 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-100' required type='text' placeholder='Last name' value={lastname} onChange={(e) => setLastname(e.target.value)} />
                        </div>
                    </div>
                    <div>
                        <label className='mb-2 block text-base font-semibold' htmlFor='signup-email'>What's your email?</label>
                        <input id='signup-email' className='w-full rounded-xl border border-zinc-300 bg-zinc-50 px-4 py-3 text-base placeholder:text-zinc-500 focus:border-blue-600 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-100' required type='email' placeholder='you@example.com' value={email} onChange={(e) => setEmail(e.target.value)} />
                    </div>
                    <div>
                        <label className='mb-2 block text-base font-semibold' htmlFor='signup-password'>Create a password</label>
                        <input id='signup-password' className='w-full rounded-xl border border-zinc-300 bg-zinc-50 px-4 py-3 text-base placeholder:text-zinc-500 focus:border-blue-600 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-100' required type='password' placeholder='Create a password' value={password} onChange={(e) => setPassword(e.target.value)} />
                    </div>
                    <button className='w-full rounded-xl bg-blue-600 px-4 py-3.5 text-base font-semibold text-white transition-colors hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-600 focus:ring-offset-2' type='submit'>
                        Register
                    </button>
                </form>
                <p className='mt-6 text-center text-sm text-zinc-600'>
                    Already have an account?{' '}
                    <Link className='font-semibold text-blue-700 underline-offset-4 hover:underline' to='/login'>Log in</Link>
                </p>
                <p className='mt-8 text-center text-xs leading-relaxed text-zinc-500'>
                    By proceeding, you consent to receive calls and messages, including automated calls and messages, from Uber and its affiliate partners at the number provided.
                </p>
            </div>
        </main>
    )
}
export default UserSignup;
