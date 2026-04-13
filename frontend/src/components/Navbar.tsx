import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { 
  LayoutDashboard, 
  PlusCircle, 
  User as UserIcon, 
  Settings, 
  LogOut, 
  ChevronDown
} from 'lucide-react';

export default function Navbar() {
    const { user, logout } = useAuth();


    return (
        <header className="navbar glass sticky top-0 z-[100] px-4 lg:px-8 border-b border-white/5 transition-all duration-300">
            <div className="flex-1">
                <Link to="/" className="group flex items-center gap-2 hover:opacity-90 transition-all">
                    <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center shadow-lg shadow-primary/20 transition-transform">
                        <span className="text-white font-black text-xl leading-none">D</span>
                    </div>
                    <span className="text-2xl font-black tracking-tight hidden sm:inline-block">
                        <span className="text-primary uppercase">Digi</span>
                        <span className="text-base-content uppercase">Fix</span>
                    </span>
                </Link>
            </div>

            <div className="flex-none gap-3">


                {user ? (
                    <div className="dropdown dropdown-end">
                        <div tabIndex={0} role="button" className="btn btn-ghost gap-2 rounded-2xl h-auto py-1 shadow-sm border-base-300">
                            <div className="avatar placeholder">
                                <div className="bg-gradient-to-tr from-primary to-secondary text-white rounded-full w-8 h-8 shadow-sm overflow-hidden">
                                    {user.avatar_url ? (
                                        <img src={user.avatar_url} alt={user.name} className="w-full h-full object-cover" />
                                    ) : (
                                        <span className="text-sm font-bold">{user.name?.charAt(0).toUpperCase() || '?'}</span>
                                    )}
                                </div>
                            </div>
                            <div className="hidden md:flex flex-col items-start leading-tight">
                                <span className="text-xs font-bold uppercase tracking-wider opacity-50">
                                    {(user.is_admin as any) === true || (user.is_admin as any) === 1 ? 'Admin' : 'Client'}
                                </span>
                                <span className="text-sm font-bold">{user.name || 'Utilisateur'}</span>
                            </div>
                            <ChevronDown className="w-4 h-4 opacity-50" />
                        </div>
                        <ul tabIndex={0} className="menu menu-sm dropdown-content mt-3 z-[1] p-2 shadow-2xl bg-base-100/90 backdrop-blur-xl rounded-2xl w-60 border border-white/10">
                            <div className="px-4 py-3 border-b border-base-300/30 mb-2">
                                <p className="text-xs font-bold uppercase tracking-widest text-primary">Compte</p>
                                <p className="text-sm font-bold truncate">{user.email || 'N/A'}</p>
                            </div>
                            <li>
                                <Link to="/dashboard" className="py-3 rounded-xl hover:bg-primary/10 transition-colors">
                                    <LayoutDashboard className="w-4 h-4" />
                                    Dashboard
                                </Link>
                            </li>
                            <li>
                                <Link to="/dashboard/tickets/new" className="py-3 rounded-xl hover:bg-primary/10 transition-colors">
                                    <PlusCircle className="w-4 h-4" />
                                    Nouveau ticket
                                </Link>
                            </li>
                            <li>
                                <Link to="/profile" className="py-3 rounded-xl hover:bg-primary/10 transition-colors">
                                    <UserIcon className="w-4 h-4" />
                                    Mon profil
                                </Link>
                            </li>
                            {((user.is_admin as any) === true || (user.is_admin as any) === 1) && (
                                <>
                                    <div className="divider my-0 opacity-20"></div>
                                    <li>
                                        <Link to="/admin" className="py-3 rounded-xl text-primary font-bold hover:bg-primary/10">
                                            <Settings className="w-4 h-4" />
                                            Espace Gestion Admin
                                        </Link>
                                    </li>
                                </>
                            )}
                            <div className="divider my-0 opacity-20"></div>
                            <li>
                                <button onClick={logout} className="py-3 rounded-xl text-error font-bold hover:bg-error/10">
                                    <LogOut className="w-4 h-4" />
                                    Déconnexion
                                </button>
                            </li>
                        </ul>
                    </div>
                ) : (
                    <div className="flex items-center gap-2">
                        <Link to="/login" className="btn btn-ghost btn-sm hidden md:flex rounded-full">Connexion</Link>
                        <Link to="/register" className="btn btn-primary btn-sm rounded-full shadow-lg shadow-primary/30 px-6 font-bold hover:scale-105 active:scale-95 transition-all">
                            Démarrer
                        </Link>
                    </div>
                )}
            </div>
        </header>
    );
}
