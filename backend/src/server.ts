import express, { Application, Request, Response } from 'express';
import cors from 'cors';
import dotenv from 'dotenv';

dotenv.config();

const app: Application = express();
const PORT: number = Number(process.env.PORT) || 5000;

app.use(cors());
app.use(express.json());

// Health check endpoint (අපේ server එක වැඩද බලන්න)
app.get('/api/health', (req: Request, res: Response) => {
  res.status(200).json({
    status: 'UP',
    service: 'PingPulse Backend API',
    timestamp: new Date().toISOString(),
  });
});

app.listen(PORT, () => {
  console.log(`🚀 PingPulse Server running on http://localhost:${PORT}`);
});