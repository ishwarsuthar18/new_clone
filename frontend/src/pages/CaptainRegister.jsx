import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import uberLogo from '../assets/image.png';

const field = 'mt-2 w-full rounded-xl border border-zinc-300 bg-zinc-50 px-4 py-3 text-base font-normal placeholder:text-zinc-500 focus:border-orange-600 focus:bg-white focus:outline-none focus:ring-2 focus:ring-orange-100';

// Pass an async onRegister that handles success and throws on failure.
export default function CaptainRegister({ onRegister }) {
    const [pending, setPending] = useState(false);
    const [error, setError] = useState('');

    async function submitHandler(event) {
        event.preventDefault();
        if (pending) return;

        const form = event.currentTarget;
        const data = new FormData(form);
        const firstName = data.get('firstName').trim();
        const lastName = data.get('lastName').trim();

        if (!firstName || !lastName) {
            setError('Enter both your first and last name.');
            return;
        }
        if (!onRegister) {
            setError('Registration is not connected yet.');
            return;
        }

        setError('');
        setPending(true);
        try {
            await onRegister({
                firstName,
                lastName,
                email: data.get('email').trim(),
                password: data.get('password'),
            });
            form.reset();
        } catch {
            setError('Could not create your account. Please try again.');
        } finally {
            setPending(false);
        }
    }

    return (
        <main className="flex min-h-screen min-h-dvh items-center justify-center bg-zinc-100 px-4 py-8 text-zinc-950">
            <div className="w-full max-w-lg rounded-3xl bg-white px-6 py-8 shadow-lg ring-1 ring-black/5 sm:p-10">
                <div className="mb-7 flex items-center justify-center gap-3">
                    <img className="h-auto w-24 sm:w-28" src={uberLogo} alt="Uber" />
                    <span className="rounded-lg bg-orange-100 px-3 py-1.5 text-sm font-bold tracking-wide text-orange-900">Captain</span>
                </div>
                <h1 className="mb-7 text-center text-2xl font-bold tracking-tight sm:text-3xl">Create your account</h1>

                <form onSubmit={submitHandler}>
                    <fieldset disabled={pending} className="min-w-0 space-y-5 text-sm font-semibold">
                        <div className="grid gap-5 sm:grid-cols-2 sm:gap-4">
                            <label>First name
                                <input className={field} name="firstName" type="text"
                                    autoComplete="given-name" placeholder="First name" required />
                            </label>
                            <label>Last name
                                <input className={field} name="lastName" type="text"
                                    autoComplete="family-name" placeholder="Last name" required />
                            </label>
                        </div>
                        <label className="block">Email address
                            <input className={field} name="email" type="email"
                                autoComplete="email" placeholder="you@example.com" required />
                        </label>
                        <label className="block">Password
                            <input className={field} name="password" type="password"
                                autoComplete="new-password" placeholder="Create a password" required />
                        </label>
                        {error && <p role="alert" className="font-medium text-red-700">{error}</p>}
                        <button type="submit" className="w-full rounded-xl bg-black px-4 py-3.5 text-base text-white transition-colors hover:bg-zinc-800 disabled:cursor-wait disabled:opacity-60">
                            {pending ? 'Creating account…' : 'Register as captain'}
                        </button>
                    </fieldset>
                </form>

                <p className="mt-6 text-center text-sm text-zinc-600">
                    Already have an account?{' '}
                    <Link to="/captainlogin" className="font-semibold text-orange-800 underline-offset-4 hover:underline">Sign in</Link>
                </p>
            </div>
        </main>
    );
}
