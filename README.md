# Detect & Describe

Detect objects, describe them, and ask questions.

## How it works

Upload an image and three models run in sequence:

- **COCO-SSD** — detects objects in the image and marks where they are
- **MobileNet** — classifies each one to figure out exactly what it is
- **GPT-OSS 20B via Groq** — explains what it found and answers your questions

## Setup

```bash
npm install
npm install -g vercel
```

Create a `.env` file:

```
GROQ_API_KEY=your_groq_api_key
```

Then run:

```bash
vercel dev
```
