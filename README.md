# 🤖 AI Text Generator – Next.js

An AI-powered text generation web application built using **Next.js, React, TypeScript, and Google Gemini API**. Users can enter prompts and receive AI-generated responses through an interactive interface with Markdown rendering.

## 🚀 Live Demo

**[Try AI Text Generator](https://nextjs-ai-textgenerator.onrender.com/)**

## ✨ Features

- **AI Text Generation:** Generate intelligent responses using Google's Gemini 2.5 Flash model.
- **Interactive UI:** Simple and user-friendly prompt submission interface.
- **Markdown Rendering:** Display AI-generated responses with proper Markdown formatting.
- **Server Actions:** Process AI requests securely on the server side.
- **Responsive Design:** Responsive interface styled with Tailwind CSS.

## 🛠️ Tech Stack

- Next.js 16
- React 19
- TypeScript
- Google Gemini API
- React Markdown
- Tailwind CSS

## 📂 Project Structure

```text
Nextjs_AI_Textgenerator/
│
├── app/
│   ├── actions/
│   │   └── aiActions.ts
│   ├── page.tsx
│   ├── layout.tsx
│   └── globals.css
│
├── public/
├── package.json
├── next.config.ts
└── tsconfig.json
```

## ⚙️ Installation and Setup

**1. Clone the repository**

```bash
git clone https://github.com/PalakMishra1905/Nextjs_AI_Textgenerator.git
```

**2. Navigate to the project directory**

```bash
cd Nextjs_AI_Textgenerator
```

**3. Install dependencies**

```bash
npm install
```

**4. Configure environment variables**

Create a `.env.local` file in the root directory:

```env
GOOGLE_GEMINI_API_KEY=your_api_key_here
```

Get your API key from [Google AI Studio](https://aistudio.google.com/).

**5. Start the development server**

```bash
npm run dev
```

Open http://localhost:3000 in your browser.

## 🔄 How It Works

1. The user enters a text prompt in the application.
2. The prompt is submitted to a Next.js Server Action.
3. The server communicates with the Google Gemini API.
4. Gemini generates an AI-powered response.
5. The generated response is displayed using React Markdown.

## 🔐 Environment Variables

| Variable | Description |
|---|---|
| `GOOGLE_GEMINI_API_KEY` | API key used to access Google Gemini for text generation. |

**Note:** Never commit your `.env.local` file or expose your API key publicly.

## 👩‍💻 Author

**Palak Mishra**

- GitHub: [PalakMishra1905](https://github.com/PalakMishra1905)
- Project Repository: [Nextjs_AI_Textgenerator](https://github.com/PalakMishra1905/Nextjs_AI_Textgenerator)
- Live Application: [AI Text Generator](https://nextjs-ai-textgenerator.onrender.com/)

---

⭐ If you find this project useful, consider giving the repository a star!
