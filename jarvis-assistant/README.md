# JARVIS - AI Assistant

A sophisticated AI assistant inspired by Tony Stark's JARVIS, featuring voice interaction, image generation, and intelligent conversation capabilities.

## Features

### 🎤 Voice Interaction
- **Speech Recognition**: Activate voice commands with a single click
- **Text-to-Speech**: JARVIS responds with natural voice synthesis
- **Real-time Voice Visualization**: Animated voice bars during listening

### 🤖 AI Capabilities
- **Intelligent Conversations**: Powered by Google's Gemini AI
- **Context Awareness**: Maintains conversation history
- **Personality**: Responds in JARVIS's sophisticated British manner

### 🎨 Image Generation
- **AI Image Creation**: Generate images from text descriptions
- **Instant Display**: Images appear directly in the chat interface

### ⚡ Quick Commands
- **Time & Date**: Get current time and date instantly
- **Calculator**: Perform mathematical calculations
- **Jokes**: Entertainment on demand
- **Custom Commands**: Extensible command system

### 🎯 User Interface
- **Futuristic Design**: Cyberpunk-inspired UI with neon effects
- **Animated Orb**: Visual feedback for system status
- **Glass Morphism**: Modern, translucent card designs
- **Responsive Layout**: Works on desktop and mobile devices
- **Dark Theme**: Easy on the eyes with cyan/blue color scheme

## Setup Instructions

### Prerequisites
- Node.js (v14 or higher)
- A Google Gemini API key

### Local Development

1. **Clone or download this project**

2. **Install Netlify CLI** (for local testing):
   ```bash
   npm install -g netlify-cli
   ```

3. **Set up environment variables**:
   Create a `.env` file in the root directory:
   ```
   GEMINI_API_KEY=your_gemini_api_key_here
   ```

4. **Run locally**:
   ```bash
   netlify dev
   ```

5. **Open in browser**:
   Navigate to `http://localhost:8888`

### Deployment to Netlify

1. **Push to GitHub** (or GitLab/Bitbucket)

2. **Connect to Netlify**:
   - Go to [Netlify](https://netlify.com)
   - Click "Add new site" → "Import an existing project"
   - Connect your repository

3. **Configure Build Settings**:
   - Build command: (leave empty)
   - Publish directory: `.`
   - Functions directory: `netlify/functions`

4. **Set Environment Variables**:
   - Go to Site settings → Environment variables
   - Add `GEMINI_API_KEY` with your API key

5. **Deploy**:
   - Click "Deploy site"
   - Your JARVIS assistant will be live!

## Usage Guide

### Voice Commands
1. Click the "🎤 Activate Voice" button
2. Speak your command clearly
3. JARVIS will process and respond

### Text Commands
- Type in the input field at the bottom
- Press Enter or click "Send"

### Quick Commands
- Click any quick command button for instant actions
- Examples:
  - "What time is it?"
  - "Tell me a joke"
  - "Calculate 156 * 89"
  - "Generate an image of a futuristic city"

### Image Generation
- Say or type: "Generate image of [description]"
- Example: "Generate image of a cyberpunk cityscape at night"

### Voice Toggle
- Click "🔊 Voice On/Off" to enable/disable voice responses
- Useful in quiet environments

## Browser Compatibility

### Full Support (Voice + All Features)
- Google Chrome (recommended)
- Microsoft Edge
- Safari (macOS/iOS)
- Opera

### Limited Support (No Voice Recognition)
- Firefox (text-to-speech works, but no speech recognition)
- Older browsers

## Technical Stack

- **Frontend**: HTML5, CSS3, JavaScript (Vanilla)
- **Styling**: Tailwind CSS
- **Fonts**: Orbitron, Rajdhani (Google Fonts)
- **AI Backend**: Google Gemini API
- **Image Generation**: Google Imagen API
- **Hosting**: Netlify (serverless functions)
- **Voice**: Web Speech API (SpeechRecognition, SpeechSynthesis)

## API Endpoints

### `/netlify/functions/ask-question`
- **Method**: POST
- **Body**: `{ "question": "your question here" }`
- **Response**: `{ "answer": "AI response" }`

### `/netlify/functions/generate-image`
- **Method**: POST
- **Body**: `{ "prompt": "image description" }`
- **Response**: `{ "imageUrl": "data:image/png;base64,..." }`

## Customization

### Changing JARVIS Personality
Edit the system prompt in `netlify/functions/ask-question.js`:
```javascript
text: `You are JARVIS... [customize here]`
```

### Adding New Quick Commands
Add buttons in the HTML:
```html
<button class="feature-card" onclick="quickCommand('Your command')">
    🎯 Your Command
</button>
```

### Styling
Modify the CSS in the `<style>` section of `index.html`:
- Colors: Change `#00d9ff` (cyan) to your preferred color
- Animations: Adjust keyframes and timing
- Layout: Modify Tailwind classes

## Troubleshooting

### Voice Recognition Not Working
- Ensure you're using Chrome, Edge, or Safari
- Check microphone permissions in browser settings
- Try HTTPS (required for speech recognition)

### API Errors
- Verify your `GEMINI_API_KEY` is correct
- Check API quota limits
- Review Netlify function logs

### Images Not Generating
- Ensure Imagen API is enabled in your Google Cloud project
- Check API key permissions
- Verify prompt doesn't violate content policies

## Security Notes

- API keys are stored securely in Netlify environment variables
- Never commit `.env` files to version control
- Functions run server-side to protect API keys
- CORS is handled automatically by Netlify

## Future Enhancements

- [ ] Multi-language support
- [ ] Weather integration
- [ ] Calendar and reminders
- [ ] Smart home control
- [ ] File upload and analysis
- [ ] Code execution sandbox
- [ ] Custom wake word detection
- [ ] Mobile app version

## Credits

Inspired by JARVIS from Marvel's Iron Man franchise.
Built with modern web technologies and AI capabilities.

## License

MIT License - Feel free to use and modify for your projects!

---

**"Sometimes you gotta run before you can walk."** - Tony Stark
