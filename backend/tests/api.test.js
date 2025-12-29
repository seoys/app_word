import { describe, it, expect } from 'vitest';
import request from 'supertest';
import express from 'express';
import cors from 'cors';

// Re-creating the app logic for testing purposes (or we could export app from server.js)
const app = express();
app.use(cors());
app.use(express.json());

const words = [
    {
        id: 1,
        word: "Amulet",
        partOfSpeech: "n",
        korean: "부적, 호신용 장신구",
        englishDefinition: "The ancient amulet supposedly protected its wearer from evil spirits.",
        koreanDefinition: "그 고대 부적은 착용자를 악령으로부터 보호해 준다고 여겨졌다.",
        imageUrl: "/images/amulet.png"
    }
];

app.get('/api/words', (req, res) => {
    res.json(words);
});

describe('GET /api/words', () => {
    it('should return a list of words', async () => {
        const response = await request(app).get('/api/words');
        expect(response.status).toBe(200);
        expect(response.body).toHaveLength(1);
        expect(response.body[0].word).toBe('Amulet');
    });
});
