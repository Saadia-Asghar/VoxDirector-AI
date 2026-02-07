# 🎙️ VoxDirector AI - Professional Voice Cloning Studio

<div align="center">
  <img width="1200" height="475" alt="VoxDirector AI Banner" src="https://github.com/user-attachments/assets/0aa67016-6eaf-458a-adb2-6e31a0763ed6" />
</div>

## 🌟 Overview

**VoxDirector AI** is a cutting-edge AI-powered voice cloning and production studio that enables creators to capture their unique voice, generate high-fidelity AI narration, and direct emotional delivery across multiple languages. Built with React, TypeScript, and Google's Gemini AI.

### ✨ Key Features

- 🎤 **Personal Voice Cloning** - Build a high-fidelity model based on your unique vocal traits
- 🎬 **Production Studio** - Generate narrations with precise emotional control
- 🔴 **Live Plugin Mode** - Enhance your voice in real-time during meetings and streams
- 🌍 **Multi-Language Support** - Translate and generate content in multiple languages
- 🎯 **Voice Direction AI** - Get professional suggestions for delivery and emotion
- 🔒 **Safe & Secure** - Built-in safety layers ensure your voice belongs only to you

## 🚀 Quick Start

### Prerequisites

- **Node.js** (v18 or higher)
- **Gemini API Key** - Get yours from [Google AI Studio](https://aistudio.google.com/app/apikey)

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/Saadia-Asghar/VoxDirector-AI.git
   cd VoxDirector-AI
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Configure your API key**
   
   Open `.env.local` and replace `your_api_key_here` with your actual Gemini API key:
   ```env
   GEMINI_API_KEY=your_actual_api_key_here
   ```

4. **Run the development server**
   ```bash
   npm run dev
   ```

5. **Open your browser**
   
   Navigate to `http://localhost:3000`

## 🎯 How It Works

### 1. Voice Capture
Record 5 carefully designed prompts that capture different aspects of your voice:
- Narrative tone
- High excitement
- Question patterns
- Calm/soothing delivery
- Fast pacing

### 2. AI Analysis
Our AI analyzes your recordings to create a comprehensive voice profile including:
- Vocal traits (warm, resonant, clear, etc.)
- Emotion range
- Tone mapping
- Consistency score
- Best use cases

### 3. Production Studio
Use your voice profile to:
- Generate AI narrations with emotional control
- Adjust pitch, speed, and emotion
- Create multiple takes and compare
- Translate content to other languages
- Get AI-powered voice direction suggestions

### 4. Live Plugin Mode
Enhance your voice in real-time:
- Noise reduction
- Auto-tone adjustment
- Live teleprompter
- Meeting transcription
- Action item extraction

## 📁 Project Structure

```
VoxDirector-AI/
├── components/
│   ├── CaptureStep.tsx      # Voice recording interface
│   ├── Layout.tsx            # Main app layout
│   ├── PluginMode.tsx        # Live voice enhancement
│   └── Studio.tsx            # Production studio
├── services/
│   └── geminiService.ts      # Gemini AI integration
├── App.tsx                   # Main app component
├── types.ts                  # TypeScript definitions
├── constants.tsx             # App constants
├── index.css                 # Global styles
├── index.html                # HTML template
├── index.tsx                 # App entry point
├── vite.config.ts            # Vite configuration
└── .env.local                # Environment variables
```

## 🛠️ Technologies Used

- **React 19** - UI framework
- **TypeScript** - Type safety
- **Vite** - Build tool
- **Tailwind CSS** - Styling
- **Google Gemini AI** - Voice analysis and generation
- **Lucide React** - Icons
- **Web Audio API** - Audio processing

## 🎨 Features in Detail

### Voice Profile Analysis
- Unique voice fingerprint generation
- Vocal trait identification
- Emotion range mapping
- Consistency scoring
- Recommended use case suggestions

### Production Studio
- Multi-section script editor
- Emotion and style controls
- Pitch and speed adjustment
- Multiple take generation
- Take comparison and selection
- Export capabilities

### Live Plugin Mode
- Real-time voice enhancement
- Noise reduction
- Auto-tone adjustment
- Live transcription
- Meeting insights extraction
- Teleprompter integration

### Multi-Language Support
- English, Spanish, French, German, Japanese
- Preserve emotional nuance in translation
- Maintain conversational tone

## 🔐 Privacy & Security

- All voice processing happens through secure API calls
- No voice data is stored on our servers
- Voice profiles are stored locally in your browser
- You maintain full control over your voice data

## 📝 API Configuration

The app uses the following Gemini models:
- `gemini-3-flash-preview` - Voice analysis and text generation
- `gemini-2.5-flash-preview-tts` - Text-to-speech generation

Make sure your API key has access to these models.

## 🐛 Troubleshooting

### API Key Issues
- Ensure your API key is correctly set in `.env.local`
- Verify your API key has access to Gemini models
- Check for any rate limiting or quota issues

### Audio Recording Issues
- Grant microphone permissions when prompted
- Check your browser's microphone settings
- Ensure you're using a modern browser (Chrome, Edge, Firefox)

### Build Issues
- Clear `node_modules` and reinstall: `rm -rf node_modules && npm install`
- Clear Vite cache: `rm -rf .vite`
- Ensure you're using Node.js v18 or higher

## 🚀 Deployment

### Build for Production
```bash
npm run build
```

### Preview Production Build
```bash
npm run preview
```

The built files will be in the `dist` directory, ready for deployment to any static hosting service.

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📄 License

This project is licensed under the MIT License.

## 🙏 Acknowledgments

- Built with [Google Gemini AI](https://ai.google.dev/)
- Icons by [Lucide](https://lucide.dev/)
- Fonts by [Google Fonts](https://fonts.google.com/)

## 📧 Contact

For questions or support, please open an issue on GitHub.

---

**Made with ❤️ by the VoxDirector AI Team**
