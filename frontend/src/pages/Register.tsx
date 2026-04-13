import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Register() {
    const { register } = useAuth();
    const navigate = useNavigate();
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [password_confirmation, setPasswordConfirmation] = useState('');
    const [errors, setErrors] = useState<Record<string, string[]>>({});
    const [isSubmitting, setIsSubmitting] = useState(false);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsSubmitting(true);
        setErrors({});

        try {
            await register({ name, email, password, password_confirmation, setErrors });
            navigate('/dashboard');
        } catch {
            setIsSubmitting(false);
        }
    };

    return (
        <div className="min-h-screen bg-base-200 flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
            <div className="max-w-md w-full space-y-8 bg-base-100 p-10 rounded-3xl shadow-xl shadow-secondary/20 border border-base-300 relative overflow-hidden">
                <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-primary to-secondary"></div>
                <div>
                    <h2 className="text-center text-3xl font-extrabold text-base-content tracking-tight">
                        Créer un compte
                    </h2>
                    <p className="mt-2 text-center text-sm text-base-content/70">
                        Rejoignez DigiFix gratuitement
                    </p>
                </div>
                <form className="mt-8 space-y-6" onSubmit={handleSubmit}>
                    <div className="space-y-4">
                        <div className="form-control">
                            <label className="label">
                                <span className="label-text">Nom complet</span>
                            </label>
                            <input
                                type="text"
                                required
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                                className={`input input-bordered w-full ${errors.name ? 'input-error' : ''}`}
                                placeholder="Jean Dupont"
                            />
                            {errors.name && <span className="text-error text-xs mt-1">{errors.name[0]}</span>}
                        </div>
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
                        <div className="form-control">
                            <label className="label">
                                <span className="label-text">Confirmer le mot de passe</span>
                            </label>
                            <input
                                type="password"
                                required
                                value={password_confirmation}
                                onChange={(e) => setPasswordConfirmation(e.target.value)}
                                className="input input-bordered w-full"
                                placeholder="••••••••"
                            />
                        </div>
                    </div>

                    <div>
                        <button
                            type="submit"
                            disabled={isSubmitting}
                            className="btn btn-primary w-full text-white shadow-lg shadow-primary/30"
                        >
                            {isSubmitting ? <span className="loading loading-spinner"></span> : 'Compléter l\'inscription'}
                        </button>
                    </div>

                    <p className="text-center text-sm text-base-content/70">
                        Déjà un compte ?{' '}
                        <Link to="/login" className="font-medium text-primary hover:text-primary-focus transition-colors">
                            Se connecter
                        </Link>
                    </p>
                </form>
            </div>
        </div>
    );
}
