# 🚀 Quick Start Guide - VoxDirector AI

Get up and running with VoxDirector AI in under 5 minutes!

## ⚡ Prerequisites

- **Node.js** v18+ ([Download](https://nodejs.org/))
- **Gemini API Key** ([Get one free](https://aistudio.google.com/app/apikey))

## 📦 Installation

### Option 1: Automated Setup (Recommended)

```bash
# 1. Clone the repository
git clone https://github.com/Saadia-Asghar/VoxDirector-AI.git
cd VoxDirector-AI

# 2. Run the setup script
npm run setup

# 3. Start the app
npm run dev
```

The setup script will:
- ✅ Prompt you for your Gemini API key
- ✅ Install all dependencies
- ✅ Configure your environment
- ✅ Verify everything is ready

### Option 2: Manual Setup

```bash
# 1. Clone the repository
git clone https://github.com/Saadia-Asghar/VoxDirector-AI.git
cd VoxDirector-AI

# 2. Install dependencies
npm install

# 3. Configure API key
# Copy .env.local.example to .env.local
copy .env.local.example .env.local

# Edit .env.local and add your API key:
# GEMINI_API_KEY=your_actual_api_key_here

# 4. Start the development server
npm run dev
```

## 🎯 First Steps

1. **Open your browser** → `http://localhost:3000`

2. **Click "Get Started"** on the landing page

3. **Record 5 voice samples** following the prompts:
   - Narrative tone
   - High excitement
   - Question pattern
   - Calm/soothing
   - Fast pacing

4. **Wait for AI analysis** (takes ~5 seconds)

5. **Start creating!** Use the Production Studio to generate AI voice content

## 🎨 Features to Try

### 1. Production Studio
- Write or paste your script
- Choose emotion and style
- Adjust pitch and speed
- Generate multiple takes
- Compare and select the best one

### 2. Live Plugin Mode
- Enable real-time voice enhancement
- Use the teleprompter
- Get live transcription
- Extract meeting insights

### 3. Multi-Language
- Translate your script
- Generate in different languages
- Maintain emotional tone

### 4. Voice Direction
- Get AI-powered delivery suggestions
- Improve your narration quality
- Learn professional techniques

## 🔧 Troubleshooting

### "API Key Invalid" Error
- Verify your API key is correct in `.env.local`
- Ensure no extra spaces or quotes
- Get a new key from [Google AI Studio](https://aistudio.google.com/app/apikey)

### Microphone Not Working
- Grant microphone permissions in your browser
- Check browser settings
- Try a different browser (Chrome recommended)

### Build Errors
```bash
# Clean and reinstall
npm run clean
npm install
npm run dev
```

### Port Already in Use
```bash
# The app uses port 3000 by default
# Kill the process or change the port in vite.config.ts
```

## 📱 Browser Compatibility

✅ **Recommended**: Chrome, Edge, Brave  
✅ **Supported**: Firefox, Safari  
❌ **Not Supported**: Internet Explorer

## 🎓 Learning Resources

- **Video Tutorial**: [Coming Soon]
- **Documentation**: See [README.md](README.md)
- **Deployment Guide**: See [DEPLOYMENT.md](DEPLOYMENT.md)
- **Contributing**: See [CONTRIBUTING.md](CONTRIBUTING.md)

## 💡 Tips for Best Results

### Voice Recording
- Use a quiet environment
- Speak clearly and naturally
- Maintain consistent distance from mic
- Record all 5 prompts in one session

### Script Generation
- Be specific with emotions
- Adjust pitch/speed for variety
- Generate multiple takes
- Preview before exporting

### Live Plugin Mode
- Use good quality microphone
- Enable noise reduction
- Test settings before important calls
- Keep teleprompter text concise

## 🆘 Need Help?

- **Issues**: [GitHub Issues](https://github.com/Saadia-Asghar/VoxDirector-AI/issues)
- **Discussions**: [GitHub Discussions](https://github.com/Saadia-Asghar/VoxDirector-AI/discussions)
- **Email**: [Coming Soon]

## 🎉 What's Next?

1. ⭐ **Star the repo** if you find it useful
2. 🐛 **Report bugs** to help us improve
3. 💡 **Suggest features** you'd like to see
4. 🤝 **Contribute** to the project

---

**Ready to create amazing voice content? Let's go! 🎙️**

```bash
npm run dev
```

Visit: `http://localhost:3000`
