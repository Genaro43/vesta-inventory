import { useState } from 'react';
import { supabase } from '../config/supabaseClient';
import { useNavigate, Link } from 'react-router-dom';
import { Lock, Mail, ArrowLeft } from 'lucide-react'; // Importamos ArrowLeft para el botón de regresar

export default function Login() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState(null);
    const [cargando, setCargando] = useState(false);
    const navigate = useNavigate();

    const handleLogin = async (e) => {
        e.preventDefault();
        setCargando(true);
        setError(null);

        const { data, error } = await supabase.auth.signInWithPassword({
            email,
            password,
        });

        if (error) {
            setError('Correo o contraseña incorrectos.');
            setCargando(false);
        } else {
            navigate('/admin');
        }
    };

    return (
        // Cambiamos el fondo general a bg-zinc-100 para mantener consistencia
        <div className="min-h-screen flex items-center justify-center bg-zinc-100 p-4 relative font-sans">

            {/* BOTÓN DE REGRESAR */}
            <Link
                to="/"
                className="absolute top-6 left-6 md:top-10 md:left-10 flex items-center text-zinc-500 hover:text-emerald-600 transition-colors font-medium"
            >
                <ArrowLeft className="w-5 h-5 mr-2" />
                Volver al catálogo
            </Link>

            {/* TARJETA DE LOGIN */}
            <div className="bg-white p-8 md:p-10 rounded-2xl shadow-xl w-full max-w-md border border-zinc-200">

                <div className="text-center mb-8">
                    <h2 className="text-3xl font-bold text-zinc-900 tracking-wide">
                        Vesta <span className="text-emerald-500">Admin</span>
                    </h2>
                    <p className="text-sm text-zinc-500 mt-2">
                        Ingresa tus credenciales para gestionar el inventario
                    </p>
                </div>

                {error && (
                    <div className="bg-red-50 text-red-600 p-3 rounded-lg mb-6 text-sm border border-red-100 text-center font-medium">
                        {error}
                    </div>
                )}

                <form onSubmit={handleLogin} className="space-y-5">
                    <div>
                        <label className="block text-zinc-700 text-sm font-semibold mb-2">
                            Correo Electrónico
                        </label>
                        <div className="relative">
                            <Mail className="absolute left-3 top-3.5 text-zinc-400" size={20} />
                            <input
                                type="email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                className="w-full pl-10 pr-3 py-3 border border-zinc-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition-all bg-zinc-50 text-zinc-800 placeholder-zinc-400"
                                placeholder="admin@ejemplo.com"
                                required
                            />
                        </div>
                    </div>

                    <div>
                        <label className="block text-zinc-700 text-sm font-semibold mb-2">
                            Contraseña
                        </label>
                        <div className="relative">
                            <Lock className="absolute left-3 top-3.5 text-zinc-400" size={20} />
                            <input
                                type="password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                className="w-full pl-10 pr-3 py-3 border border-zinc-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition-all bg-zinc-50 text-zinc-800 placeholder-zinc-400"
                                placeholder="••••••••"
                                required
                            />
                        </div>
                    </div>

                    <button
                        type="submit"
                        disabled={cargando}
                        className="w-full bg-emerald-600 text-white font-bold py-3 px-4 rounded-lg hover:bg-emerald-700 active:bg-emerald-800 transition-colors shadow-md disabled:opacity-50 disabled:cursor-not-allowed mt-2"
                    >
                        {cargando ? 'Verificando...' : 'Iniciar Sesión'}
                    </button>
                </form>
            </div>
        </div>
    );
}