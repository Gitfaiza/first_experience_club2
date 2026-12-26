import { google } from 'googleapis';

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  try {
    const body = typeof req.body === 'string' ? JSON.parse(req.body) : (req.body || {});

    const auth = new google.auth.GoogleAuth({
      credentials: {
        client_email: process.env.GOOGLE_SERVICE_ACCOUNT_EMAIL,
        private_key: process.env.GOOGLE_PRIVATE_KEY?.replace(/\\n/g, '\n'),
      },
      scopes: ['https://www.googleapis.com/auth/spreadsheets'],
    });

    const sheets = google.sheets({ version: 'v4', auth });
    const spreadsheetId = process.env.GOOGLE_SHEET_ID;

    await sheets.spreadsheets.values.append({
      spreadsheetId,
      range: 'sheet!A:T',
      valueInputOption: 'USER_ENTERED',
      requestBody: {
        values: [[
          new Date().toISOString(),
          body.name || body.nom || body.fullName || '',
          body.email || body.mail || '',
          body.phone || body.telephone || body.tel || '',
          body.whatsapp || '',
          body.linkedin || '',
          body.wilaya || '',
          body.genre || body.gender || '',
          body.dateNaissance || body.birthDate || '',
          body.interet || body.interest || '',
          body.niveauEtudes || body.education || '',
          body.specialisation || body.major || '',
          body.experience || '',
          body.objectif || body.goal || '',
          body.defis || body.challenges || '',
          body.source || body.referral || '',
          body.horaire || body.preferredTime || '',
          Array.isArray(body.jours) ? body.jours.join(', ') : (body.jours || ''),
          body.notes || body.note || '',
          Array.isArray(body.selections) ? body.selections.join(', ') : (body.selections || ''),
        ]],
      },
    });

    return res.status(200).json({ ok: true });
  } catch (err) {
    console.error('register error:', err);
    return res.status(500).json({ error: 'Erreur serveur' });
  }
}
