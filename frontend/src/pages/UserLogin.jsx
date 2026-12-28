import React,{useState} from 'react';
import { Link } from 'react-router-dom';
import {userDataContext} from '../context/UserContext';
import { useNavigate } from 'react-router-dom';
import {useContext} from 'react';
import axios from 'axios';


const UserLogin = () => {
    const [email,setEmail]=useState('');
    const [password,setPassword]=useState('');
    const [Userdata,setUserdata]=useState({});

 const {user,setUser}=React.useContext(userDataContext);
 const navigate=useNavigate();





    const submitHandler=async(e)=>{
        e.preventDefault();
        // console.log(email,password);
        const userData={
            email:email,
            password:password
        };
        const response=await axios.post(`${import.meta.env.VITE_BASE_URL}/users/login`,userData);
       if (response.status === 200) {
    const data = response.data.data;

    setUser(data.user);
    localStorage.setItem('token', data.token);
    navigate('/home');
}
        setEmail('');
        setPassword('');
    }

    return (
        <div className='flex min-h-screen  flex-col items-center justify-center gap-5 bg-zinc-50 px-4 py-8 sm:px-8'>
            <div className='w-full max-w-sm text-center'>
                    <img className="mx-auto mb-6 h-auto w-24 sm:w-28" src="https://upload.wikimedia.org/wikipedia/commons/5/58/Uber_logo_2018.svg" alt="Uber" />
                <h1 className='text-2xl sm:text-3xl font-bold tracking-tight mb-6'>Welcome to the App</h1>
                <form onSubmit={(e)=>submitHandler(e)} className='w-full rounded-2xl bg-white p-5 sm:p-8 shadow-md text-left'>
                    <h2 className='text-base font-semibold mb-2'>what's your email?</h2>
                    <input
                        value={email} onChange={(e)=>setEmail(e.target.value)}
                        className='bg-zinc-100 rounded-lg px-4 py-3 border border-zinc-200 w-full text-base focus:outline-none focus:ring-2 focus:ring-blue-600'
                        required type='email' placeholder='email@example.com' />
                    <h3 className='text-base font-semibold mt-5 mb-2'>enter password</h3>
                    <input
                        value={password} onChange={(e)=>setPassword(e.target.value)}
                        className='bg-zinc-100 rounded-lg px-4 py-3 border border-zinc-200 w-full text-base focus:outline-none focus:ring-2 focus:ring-blue-600'
                        required type='password' placeholder='password' />
                    <button className='mt-6 w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-4 rounded-lg transition-colors'
                        type='submit'>Login</button>
                </form>
                <Link className='inline-block mt-5 text-blue-700 font-medium hover:underline' to="/signup">create new account</Link>
            </div>
            <div className='w-full max-w-sm'>
                <Link to='/captainlogin' className='block text-center rounded-lg bg-orange-500 hover:bg-orange-510 text-white font-semibold py-3 transition-colors'>sign in as captain</Link>
            </div>
        </div>
    )
}
export default UserLogin;
