import express from 'express';
import path from 'path';
import { createServer as createViteServer } from 'vite';
import { google } from 'googleapis';

const SPREADSHEET_ID = '1uOd-PE-cCv6ZTEiHgCdelQr2dXGc8M2n6yI_VBIkQKc';

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // API Route: Save Lead to Google Sheet
  app.post('/api/lead', async (req, res) => {
    try {
      const {
        name,
        phone,
        neighborhood,
        serviceType,
        serviceTypeName,
        equipmentType,
        equipmentTypeName,
        btuCapacity,
        quantity,
        preferredPeriod,
        notes,
        estimatedPrice,
        email,
        message,
        source
      } = req.body;

      const timestamp = new Date().toLocaleString('pt-BR', { timeZone: 'America/Sao_Paulo' });

      // Construct row values based on lead source
      let rowValues: (string | number)[] = [];

      if (source === 'contact-form') {
        rowValues = [
          timestamp,
          name || '',
          phone || '',
          'N/A',
          'Contato Direto',
          'N/A',
          'N/A',
          1,
          'N/A',
          `E-mail: ${email || 'N/A'} | Msg: ${message || ''}`,
          'Formulário de Contato'
        ];
      } else {
        rowValues = [
          timestamp,
          name || '',
          phone || '',
          neighborhood || '',
          serviceTypeName || serviceType || '',
          equipmentTypeName || equipmentType || '',
          btuCapacity ? `${btuCapacity} BTU` : '',
          quantity || 1,
          preferredPeriod || 'Qualquer horário',
          `Obs: ${notes || 'Nenhuma'} | Estimativa: ${estimatedPrice || 'N/A'}`,
          'Simulador de Orçamento'
        ];
      }

      const token = process.env.OAUTH_ACCESS_TOKEN;
      if (!token) {
        console.warn('OAUTH_ACCESS_TOKEN variable is not available yet.');
        res.json({
          success: false,
          warning: 'Planilha não configurada com token OAuth',
          dataReceived: rowValues
        });
        return;
      }

      const auth = new google.auth.OAuth2();
      auth.setCredentials({ access_token: token });

      const sheets = google.sheets({ version: 'v4', auth });

      await sheets.spreadsheets.values.append({
        spreadsheetId: SPREADSHEET_ID,
        range: 'A1',
        valueInputOption: 'USER_ENTERED',
        requestBody: {
          values: [rowValues]
        }
      });

      res.json({ success: true });
    } catch (error: any) {
      console.error('Erro ao salvar lead no Google Sheets:', error?.message || error);
      res.status(500).json({
        success: false,
        error: error?.message || 'Erro ao comunicar com Google Sheets'
      });
    }
  });

  // Vite middleware setup
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa'
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Servidor rodando em http://localhost:${PORT}`);
  });
}

startServer();
