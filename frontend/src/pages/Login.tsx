import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Login() {
    const { login } = useAuth();
    const navigate = useNavigate();
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [remember, setRemember] = useState(false);
    const [errors, setErrors] = useState<Record<string, string[]>>({});
    const [isSubmitting, setIsSubmitting] = useState(false);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsSubmitting(true);
        setErrors({});

        try {
            const user = await login({ email, password, remember, setErrors });
            if (user?.is_admin) {
                navigate('/admin');
            } else {
                navigate('/dashboard');
            }
        } catch {
            setIsSubmitting(false);
        }
    };

    return (
        <div className="min-h-screen bg-base-200 flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
            <div className="max-w-md w-full space-y-8 bg-base-100 p-10 rounded-3xl shadow-xl shadow-primary/20 border border-base-300">
                <div>
                    <h2 className="text-center text-3xl font-extrabold text-base-content tracking-tight">
                        Se connecter
                    </h2>
                    <p className="mt-2 text-center text-sm text-base-content/70">
                        Accédez à votre espace DigiFix
                    </p>
                </div>
                <form className="mt-8 space-y-6" onSubmit={handleSubmit}>
                    <div className="space-y-4">
                        <div className="form-control">
                            <label className="label">
                                <span className="label-text">Adresse Email</span>
                            </label>
                            <input
                                type="email"
                                required
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                className={`input input-bordered w-full ${errors.email ? 'input-error' : ''}`}
                                placeholder="vous@exemple.com"
                            />
                            {errors.email && <span className="text-error text-xs mt-1">{errors.email[0]}</span>}
                        </div>
                        <div className="form-control">
                            <label className="label">
                                <span className="label-text">Mot de passe</span>
                            </label>
                            <input
                                type="password"
                                required
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                className={`input input-bordered w-full ${errors.password ? 'input-error' : ''}`}
                                placeholder="••••••••"
                            />
                            {errors.password && <span className="text-error text-xs mt-1">{errors.password[0]}</span>}
                        </div>
                    </div>

                    <div className="flex items-center justify-between">
                        <div className="flex items-center">
                            <input 
                                id="remember-me" 
                                name="remember-me" 
                                type="checkbox" 
                                checked={remember}
                                onChange={(e) => setRemember(e.target.checked)}
                                className="checkbox checkbox-primary checkbox-sm" 
                            />
                            <label htmlFor="remember-me" className="ml-2 block text-sm text-base-content/70 cursor-pointer">
                                Se souvenir de moi
                            </label>
                        </div>

                        <div className="text-sm">
                            <Link to="/forgot-password" className="font-medium text-primary hover:text-primary-focus transition-colors">
                                Mot de passe oublié ?
                            </Link>
                        </div>
                    </div>

                    <div>
                        <button
                            type="submit"
                            disabled={isSubmitting}
                            className="btn btn-primary w-full text-white shadow-lg shadow-primary/30"
                        >
                            {isSubmitting ? <span className="loading loading-spinner"></span> : 'Connexion'}
                        </button>
                    </div>

                    <p className="text-center text-sm text-base-content/70">
                        Pas encore de compte ?{' '}
                        <Link to="/register" className="font-medium text-primary hover:text-primary-focus transition-colors">
                            S'inscrire gratuitement
                        </Link>
                    </p>
                </form>
            </div>
        </div>
    );
}
