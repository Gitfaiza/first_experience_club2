const { google } = require('googleapis');

exports.handler = async (event) => {
if (event.httpMethod !== 'POST') {
return {
statusCode: 405,
body: JSON.stringify({ error: 'Method Not Allowed' }),
};
}

try {
const data = JSON.parse(event.body || '{}');

const auth = new google.auth.GoogleAuth({
credentials: {
client_email: process.env.GOOGLE_SERVICE_ACCOUNT_EMAIL,
private_key: (process.env.GOOGLE_PRIVATE_KEY || '').replace(/\\n/g, '\n'),
},
scopes: ['https://www.googleapis.com/auth/spreadsheets'],
});

const sheets = google.sheets({ version: 'v4', auth });
const spreadsheetId = process.env.GOOGLE_SHEET_ID;

const formatVal = (val) => {
if (val === undefined || val === null) return '';
if (Array.isArray(val)) return val.join(', ');
if (typeof val === 'object') return JSON.stringify(val);
return String(val);
};

const row = [
new Date().toISOString(),
formatVal(data['NOM COMPLET'] || data.name || data.fullName),
formatVal(data['ADRESSE EMAIL'] || data.email),
formatVal(data['NUMÉRO DE TÉLÉPHONE'] || data.phone),
formatVal(data['WHATSAPP (OPTIONNEL)'] || data.whatsapp),
formatVal(data['LINKEDIN (OPTIONNEL)'] || data.linkedin),
formatVal(data['WILAYA'] || data.wilaya),
formatVal(data['GENRE'] || data.gender),
formatVal(data['DATE DE NAISSANCE'] || data.birthDate),
formatVal(data['MONDE D\'INTÉRÊT PRINCIPAL'] || data.category),
formatVal(data['NIVEAU D\'ÉTUDES'] || data.eduLevel),
formatVal(data['SPÉCIALISATION / FILIÈRE'] || data.specialization),
formatVal(data['NIVEAU D\'EXPÉRIENCE'] || data.experience),
formatVal(data['OBJECTIF PRINCIPAL DANS LE PROJET'] || data.mainGoal),
formatVal(data['DÉFIS ACTUELS (OPTIONNEL)'] || data.challenges),
formatVal(data['COMMENT AVEZ-VOUS ENTENDU PARLER DE NOUS ?'] || data.hearAbout),
formatVal(data['HORAIRE PRÉFÉRÉ (optionnel)'] || data.preferredTime),
formatVal(data['JOURS DISPONIBLES'] || data.availableDays || data.days),
formatVal(data['NOTES SUPPLÉMENTAIRES'] || data.notes),
formatVal(data['Selections'] || data.interests || data.selections),
JSON.stringify(data),
];

await sheets.spreadsheets.values.append({
spreadsheetId,
range: "sheet!A2:U",
valueInputOption: 'USER_ENTERED',
requestBody: {
values: [row],
},
});

return {
statusCode: 200,
body: JSON.stringify({ ok: true }),
};
} catch (error) {
return {
statusCode: 500,
body: JSON.stringify({ error: error.message }),
};
}
};