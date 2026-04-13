<!DOCTYPE html>
<html>
<body style="font-family: sans-serif; line-height: 1.6; color: #334155;">
    <div style="max-width: 600px; margin: 0 auto; border: 1px solid #e2e8f0; border-radius: 16px; overflow: hidden;">
        <div style="background: #4f46e5; padding: 30px; text-align: center; color: white;">
            <h2 style="margin: 0; text-transform: uppercase; letter-spacing: 1px;">Requête Reçue</h2>
        </div>
        <div style="padding: 30px;">
            <p>Bonjour {{ $ticket->user->name }},</p>
            <p>Nous avons bien reçu votre demande concernant le projet : <strong>{{ $ticket->title }}</strong>.</p>
            <p>Nos experts analysent actuellement les détails techniques pour vous répondre dans les plus brefs délais.</p>
            
            <div style="background: #f8fafc; padding: 20px; border-radius: 12px; margin: 20px 0;">
                <p style="margin: 0;"><strong>Récapitulatif :</strong></p>
                <ul style="margin: 10px 0 0 0; padding-left: 20px;">
                    <li>ID Projet: #{{ $ticket->id }}</li>
                    <li>Priorité: {{ strtoupper($ticket->priority) }}</li>
                    <li>Date: {{ $ticket->created_at->format('d/m/Y H:i') }}</li>
                </ul>
            </div>

            <p>Vous recevrez une notification dès qu'un audit aura été effectué ou qu'une proposition sera disponible.</p>
            
            <p style="text-align: center; margin-top: 30px;">
                <a href="{{ config('app.url') }}/dashboard" style="background: #4f46e5; color: white; padding: 14px 28px; text-decoration: none; border-radius: 8px; font-weight: bold; font-size: 14px;">Suivre mon projet</a>
            </p>
        </div>
        <div style="background: #f1f5f9; padding: 20px; text-align: center; font-size: 11px; color: #64748b;">
            <p>DigiFix - Votre infrastructure, notre expertise.</p>
        </div>
    </div>
</body>
</html>
