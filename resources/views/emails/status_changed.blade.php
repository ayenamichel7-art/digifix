<!DOCTYPE html>
<html>
<head>
    <meta charset="utf-8">
    <style>
        body { font-family: 'Helvetica Neue', Helvetica, Arial, sans-serif; background-color: #f4f7f9; margin: 0; padding: 0; }
        .container { max-width: 600px; margin: 0 auto; background: #ffffff; padding: 40px; border-radius: 20px; margin-top: 40px; box-shadow: 0 10px 30px rgba(0,0,0,0.05); }
        .logo { font-size: 24px; font-weight: 900; text-transform: uppercase; color: #1a1a1a; letter-spacing: -1px; margin-bottom: 30px; }
        .logo span { color: #3b82f6; }
        h1 { color: #1a1a1a; font-size: 20px; font-weight: 800; text-transform: uppercase; letter-spacing: 1px; margin-bottom: 20px; }
        .job-card { background: #f8fafc; padding: 30px; border-radius: 15px; border-left: 4px solid #10b981; margin: 30px 0; }
        .status-badge { display: inline-block; padding: 8px 16px; border-radius: 8px; font-size: 11px; font-weight: 800; text-transform: uppercase; letter-spacing: 1px; }
        .btn { display: inline-block; padding: 16px 32px; background-color: #3b82f6; color: #ffffff !important; text-decoration: none; border-radius: 100px; font-weight: 800; text-transform: uppercase; font-size: 12px; letter-spacing: 1px; margin-top: 20px; }
        .footer { text-align: center; font-size: 10px; color: #a0aec0; margin-top: 40px; font-weight: 700; text-transform: uppercase; letter-spacing: 1px; }
    </style>
</head>
<body>
    <div class="container">
        <div class="logo">DIGI<span>FIX</span></div>
        <div class="content">
            <h1>Mise à Jour de votre Projet</h1>
            <p>Bonjour <strong>{{ $ticket->user->name }}</strong>,</p>
            <p>Le statut de votre projet a été mis à jour par notre équipe d'experts.</p>
            
            <div class="job-card">
                <div style="font-size: 12px; font-weight: 700; color: #a0aec0; text-transform: uppercase; letter-spacing: 1px; margin-bottom: 10px;">
                    Projet #{{ $ticket->id }}
                </div>
                <div style="font-weight: 800; font-size: 18px; color: #1a1a1a; margin-bottom: 15px;">
                    {{ $ticket->title }}
                </div>
                <div style="display: flex; align-items: center; gap: 10px;">
                    <span style="font-size: 11px; font-weight: 700; color: #a0aec0;">ANCIEN STATUT :</span>
                    <span class="status-badge" style="background: #fef3c7; color: #d97706;">{{ $oldStatus }}</span>
                </div>
                <div style="margin-top: 10px;">
                    <span style="font-size: 11px; font-weight: 700; color: #a0aec0;">NOUVEAU STATUT :</span>
                    <span class="status-badge" style="background: #d1fae5; color: #059669;">{{ $ticket->status }}</span>
                </div>
            </div>

            <p>Connectez-vous à votre espace client pour suivre l'évolution en temps réel.</p>
            
            <a href="{{ config('app.url') }}/dashboard/tickets/{{ $ticket->id }}" class="btn">Voir mon Projet</a>
        </div>
        <div class="footer">
            © {{ date('Y') }} DigiFix • Notification Automatique
        </div>
    </div>
</body>
</html>
