import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { loginDetails } from '../utils/auth'; 

const Login = () => {
    const [uid, setUid] = useState('');
    const [password, setPassword] = useState('');
    const [role, setRole] = useState('Student');
    const [error, setError] = useState('');
    const navigate = useNavigate();

    const handleLogin = (e) => {
        e.preventDefault();
        const success = loginDetails(uid, password);

        if (success) {
       
            navigate('/student');
        } else {
            setError('Invalid Credentials! Try 654321 / 12345');
        }
    };

    return (
        <div className="flex items-center justify-center h-screen bg-black text-white p-4">
            <div className="w-full max-w-md bg-[#0a0a0a] border border-zinc-800 rounded-2xl p-8 shadow-2xl">
                <h1 className="text-3xl font-semibold text-center mb-1">Welcome Back</h1>
                <p className="text-gray-400 text-center text-sm mb-6">Sign in to your account</p>

                {error && <p className="text-red-500 text-xs text-center mb-4">{error}</p>}

                <form onSubmit={handleLogin} className="space-y-6">
                    <div>
                        <label className="block text-sm font-medium mb-3">Role</label>
                        <div className="flex gap-2">
                            {['Student', 'Mentor', 'Admin'].map((r) => (
                                <button
                                    key={r}
                                    type="button"
                                    onClick={() => setRole(r)}
                                    className={`px-4 py-1.5 rounded-md border text-sm transition-all ${
                                        role === r ? 'bg-white text-black border-white' : 'bg-transparent text-gray-400 border-zinc-700'
                                    }`}
                                >
                                    {r}
                                </button>
                            ))}
                        </div>
                    </div>

                    <div>
                        <label className="block text-sm font-medium mb-2">University UID</label>
                        <input 
                            type="text" 
                            value={uid}
                            onChange={(e) => setUid(e.target.value)}
                            className="w-full bg-black border border-zinc-800 rounded-lg p-3 text-sm focus:outline-none focus:border-white"
                            required
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium mb-2">Password</label>
                        <input 
                            type="password" 
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            className="w-full bg-black border border-zinc-800 rounded-lg p-3 text-sm focus:outline-none focus:border-white"
                            required
                        />
                    </div>

                    <button type="submit" className="w-full bg-white text-black font-semibold py-3 rounded-lg hover:bg-gray-200 transition-colors mt-4">
                        Sign in
                    </button>
                </form>
            </div>
        </div>
    );
};

export default Login;