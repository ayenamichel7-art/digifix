<!DOCTYPE html>
<html>
<head>
    <meta charset="utf-8">
    <title>Devis Proforma - {{ $ticket->id }}</title>
    <style>
        body {
            font-family: 'Helvetica', 'Arial', sans-serif;
            color: #1e293b;
            line-height: 1.6;
            margin: 0;
            padding: 0;
        }
        .container {
            padding: 40px;
        }
        .header {
            border-bottom: 2px solid #2563eb;
            padding-bottom: 20px;
            margin-bottom: 30px;
        }
        .logo {
            font-size: 28px;
            font-weight: bold;
            color: #2563eb;
            text-transform: uppercase;
            letter-spacing: 2px;
        }
        .info-section {
            margin-bottom: 40px;
        }
        .grid {
            width: 100%;
        }
        .col {
            vertical-align: top;
            width: 50%;
        }
        .label {
            font-size: 10px;
            text-transform: uppercase;
            color: #64748b;
            font-weight: bold;
            margin-bottom: 5px;
        }
        .value {
            font-size: 14px;
            font-weight: bold;
        }
        .table {
            width: 100%;
            border-collapse: collapse;
            margin-bottom: 40px;
        }
        .table th {
            background-color: #f8fafc;
            border-bottom: 1px solid #e2e8f0;
            text-align: left;
            padding: 12px;
            font-size: 11px;
            text-transform: uppercase;
            color: #64748b;
        }
        .table td {
            padding: 15px 12px;
            border-bottom: 1px solid #f1f5f9;
            font-size: 13px;
        }
        .total-section {
            text-align: right;
            margin-top: 20px;
        }
        .total-box {
            display: inline-block;
            background-color: #2563eb;
            color: white;
            padding: 20px 40px;
            border-radius: 8px;
        }
        .footer {
            margin-top: 100px;
            font-size: 10px;
            color: #94a3b8;
            text-align: center;
            border-top: 1px solid #f1f5f9;
            padding-top: 20px;
        }
    </style>
</head>
<body>
    <div class="container">
        <div class="header">
            <table class="grid">
                <tr>
                    <td class="col">
                        <div class="logo">DIGIFIX</div>
                        <div style="font-size: 10px; color: #64748b;">Expertise Digitale de Haute Précision</div>
                    </td>
                    <td class="col" style="text-align: right;">
                        <h2 style="margin: 0; color: #1e293b;">DEVIS PROFORMA</h2>
                        <div style="font-size: 12px; color: #64748b;">N° {{ date('Ymd') }}-{{ $ticket->id }}</div>
                        <div style="font-size: 12px; color: #64748b;">Date: {{ date('d/m/Y') }}</div>
                    </td>
                </tr>
            </table>
        </div>

        <div class="info-section">
            <table class="grid">
                <tr>
                    <td class="col">
                        <div class="label">Émetteur</div>
                        <div class="value">DIGIFIX SARL</div>
                        <div style="font-size: 12px; color: #64748b;">
                            123 Avenue de l'Innovation<br>
                            75000 Paris, France<br>
                            contact@digifix.com
                        </div>
                    </td>
                    <td class="col" style="padding-left: 40px;">
                        <div class="label">Client</div>
                        <div class="value">{{ $ticket->user->name }}</div>
                        <div style="font-size: 12px; color: #64748b;">
                            Email: {{ $ticket->user->email }}<br>
                            ID Client: #{{ $ticket->user->id }}
                        </div>
                    </td>
                </tr>
            </table>
        </div>

        <div class="label" style="margin-bottom: 15px;">Détails de l'Intervention</div>
        <table class="table">
            <thead>
                <tr>
                    <th>Description du Service</th>
                    <th style="text-align: right;">Montant (FCFA)</th>
                </tr>
            </thead>
            <tbody>
                <tr>
                    <td>
                        <div style="font-weight: bold; margin-bottom: 5px;">{{ $ticket->title }}</div>
                        <div style="font-size: 11px; color: #64748b;">
                            {{ $ticket->solution_details ?? 'Analyse et résolution de l\'incident technique.' }}
                        </div>
                    </td>
                    <td style="text-align: right; font-weight: bold; font-size: 16px;">
                        {{ number_format($ticket->estimated_price, 0, ',', ' ') }} FCFA
                    </td>
                </tr>
            </tbody>
        </table>

        <div class="total-section">
            <div class="total-box">
                <div style="font-size: 10px; text-transform: uppercase; margin-bottom: 5px; opacity: 0.8;">Total à Régler TTC</div>
                <div style="font-size: 24px; font-weight: bold;">{{ number_format($ticket->estimated_price, 0, ',', ' ') }} FCFA</div>
            </div>
        </div>

        <div style="margin-top: 40px;">
            <div class="label">Conditions de règlement</div>
            <p style="font-size: 11px; color: #64748b;">
                Ce devis est valable pour une durée de 30 jours à compter de sa date d'émission. 
                Le règlement s'effectue à réception de la facture finale après validation de la solution par le client.
            </p>
        </div>

        <div class="footer">
            DIGIFIX - SIRET: 123 456 789 00010 - TVA Intra: FR 12 345678901<br>
            Document généré automatiquement par le système de gouvernance DigiFix.
        </div>
    </div>
</body>
</html>
