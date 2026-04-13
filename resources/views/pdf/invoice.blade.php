<!DOCTYPE html>
<html lang="fr">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Facture DigiFix #{{ $ticket->id }}</title>
    <style>
        @import url('https://fonts.googleapis.com/css2?family=Outfit:wght@400;700;900&display=swap');
        
        body {
            font-family: 'Outfit', 'Helvetica', sans-serif;
            margin: 0;
            padding: 0;
            color: #1a1a1a;
            line-height: 1.5;
        }

        .container {
            padding: 40px;
        }

        .header {
            display: flex;
            justify-content: space-between;
            align-items: center;
            border-bottom: 2px solid #000;
            padding-bottom: 40px;
            margin-bottom: 40px;
        }

        .logo {
            font-size: 32px;
            font-weight: 900;
            text-transform: uppercase;
            letter-spacing: -2px;
            font-style: italic;
        }

        .logo span {
            color: #3b82f6;
        }

        .invoice-title {
            text-align: right;
        }

        .invoice-title h1 {
            font-size: 48px;
            margin: 0;
            text-transform: uppercase;
            font-weight: 900;
            letter-spacing: -3px;
            font-style: italic;
            opacity: 0.1;
            margin-bottom: -15px;
        }

        .invoice-title p {
            margin: 0;
            font-weight: 700;
            text-transform: uppercase;
            letter-spacing: 2px;
            font-size: 10px;
        }

        .grid {
            display: flex;
            justify-content: space-between;
            margin-bottom: 60px;
        }

        .section {
            width: 45%;
        }

        .label {
            font-size: 9px;
            text-transform: uppercase;
            font-weight: 900;
            letter-spacing: 2px;
            color: #999;
            margin-bottom: 8px;
        }

        .value {
            font-size: 14px;
            font-weight: 700;
            text-transform: uppercase;
        }

        table {
            width: 100%;
            border-collapse: collapse;
            margin-bottom: 60px;
        }

        th {
            text-align: left;
            font-size: 10px;
            text-transform: uppercase;
            font-weight: 900;
            letter-spacing: 1px;
            padding: 15px 0;
            border-bottom: 1px solid #eee;
        }

        td {
            padding: 25px 0;
            border-bottom: 1px solid #eee;
        }

        .description {
            font-weight: 700;
            font-size: 16px;
            text-transform: uppercase;
            font-style: italic;
        }

        .sub-description {
            font-size: 11px;
            color: #666;
            margin-top: 5px;
        }

        .price {
            text-align: right;
            font-weight: 900;
            font-size: 18px;
        }

        .footer {
            margin-top: 80px;
            border-top: 2px solid #000;
            padding-top: 40px;
            display: flex;
            justify-content: space-between;
        }

        .total-box {
            background: #000;
            color: #fff;
            padding: 40px;
            width: 300px;
            text-align: right;
            border-radius: 0 0 0 40px;
        }

        .total-box .price-total {
            font-size: 42px;
            font-weight: 900;
            margin: 0;
            font-style: italic;
        }

        .total-box .vat {
            font-size: 10px;
            opacity: 0.5;
            margin-top: 5px;
            font-weight: 700;
            text-transform: uppercase;
        }
    </style>
</head>
<body>
    <div class="container">
        <div class="header">
            <div class="logo">DIGI<span>FIX</span></div>
            <div class="invoice-title">
                <h1>FACTURE</h1>
                <p>N° DIGI-{{ $ticket->id }}-{{ date('Y') }}</p>
            </div>
        </div>

        <div class="grid">
            <div class="section">
                <div class="label">Client</div>
                <div class="value">{{ $ticket->user->name }}</div>
                <div class="value" style="font-weight: 400; opacity: 0.6;">{{ $ticket->company_name ?? '—' }}</div>
                <div class="value" style="font-weight: 400; opacity: 0.6; margin-top: 4px;">{{ $ticket->client_phone }}</div>
            </div>
            <div class="section" style="text-align: right;">
                <div class="label">Date d'émission</div>
                <div class="value">{{ date('d/m/Y') }}</div>
                <div class="label" style="margin-top: 20px;">Statut</div>
                <div class="value" style="color: #10b981;">PAYÉ (PRÉVISIONNEL)</div>
            </div>
        </div>

        <table>
            <thead>
                <tr>
                    <th>Description du Service</th>
                    <th style="text-align: right; width: 150px;">Total</th>
                </tr>
            </thead>
            <tbody>
                <tr>
                    <td>
                        <div class="description">{{ $ticket->title }}</div>
                        <div class="sub-description">
                            Expertise Technique DigiFix - {{ $ticket->category->name }}
                            <br>
                            Intervention validée le {{ date('d/m/Y') }}
                        </div>
                    </td>
                    <td class="price">
                        {{ number_format($proposal->price, 2) }} €
                    </td>
                </tr>
            </tbody>
        </table>

        <div style="display: flex; justify-content: flex-end;">
            <div class="total-box">
                <div class="label" style="color: rgba(255,255,255,0.5);">Montant Total TTC</div>
                <div class="price-total">{{ number_format($proposal->price, 2) }} €</div>
                <div class="vat">TVA non applicable (Auto-entrepreneur)</div>
            </div>
        </div>

        <div class="footer">
            <div style="width: 60%;">
                <div class="label">Information de Paiement</div>
                <div style="font-size: 11px; font-weight: 600;">
                    Virement Bancaire (RIB communiqué séparément)
                    <br>
                    Mentionner la référence <strong>DIGI-{{ $ticket->id }}</strong>
                </div>
            </div>
            <div style="text-align: right;">
                <div class="label">Merci de votre confiance</div>
                <div style="font-size: 10px; font-weight: 600;">DIGIFIX SAS • SERVICE TECHNIQUE</div>
            </div>
        </div>
    </div>
</body>
</html>
