const express = require('express');
const cors = require('cors');
const app = express();
const port = 3000;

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
        imageUrl: "/images/amulet.png" // Placeholder, will need actual handling
    },
    {
        id: 2,
        word: "Eruption",
        partOfSpeech: "n",
        korean: "갑작스러운 폭발적 분출",
        englishDefinition: "The volcanic eruption forced thousands to evacuate their homes.",
        koreanDefinition: "화산 폭발로 인해 수천 명이 집을 떠나 대피해야 했다.",
        imageUrl: "/images/eruption.png"
    },
    {
        id: 3,
        word: "Flamboyant",
        partOfSpeech: "adj",
        korean: "화려한, 과시적인",
        englishDefinition: "The flamboyant peacock strutted across the garden, displaying its feathers.",
        koreanDefinition: "화려한 공작새가 깃털을 뽐내며 정원을 활보했다.",
        imageUrl: "/images/flamboyant.png"
    }
];

app.get('/api/words', (req, res) => {
    res.json(words);
});

app.post('/api/words', (req, res) => {
    const { word } = req.body;
    if (!word) {
        return res.status(400).json({ error: "Word is required" });
    }

    const images = ["/images/amulet.png", "/images/eruption.png", "/images/flamboyant.png"];
    const randomImage = images[Math.floor(Math.random() * images.length)];

    const newWord = {
        id: words.length + 1,
        word: word,
        partOfSpeech: "n (mock)",
        korean: "임시 뜻 (Mock)",
        englishDefinition: `This is a mock definition for the word "${word}".`,
        koreanDefinition: `이것은 "${word}" 단어에 대한 임시 정의입니다.`,
        imageUrl: randomImage
    };

    words.push(newWord);
    res.status(201).json(newWord);
});

app.listen(port, () => {
    console.log(`Backend API listening on port ${port}`);
});
