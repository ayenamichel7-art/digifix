import { Component } from 'react';
import type { ErrorInfo, ReactNode } from 'react';

interface Props {
    children: ReactNode;
}

interface State {
    hasError: boolean;
}

export class ErrorBoundary extends Component<Props, State> {
    public state: State = {
        hasError: false
    };

    public static getDerivedStateFromError(_: Error): State {
        return { hasError: true };
    }

    public componentDidCatch(error: Error, errorInfo: ErrorInfo) {
        console.error('Erreur applicative globale interceptée :', error, errorInfo);
    }

    public render() {
        if (this.state.hasError) {
            return (
                <div className="min-h-screen bg-base-200 flex flex-col justify-center items-center px-4">
                    <div className="bg-base-100 p-8 rounded-3xl shadow-xl max-w-md w-full border border-error/20 flex flex-col items-center">
                        <div className="w-16 h-16 bg-error/10 text-error rounded-full flex items-center justify-center mb-6">
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                            </svg>
                        </div>
                        <h1 className="text-2xl font-bold text-base-content text-center">Oops, une erreur est survenue !</h1>
                        <p className="mt-4 text-base-content/70 text-center text-sm">
                            L'application a rencontré un problème inattendu lors de l'affichage. Pas de panique, vos données sont sûres.
                        </p>
                        <button 
                            className="btn btn-error text-white mt-8 w-full shadow-lg shadow-error/30"
                            onClick={() => window.location.href = '/'}
                        >
                            Recharger l'application
                        </button>
                    </div>
                </div>
            );
        }

        return this.props.children;
    }
}
