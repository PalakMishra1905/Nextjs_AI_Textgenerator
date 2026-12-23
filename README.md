# AI Text Generator – Next.js

An AI-powered text generation application built using **Next.js, React, and Google Gemini API**. The application allows users to enter prompts and receive AI-generated responses through an interactive interface.

## 🚀 Features

- **AI Text Generation:** Generate responses using Google's Gemini 2.5 Flash model.
- **Interactive Interface:** Enter prompts and submit them through a simple chat-style interface.
- **Markdown Rendering:** Display AI-generated responses with Markdown formatting.
- **Server Actions:** Handle AI API requests securely on the server side.
- **Responsive Styling:** Styled using Tailwind CSS.

## 🛠️ Tech Stack

- Next.js 16
- React 19
- TypeScript
- Google Gemini API
- React Markdown
- Tailwind CSS

## 📁 Project Structure

```text
Nextjs_miniProject/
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
git clone https://github.com/PalakMishra1905/Nextjs_miniProject.git
```

**2. Navigate to the project directory**

```bash
cd Nextjs_miniProject
```

**3. Install dependencies**

```bash
npm install
```

**4. Configure environment variables**

Create a `.env.local` file in the root directory and add your Google Gemini API key:

```env
GOOGLE_GEMINI_API_KEY=your_api_key_here
```

Get your API key from [Google AI Studio](https://aistudio.google.com/).

**5. Start the development server**

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## 🔄 How It Works

1. The user enters a text prompt in the input field.
2. The prompt is submitted to a Next.js Server Action.
3. The server action communicates with the Google Gemini API.
4. Gemini generates a response using the Gemini 2.5 Flash model.
5. The generated response is displayed on the frontend using React Markdown.

## 🔐 Environment Variables

| Variable | Description |
|---|---|
| `GOOGLE_GEMINI_API_KEY` | Google Gemini API key used for AI text generation |

**Note:** Never commit your `.env.local` file or expose your API key publicly.

## 📌 Future Improvements

- Add conversation history.
- Implement loading indicators.
- Add error handling and input validation.
- Support multiple AI models.
- Improve the chat interface and user experience.

## 👩‍💻 Author

**Palak Mishra**

[GitHub Profile](https://github.com/PalakMishra1905)

---

⭐ If you find this project useful, consider giving it a star!
