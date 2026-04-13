<!DOCTYPE html>
<html>
<head>
    <meta charset="utf-8">
    <style>
        body { font-family: 'Helvetica', sans-serif; color: #1e293b; margin: 0; padding: 0; }
        .header { background-color: #4f46e5; color: white; padding: 40px; text-align: center; }
        .header h1 { margin: 0; text-transform: uppercase; letter-spacing: 2px; }
        .content { padding: 40px; }
        .section { margin-bottom: 30px; }
        .section-title { font-weight: bold; border-bottom: 2px solid #e2e8f0; padding-bottom: 5px; margin-bottom: 15px; color: #4f46e5; text-transform: uppercase; font-size: 14px; }
        .grid { display: block; width: 100%; }
        .col { width: 48%; display: inline-block; vertical-align: top; }
        .info-label { color: #64748b; font-size: 10px; text-transform: uppercase; font-weight: bold; }
        .info-value { font-size: 13px; font-weight: bold; margin-bottom: 10px; }
        .box { background-color: #f8fafc; border: 1px solid #e2e8f0; padding: 15px; rounded: 8px; }
        .footer { position: fixed; bottom: 0; width: 100%; text-align: center; padding: 20px; font-size: 10px; color: #94a3b8; border-top: 1px solid #f1f5f9; }
        .price-tag { font-size: 24px; color: #4f46e5; font-weight: 800; }
    </style>
</head>
<body>
    <div class="header">
        <h1>Rapport d'Intervention</h1>
        <p>Projet #{{ $ticket->id }} — DigiFix Corporate</p>
    </div>

    <div class="content">
        <div class="section">
            <div class="section-title">Informations Générales</div>
            <div class="grid">
                <div class="col">
                    <div class="info-label">Client</div>
                    <div class="info-value">{{ $ticket->user->name }}</div>
                    <div class="info-label">Date de création</div>
                    <div class="info-value">{{ $ticket->created_at->format('d/m/Y H:i') }}</div>
                </div>
                <div class="col">
                    <div class="info-label">Catégorie</div>
                    <div class="info-value">{{ $ticket->category->name }}</div>
                    <div class="info-label">Statut Final</div>
                    <div class="info-value">{{ strtoupper($ticket->status) }}</div>
                </div>
            </div>
        </div>

        <div class="section">
            <div class="section-title">Description de l'Incident</div>
            <div class="box">
                <strong>{{ $ticket->title }}</strong><br><br>
                {{ $ticket->description }}
            </div>
        </div>

        <div class="section">
            <div class="section-title">Solution Technique Apportée</div>
            <div class="box" style="border-left: 4px solid #4f46e5;">
                {{ $ticket->solution_details ?? 'En cours de traitement techniques' }}
            </div>
        </div>

        @if($ticket->estimated_price)
        <div class="section" style="text-align: right;">
            <div class="info-label">Coût Global de l'Intervention</div>
            <div class="price-tag">{{ number_format($ticket->estimated_price, 0, ',', ' ') }} FCFA</div>
        </div>
        @endif
    </div>

    <div class="footer">
        DigiFix — Solution de Mutation Digitale & Maintenance Stratégique<br>
        Document certifié conforme — Généré le {{ date('d/m/Y H:i') }}
    </div>
</body>
</html>
