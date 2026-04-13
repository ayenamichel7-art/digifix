import { useState, useRef, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useAuth } from '../context/AuthContext';
import Navbar from '../components/Navbar';
import axios from '../lib/axios';
import { 
    User as UserIcon, 
    Mail, 
    Lock, 
    Camera, 
    Shield, 
    ChevronRight,
    CheckCircle2,
    Calendar,
    Settings,
    LogOut,
    Zap
} from 'lucide-react';
import NProgress from 'nprogress';

export default function Profile() {
    const { user, refreshUser, logout } = useAuth();
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [passwordConfirmation, setPasswordConfirmation] = useState('');
    const [loading, setLoading] = useState(false);
    const [success, setSuccess] = useState<string | null>(null);
    const fileInputRef = useRef<HTMLInputElement>(null);

    // Sync state with user data once loaded
    useEffect(() => {
        if (user) {
            setName(user.name);
            setEmail(user.email);
        }
    }, [user]);

    const handleAvatarClick = () => {
        fileInputRef.current?.click();
    };

    const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (!file) return;

        const formData = new FormData();
        formData.append('avatar', file);

        try {
            NProgress.start();
            await axios.post('/api/profile/avatar', formData, {
                headers: { 'Content-Type': 'multipart/form-data' }
            });
            await refreshUser();
            setSuccess('Photo de profil mise à jour');
            setTimeout(() => setSuccess(null), 3000);
        } catch (error) {
            console.error(error);
        } finally {
            NProgress.done();
        }
    };

    const handleUpdateProfile = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        try {
            await axios.put('/api/profile', { name, email });
            await refreshUser();
            setSuccess('Profil mis à jour');
            setTimeout(() => setSuccess(null), 3000);
        } catch (error) {
            console.error(error);
        } finally {
            setLoading(false);
        }
    };

    if (!user) return (
        <div className="min-h-screen bg-slate-950 flex items-center justify-center">
             <span className="loading loading-spinner loading-lg text-primary"></span>
        </div>
    );

    return (
        <div className="min-h-screen bg-slate-950 text-slate-200 selection:bg-primary/20">
            <Navbar />

            <div className="max-w-6xl mx-auto px-6 py-16">
                {/* Breadcrumbs */}
                <div className="flex items-center gap-2 mb-12 text-[10px] font-black uppercase tracking-[0.3em] text-slate-600">
                    <Link to="/dashboard" className="hover:text-primary transition-colors">Digital Hub</Link>
                    <ChevronRight className="w-3 h-3" />
                    <span className="text-slate-400">Paramètres Profil</span>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
                    {/* Left Column: Profile Card */}
                    <div className="lg:col-span-4 space-y-8">
                        <div className="bg-slate-900 border border-slate-800 rounded-[3rem] p-10 relative overflow-hidden shadow-2xl">
                            <div className="absolute top-0 right-0 w-32 h-32 bg-primary/10 blur-[50px]"></div>
                            
                            <div className="relative flex flex-col items-center">
                                {/* Avatar Upload Section */}
                                <div className="relative group cursor-pointer mb-8" onClick={handleAvatarClick}>
                                    <div className="w-40 h-40 rounded-[2.5rem] bg-slate-800 flex items-center justify-center overflow-hidden border-4 border-slate-900 shadow-2xl group-hover:border-primary/50 transition-all duration-500">
                                        {user.avatar_url ? (
                                            <img src={user.avatar_url} alt={user.name} className="w-full h-full object-cover" />
                                        ) : (
                                            <div className="text-5xl font-black text-slate-700">{user.name.charAt(0).toUpperCase()}</div>
                                        )}
                                        <div className="absolute inset-0 bg-slate-950/60 opacity-0 group-hover:opacity-100 flex flex-col items-center justify-center transition-all duration-300">
                                            <Camera className="w-8 h-8 text-white mb-2" />
                                            <span className="text-[10px] font-black uppercase tracking-widest text-white">Changer</span>
                                        </div>
                                    </div>
                                    <div className="absolute -bottom-2 -right-2 w-12 h-12 bg-primary rounded-2xl flex items-center justify-center shadow-xl border-4 border-slate-900 text-white">
                                        <Camera className="w-5 h-5" />
                                    </div>
                                    <input 
                                        type="file" 
                                        ref={fileInputRef} 
                                        onChange={handleFileChange} 
                                        className="hidden" 
                                        accept="image/*"
                                    />
                                </div>

                                <div className="text-center">
                                    <h2 className="text-2xl font-black text-white tracking-tight leading-tight mb-2">{user.name}</h2>
                                    <p className="text-slate-500 font-bold uppercase tracking-widest text-[9px] mb-6">{user.email}</p>
                                    
                                    <div className={`inline-flex items-center gap-3 px-4 py-2 rounded-full border text-[9px] font-black uppercase tracking-widest ${
                                        user.is_admin 
                                            ? 'bg-rose-500/10 border-rose-500/20 text-rose-500' 
                                            : 'bg-emerald-500/10 border-emerald-500/20 text-emerald-500'
                                    }`}>
                                        <Shield className="w-3 h-3" />
                                        Compte {user.is_admin ? 'Administrateur' : 'Client DigiFix'}
                                    </div>
                                </div>
                            </div>

                            <div className="mt-12 pt-10 border-t border-slate-800 space-y-6">
                                <div className="flex items-center justify-between">
                                    <div className="flex items-center gap-4 text-slate-500">
                                        <Calendar className="w-4 h-4" />
                                        <span className="text-[9px] font-black uppercase tracking-widest">Inscrit le</span>
                                    </div>
                                    <span className="text-[10px] font-black text-white px-3 py-1 bg-slate-800 rounded-lg">
                                        {new Date(user.created_at).toLocaleDateString('fr-FR', { day: '2-digit', month: 'short', year: 'numeric' })}
                                    </span>
                                </div>
                                <button 
                                    onClick={() => logout()}
                                    className="w-full btn btn-ghost h-14 rounded-2xl border border-slate-800 text-rose-500 hover:bg-rose-500/10 hover:border-rose-500/30 transition-all font-black uppercase tracking-widest text-[10px]"
                                >
                                    <LogOut className="w-4 h-4 mr-2" /> Déconnexion de la Session
                                </button>
                            </div>
                        </div>
                    </div>

                    {/* Right Column: Settings Form */}
                    <div className="lg:col-span-8 space-y-12">
                        {/* Section Global Info */}
                        <form onSubmit={handleUpdateProfile} className="bg-slate-900 border border-slate-800 rounded-[3rem] p-12 space-y-10 shadow-xl">
                            <div className="flex items-center justify-between">
                                 <h3 className="text-[11px] font-black uppercase tracking-[0.4em] text-slate-500 flex items-center gap-3">
                                    <Settings className="w-4 h-4 text-primary" />
                                    Informations Personnelles
                                 </h3>
                                 <AnimatePresence>
                                    {success === 'Profil mis à jour' && (
                                        <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0 }} className="flex items-center gap-2 text-emerald-500 text-[10px] font-black uppercase tracking-widest">
                                            <CheckCircle2 className="w-4 h-4" /> Sauvegardé
                                        </motion.div>
                                    )}
                                 </AnimatePresence>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                <div className="space-y-4">
                                    <label className="text-[9px] font-black uppercase tracking-widest text-slate-600 pl-2 block">Identité Complète</label>
                                    <div className="relative flex items-center">
                                        <UserIcon className="absolute left-6 w-5 h-5 text-slate-600" />
                                        <input 
                                            type="text" 
                                            value={name}
                                            onChange={(e) => setName(e.target.value)}
                                            className="w-full bg-slate-950 border border-slate-800 pl-14 pr-6 py-5 rounded-2xl text-sm font-bold text-white focus:outline-none focus:border-primary transition-all"
                                            placeholder="Nom complet"
                                            required
                                        />
                                    </div>
                                </div>
                                <div className="space-y-4">
                                    <label className="text-[9px] font-black uppercase tracking-widest text-slate-600 pl-2 block">Adresse Email</label>
                                    <div className="relative flex items-center">
                                        <Mail className="absolute left-6 w-5 h-5 text-slate-600" />
                                        <input 
                                            type="email" 
                                            value={email}
                                            onChange={(e) => setEmail(e.target.value)}
                                            className="w-full bg-slate-950 border border-slate-800 pl-14 pr-6 py-5 rounded-2xl text-sm font-bold text-white focus:outline-none focus:border-primary transition-all opacity-60"
                                            placeholder="Email"
                                            disabled
                                        />
                                    </div>
                                </div>
                            </div>

                            <div className="flex justify-end pt-4">
                                <button type="submit" disabled={loading} className="btn btn-primary px-12 rounded-full font-black uppercase tracking-widest h-14 shadow-xl shadow-primary/20">
                                    {loading ? <span className="loading loading-spinner"></span> : 'Mettre à jour'}
                                </button>
                            </div>
                        </form>

                        {/* Section Security */}
                        <div className="bg-slate-900 border border-slate-800 rounded-[3rem] p-12 space-y-10 shadow-xl">
                            <h3 className="text-[11px] font-black uppercase tracking-[0.4em] text-slate-500 flex items-center gap-3">
                                <Lock className="w-4 h-4 text-primary" />
                                Sécurité du Compte
                            </h3>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                <div className="space-y-4">
                                    <label className="text-[9px] font-black uppercase tracking-widest text-slate-600 pl-2 block">Nouveau Mot de Passe</label>
                                    <div className="relative flex items-center">
                                        <Lock className="absolute left-6 w-5 h-5 text-slate-600" />
                                        <input 
                                            type="password" 
                                            value={password}
                                            onChange={(e) => setPassword(e.target.value)}
                                            className="w-full bg-slate-950 border border-slate-800 pl-14 pr-6 py-5 rounded-2xl text-sm font-bold text-white focus:outline-none focus:border-primary transition-all"
                                            placeholder="Sur-mesure"
                                        />
                                    </div>
                                </div>
                                <div className="space-y-4">
                                    <label className="text-[9px] font-black uppercase tracking-widest text-slate-600 pl-2 block">Confirmation</label>
                                    <div className="relative flex items-center">
                                        <Lock className="absolute left-6 w-5 h-5 text-slate-600" />
                                        <input 
                                            type="password" 
                                            value={passwordConfirmation}
                                            onChange={(e) => setPasswordConfirmation(e.target.value)}
                                            className="w-full bg-slate-950 border border-slate-800 pl-14 pr-6 py-5 rounded-2xl text-sm font-bold text-white focus:outline-none focus:border-primary transition-all"
                                            placeholder="Confirmation"
                                        />
                                    </div>
                                </div>
                            </div>
                            
                            <div className="bg-slate-950 p-8 rounded-3xl border border-slate-800/50 flex items-center gap-6">
                                <div className="w-12 h-12 bg-primary/10 rounded-2xl flex items-center justify-center text-primary group transition-all">
                                    <Zap className="w-6 h-6 animate-pulse" />
                                </div>
                                <div>
                                    <p className="text-[10px] font-black uppercase tracking-widest text-white mb-1">Authentification Renforcée</p>
                                    <p className="text-[9px] font-bold text-slate-600 uppercase tracking-widest leading-loose">Nous recommandons un mot de passe de +12 caractères avec symboles pour une sécurité maximale sur le Hub.</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
