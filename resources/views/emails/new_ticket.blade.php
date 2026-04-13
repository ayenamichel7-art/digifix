<!DOCTYPE html>
<html>
<head>
    <meta charset="utf-8">
    <style>
        body { font-family: 'Helvetica Neue', Helvetica, Arial, sans-serif; background-color: #f4f7f9; margin: 0; padding: 0; }
        .container { max-width: 600px; margin: 0 auto; background: #ffffff; padding: 40px; border-radius: 20px; margin-top: 40px; box-shadow: 0 10px 30px rgba(0,0,0,0.05); }
        .logo { font-size: 24px; font-weight: 900; text-transform: uppercase; color: #1a1a1a; letter-spacing: -1px; margin-bottom: 30px; }
        .logo span { color: #3b82f6; }
        .content { color: #4a5568; line-height: 1.6; }
        h1 { color: #1a1a1a; font-size: 20px; font-weight: 800; text-transform: uppercase; letter-spacing: 1px; margin-bottom: 20px; }
        .job-card { background: #f8fafc; padding: 30px; border-radius: 15px; border-left: 4px solid #3b82f6; margin: 30px 0; }
        .job-title { font-weight: 800; font-size: 18px; color: #1a1a1a; margin-bottom: 5px; }
        .job-meta { font-size: 12px; font-weight: 700; color: #a0aec0; text-transform: uppercase; letter-spacing: 1px; }
        .btn { display: inline-block; padding: 16px 32px; background-color: #3b82f6; color: #ffffff !important; text-decoration: none; border-radius: 100px; font-weight: 800; text-transform: uppercase; font-size: 12px; letter-spacing: 1px; margin-top: 20px; }
        .footer { text-align: center; font-size: 10px; color: #a0aec0; margin-top: 40px; font-weight: 700; text-transform: uppercase; letter-spacing: 1px; }
    </style>
</head>
<body>
    <div class="container">
        <div class="logo">DIGI<span>FIX</span></div>
        <div class="content">
            <h1>Nouvelle Demande Reçue</h1>
            <p>Bonjour Admin,</p>
            <p>Une nouvelle demande critique a été soumise sur la plateforme DigiFix. Voici les détails techniques :</p>
            
            <div class="job-card">
                <div class="job-meta">{{ $ticket->category->name }} • Priorité {{ $ticket->priority }}</div>
                <div class="job-title">{{ $ticket->title }}</div>
                <p style="font-size: 14px; margin-top: 15px;">{{ Str::limit($ticket->description, 150) }}</p>
            </div>

            <p>Le client <strong>{{ $ticket->user->name }}</strong> attend un retour via <strong>{{ $ticket->contact_method }}</strong>.</p>
            
            <a href="{{ config('app.url') }}/admin/tickets/{{ $ticket->id }}" class="btn">Analyser le Projet</a>
        </div>
        <div class="footer">
            © {{ date('Y') }} DigiFix SAS • Système de Notification Haute Précision
        </div>
    </div>
</body>
</html>
