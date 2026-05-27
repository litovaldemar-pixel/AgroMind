import express from 'express';
import path from 'path';
import { createServer as createViteServer } from 'vite';
import { GoogleGenAI } from '@google/genai';
import dotenv from 'dotenv';
import multer from 'multer';

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// Set up Gemini Client
const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
  httpOptions: {
    headers: {
      'User-Agent': 'aistudio-build',
    },
  },
});

// Setup multer for parsing form data with images (in-memory)
const upload = multer({ 
  limits: {
    fileSize: 10 * 1024 * 1024, // 10MB
  }
});

app.post('/api/diagnose', upload.single('image'), async (req, res) => {
  try {
    const file = req.file;
    if (!file) {
      return res.status(400).json({ error: 'No image provided.' });
    }

    const base64Data = file.buffer.toString('base64');
    
    // We prompt the model to analyze the plant/soil and output a score, diagnostic, and recommendation.
    const promptString = `Eu sou um agricultor em Moçambique. Aqui está uma foto da minha cultura/solo.
Por favor, analise a imagem levando em conta o clima (tropical/subtropical) e as condições agrícolas típicas da região de Moçambique:
Planta: deficiência nutricional, doenças locais, pragas comuns, crescimento anormal, estresse hídrico.
Solo: compactação visível, rachaduras, erosão, excesso de humidade, deficiência orgânica.

Crie um relatório de diagnóstico inteligente, pontual e muito adaptado à realidade local.
Inclua um nível de confiança numérico (de 0 a 100) para o risco.
Retorne um JSON estruturado exatamente assim, em português:
{
  "diagnostic": "Risco elevado de [problema] na cultura (X% de confiança). [descrição focada na região]",
  "solution": "Aplicar [tratamento recomendado e acesso/insumos possíveis localmente].",
  "confidenceScore": 85
}`;

    const imagePart = {
      inlineData: {
        mimeType: file.mimetype,
        data: base64Data,
      },
    };
    
    const textPart = { text: promptString };

    const response = await ai.models.generateContent({
      model: 'gemini-3.5-flash',
      contents: { parts: [imagePart, textPart] },
      config: {
        responseMimeType: 'application/json',
      }
    });

    res.json(JSON.parse(response.text || '{}'));
  } catch (error) {
    console.error('Diagnosis error:', error);
    res.status(500).json({ error: 'Failed to complete diagnosis' });
  }
});

app.post('/api/chat', async (req, res) => {
  try {
    const { message, chatHistory } = req.body;

    // We are stateless, let's use generateContent with system instruction directly and all previous messages as context.
    const contents = [];
    if (chatHistory && Array.isArray(chatHistory)) {
      chatHistory.forEach(h => {
        contents.push(`${h.role === 'user' ? 'Agricultor' : 'Sistema'}: ${h.message}`);
      });
    }
    contents.push(`Agricultor: ${message}`);

    const response = await ai.models.generateContent({
      model: 'gemini-3.5-flash',
      contents: contents.join('\n'),
      config: {
        systemInstruction: "Você é o Assistente Virtual Agrônomo da plataforma AgroMind AI, com foco especial na realidade de Moçambique (clima, solos como machongos ou franco-arenosos, culturas locais e desafios da região). Você ajuda os agricultores dando dicas rápidas, claras e preditivas. Se for um problema visual, sugira o envio de uma foto para o 'Diagnóstico por Foto'."
      }
    });

    res.json({ text: response.text });
  } catch (err) {
    console.error('Chat error:', err);
    res.status(500).json({ error: 'Falha ao responder o chat' });
  }
});

app.post('/api/irrigate', async (req, res) => {
  try {
    const { crop, temp, soil, humidity, precipitation } = req.body;
    
    const prompt = `Você é um Agrônomo IA especialista no clima e agricultura de Moçambique. Eu tenho uma cultura de ${crop} num solo ${soil}. No momento, a temperatura é ${temp}°C, humidade do solo é ${humidity}%, e a precipitação é ${precipitation}mm.
Informe-me a quantidade exata de água necessária (em litros por planta ou milímetros) e uma breve nota agronômica adaptada à realidade climática moçambicana.
Responda APENAS num formato JSON como este:
{
  "recommendation": "15.0 litros/planta",
  "note": "Devido à alta temperatura, recomenda-se irrigar no final da tarde."
}
`;
    const response = await ai.models.generateContent({
      model: 'gemini-3.5-flash',
      contents: prompt,
      config: {
        responseMimeType: 'application/json',
      }
    });
    
    res.json(JSON.parse(response.text || '{}'));
  } catch (error) {
    console.error('Irrigate AI error:', error);
    res.status(500).json({ error: 'Failed to calculate irrigation' });
  }
});

app.post('/api/digital-twin', async (req, res) => {
  try {
    const { crop, temp, soil, humidity, precipitation, phase, plantedDays } = req.body;
    
    const prompt = `Você é o "Gêmeo Digital AgroMind", um motor cognitivo para plantas treinado no clima tropical/subtropical, solos e práticas agrícolas típicas de Moçambique.
Recebi a seguinte telemetria da plantação:
- Cultura: ${crop}
- Fase: ${phase} (${plantedDays} dias após o plantio)
- Solo: ${soil}
- Temperatura: ${temp}°C
- Humidade do solo: ${humidity}%
- Precipitação: ${precipitation}mm

Por favor, calcule os parâmetros fisiológicos da planta e descreva o "Processo Cognitivo" de 5 etapas da IA: Monitorar, Diagnosticar, Prever, Decidir, Aprender.
Mantenha os diagnósticos e ações intimamente ligados à realidade e aos desafios agrícolas locais de Moçambique.
Retorne APENAS um JSON na seguinte estrutura EXATA:
{
  "growthStatus": "Normal/Lento/Acelerado",
  "estimatedMass": "ex: 450g/planta",
  "rootStatus": "ex: Aprofundando / Estressada",
  "anomaliesDetected": Número inteiro (ex: 0, 1, 2),
  "process": {
    "monitorar": "O que os sensores indicam agora.",
    "diagnosticar": "O que o motor do gêmeo digital deduz (stress hídrico, ataque provável de pragas, etc.)",
    "prever": "O que acontecerá nas próximas 48h se não for corrigido.",
    "decidir": "Ação automatizada ou prescrita exata (ex: ativar bomba 3).",
    "aprender": "O que o modelo atualizou nos pesos de resiliência baseando-se neste evento."
  }
}
`;
    const response = await ai.models.generateContent({
      model: 'gemini-3.5-flash',
      contents: prompt,
      config: {
        responseMimeType: 'application/json',
      }
    });

    res.json(JSON.parse(response.text || '{}'));
  } catch (error) {
    console.error('Digital Twin AI error:', error);
    res.status(500).json({ error: 'Failed to generate digital twin data' });
  }
});

async function startServer() {
  if (process.env.NODE_ENV !== 'production') {
    console.log('Starting Vite development server...');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    console.log('Serving production build...');
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
