<!DOCTYPE html>
<html>
<head>
    <style>
        .box { border: 1px solid #e2e8f0; padding: 20px; border-radius: 12px; background: #f8fafc; }
        .status { font-weight: 800; text-transform: uppercase; padding: 5px 10px; border-radius: 6px; }
        .accepted { background: #dcfce7; color: #166534; }
        .rejected { background: #fee2e2; color: #991b1b; }
    </style>
</head>
<body style="font-family: sans-serif; color: #1e293b;">
    <h2>Mise à jour stratégique</h2>
    <p>Le client <strong>{{ $proposal->ticket->user->name }}</strong> a pris une décision sur votre proposition pour le projet <strong>#{{ $proposal->ticket_id }}</strong>.</p>
    
    <div class="box">
        <p>Statut de la décision: 
            <span class="status {{ $status === 'accepted' ? 'accepted' : 'rejected' }}">
                {{ $status === 'accepted' ? 'ACCEPTÉE' : 'REFUSÉE' }}
            </span>
        </p>
        <p>Montant: <strong>{{ number_format($proposal->price, 0, ',', ' ') }} FCFA</strong></p>
        <p>Projet: {{ $proposal->ticket->title }}</p>
    </div>

    <p style="margin-top: 30px;">
        <a href="{{ config('app.url') }}/admin" style="background: #4f46e5; color: white; padding: 12px 24px; text-decoration: none; border-radius: 8px;">Voir dans le Centre de Gouvernance</a>
    </p>
</body>
</html>
