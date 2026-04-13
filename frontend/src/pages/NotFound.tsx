import { Link } from 'react-router-dom';

export default function NotFound() {
    return (
        <div className="min-h-screen bg-base-200 flex flex-col justify-center items-center px-4">
            <h1 className="text-9xl font-black text-primary tracking-tighter drop-shadow-xl">404</h1>
            <p className="text-2xl mt-4 font-semibold text-base-content">Page Introuvable</p>
            <p className="text-base-content/60 mt-2 text-center max-w-md">
                La page que vous recherchez n'existe pas ou a été déplacée.
            </p>
            <Link to="/" className="btn btn-primary mt-8 rounded-full px-8 shadow-lg shadow-primary/30">
                Retour à l'accueil
            </Link>
        </div>
    );
}
