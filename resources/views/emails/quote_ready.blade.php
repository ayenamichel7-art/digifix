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
        .price-card { background: #eff6ff; padding: 30px; border-radius: 15px; border-left: 4px solid #3b82f6; margin: 30px 0; text-align: center; }
        .price { font-size: 36px; font-weight: 900; color: #1a1a1a; margin: 15px 0; }
        .btn { display: inline-block; padding: 16px 32px; background-color: #3b82f6; color: #ffffff !important; text-decoration: none; border-radius: 100px; font-weight: 800; text-transform: uppercase; font-size: 12px; letter-spacing: 1px; margin-top: 20px; }
        .footer { text-align: center; font-size: 10px; color: #a0aec0; margin-top: 40px; font-weight: 700; text-transform: uppercase; letter-spacing: 1px; }
    </style>
</head>
<body>
    <div class="container">
        <div class="logo">DIGI<span>FIX</span></div>
        <div class="content">
            <h1>📄 Votre Devis Proforma est prêt</h1>
            <p>Bonjour <strong>{{ $ticket->user->name }}</strong>,</p>
            <p>Suite à l'analyse de votre demande, notre équipe a préparé un devis proforma pour votre projet.</p>
            
            <div class="price-card">
                <div style="font-size: 12px; font-weight: 700; color: #64748b; text-transform: uppercase; letter-spacing: 2px;">
                    Projet #{{ $ticket->id }} — {{ $ticket->title }}
                </div>
                <div class="price">
                    {{ number_format($ticket->estimated_price, 0, ',', ' ') }} FCFA
                </div>
                @if($ticket->solution_details)
                <div style="font-size: 13px; color: #64748b; max-width: 400px; margin: 0 auto;">
                    {{ $ticket->solution_details }}
                </div>
                @endif
            </div>

            <p>Vous pouvez consulter et télécharger votre devis en vous connectant à votre espace client.</p>
            
            <a href="{{ config('app.url') }}/dashboard/tickets/{{ $ticket->id }}" class="btn">Consulter mon Devis</a>

            <p style="margin-top: 30px; font-size: 12px; color: #94a3b8;">
                Ce devis est valable 30 jours. Pour toute question, n'hésitez pas à nous contacter.
            </p>
        </div>
        <div class="footer">
            © {{ date('Y') }} DigiFix • Notification Automatique
        </div>
    </div>
</body>
</html>
