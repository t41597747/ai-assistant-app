# JARVIS AI Assistant - Deployment Guide

## 🚀 Quick Start (5 Minutes)

### Option 1: Deploy to Netlify (Recommended)

#### Step 1: Get Your API Key
1. Go to [Google AI Studio](https://makersuite.google.com/app/apikey)
2. Sign in with your Google account
3. Click "Create API Key"
4. Copy the API key (keep it safe!)

#### Step 2: Deploy to Netlify
1. Click this button: [![Deploy to Netlify](https://www.netlify.com/img/deploy/button.svg)](https://app.netlify.com/start)
2. Connect your GitHub account
3. Choose a repository name
4. Click "Save & Deploy"

#### Step 3: Configure Environment Variables
1. Go to your Netlify dashboard
2. Click on your site
3. Go to "Site settings" → "Environment variables"
4. Click "Add a variable"
5. Add:
   - **Key**: `GEMINI_API_KEY`
   - **Value**: Your API key from Step 1
6. Click "Save"

#### Step 4: Redeploy
1. Go to "Deploys" tab
2. Click "Trigger deploy" → "Deploy site"
3. Wait for deployment to complete (1-2 minutes)

#### Step 5: Test Your JARVIS
1. Click on your site URL (e.g., `your-site.netlify.app`)
2. Allow microphone permissions when prompted
3. Click "🎤 Activate Voice" and say "Hello JARVIS"
4. Enjoy your AI assistant!

---

## 🔧 Option 2: Manual Deployment

### Prerequisites
- Node.js 14+ installed
- Git installed
- Netlify account (free)
- Google Gemini API key

### Step-by-Step Instructions

#### 1. Clone/Download the Project
```bash
# If using Git
git clone <your-repo-url>
cd jarvis-assistant

# Or download and extract the ZIP file
```

#### 2. Install Dependencies
```bash
npm install
```

#### 3. Set Up Environment Variables
Create a `.env` file in the root directory:
```bash
cp .env.example .env
```

Edit `.env` and add your API key:
```
GEMINI_API_KEY=your_actual_api_key_here
```

#### 4. Test Locally
```bash
npm run dev
```

Open `http://localhost:8888` in your browser.

#### 5. Deploy to Netlify

**Option A: Using Netlify CLI**
```bash
# Install Netlify CLI globally
npm install -g netlify-cli

# Login to Netlify
netlify login

# Initialize site
netlify init

# Deploy
netlify deploy --prod
```

**Option B: Using Git + Netlify Dashboard**
1. Push your code to GitHub:
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git remote add origin <your-github-repo-url>
   git push -u origin main
   ```

2. Go to [Netlify Dashboard](https://app.netlify.com)
3. Click "Add new site" → "Import an existing project"
4. Choose GitHub and select your repository
5. Configure build settings:
   - **Build command**: (leave empty)
   - **Publish directory**: `.`
   - **Functions directory**: `netlify/functions`
6. Click "Deploy site"

#### 6. Add Environment Variables in Netlify
1. Go to Site settings → Environment variables
2. Add `GEMINI_API_KEY` with your API key
3. Save and redeploy

---

## 🌐 Option 3: Deploy to Other Platforms

### Vercel

1. Install Vercel CLI:
   ```bash
   npm install -g vercel
   ```

2. Create `vercel.json`:
   ```json
   {
     "functions": {
       "api/**/*.js": {
         "runtime": "nodejs18.x"
       }
     }
   }
   ```

3. Move functions:
   ```bash
   mkdir -p api
   mv netlify/functions/* api/
   ```

4. Deploy:
   ```bash
   vercel
   ```

5. Add environment variable in Vercel dashboard

### AWS Amplify

1. Push code to GitHub
2. Go to AWS Amplify Console
3. Connect repository
4. Configure build settings
5. Add environment variables
6. Deploy

### Cloudflare Pages

1. Push code to GitHub
2. Go to Cloudflare Pages
3. Create new project
4. Connect repository
5. Configure build
6. Add environment variables
7. Deploy

---

## 🔐 Security Best Practices

### API Key Management
- ✅ **DO**: Store API keys in environment variables
- ✅ **DO**: Use `.gitignore` to exclude `.env` files
- ✅ **DO**: Rotate API keys periodically
- ❌ **DON'T**: Commit API keys to Git
- ❌ **DON'T**: Share API keys publicly
- ❌ **DON'T**: Use API keys in client-side code

### Deployment Security
1. Enable HTTPS (automatic on Netlify)
2. Set up custom domain with SSL
3. Configure CORS properly
4. Monitor API usage
5. Set up rate limiting if needed

---

## 🐛 Troubleshooting

### Issue: "API key is not configured"
**Solution**: 
- Check environment variables in Netlify dashboard
- Ensure variable name is exactly `GEMINI_API_KEY`
- Redeploy after adding variables

### Issue: Voice recognition not working
**Solution**:
- Ensure site is served over HTTPS
- Check browser compatibility (use Chrome/Edge)
- Allow microphone permissions
- Check browser console for errors

### Issue: Images not generating
**Solution**:
- Verify Imagen API is enabled in Google Cloud
- Check API key has proper permissions
- Review content policy compliance
- Check Netlify function logs

### Issue: Functions timing out
**Solution**:
- Check Netlify function logs
- Verify API endpoints are correct
- Ensure API key is valid
- Check network connectivity

### Issue: Build fails
**Solution**:
- Verify all files are committed
- Check `netlify.toml` configuration
- Ensure functions directory is correct
- Review build logs for errors

---

## 📊 Monitoring & Analytics

### Netlify Analytics
1. Go to Site settings → Analytics
2. Enable Netlify Analytics (optional, paid)
3. View traffic, performance, and errors

### Function Logs
1. Go to Functions tab in Netlify
2. Click on a function
3. View recent invocations and logs
4. Debug errors and performance issues

### API Usage Monitoring
1. Go to [Google Cloud Console](https://console.cloud.google.com)
2. Navigate to APIs & Services → Dashboard
3. View Gemini API usage
4. Set up billing alerts

---

## 🎯 Performance Optimization

### CDN Configuration
- Netlify automatically uses CDN
- Static assets cached globally
- Functions run at edge locations

### Caching Strategy
```toml
# Add to netlify.toml
[[headers]]
  for = "/*"
  [headers.values]
    Cache-Control = "public, max-age=3600"

[[headers]]
  for = "/*.html"
  [headers.values]
    Cache-Control = "public, max-age=0, must-revalidate"
```

### Function Optimization
- Keep functions lightweight
- Use async/await properly
- Implement error handling
- Add timeout configurations

---

## 🔄 Continuous Deployment

### Automatic Deploys
1. Push to `main` branch
2. Netlify automatically builds and deploys
3. Preview deployments for pull requests
4. Rollback to previous versions if needed

### Deploy Contexts
```toml
# netlify.toml
[context.production]
  environment = { NODE_ENV = "production" }

[context.deploy-preview]
  environment = { NODE_ENV = "preview" }

[context.branch-deploy]
  environment = { NODE_ENV = "development" }
```

---

## 📱 Custom Domain Setup

### Add Custom Domain
1. Go to Domain settings in Netlify
2. Click "Add custom domain"
3. Enter your domain name
4. Follow DNS configuration instructions
5. Wait for SSL certificate (automatic)

### DNS Configuration
**Option A: Netlify DNS (Recommended)**
- Point nameservers to Netlify
- Automatic SSL and CDN

**Option B: External DNS**
- Add A record: `104.198.14.52`
- Add CNAME: `your-site.netlify.app`

---

## 🚦 Health Checks

### Test Endpoints
```bash
# Test ask-question function
curl -X POST https://your-site.netlify.app/.netlify/functions/ask-question \
  -H "Content-Type: application/json" \
  -d '{"question":"Hello"}'

# Test generate-image function
curl -X POST https://your-site.netlify.app/.netlify/functions/generate-image \
  -H "Content-Type: application/json" \
  -d '{"prompt":"a cat"}'
```

### Monitoring Script
```javascript
// monitor.js
const fetch = require('node-fetch');

async function healthCheck() {
  try {
    const response = await fetch('https://your-site.netlify.app');
    console.log('Status:', response.status);
  } catch (error) {
    console.error('Health check failed:', error);
  }
}

setInterval(healthCheck, 300000); // Every 5 minutes
```

---

## 📚 Additional Resources

### Documentation
- [Netlify Functions Docs](https://docs.netlify.com/functions/overview/)
- [Google Gemini API Docs](https://ai.google.dev/docs)
- [Web Speech API Docs](https://developer.mozilla.org/en-US/docs/Web/API/Web_Speech_API)

### Support
- [Netlify Community](https://answers.netlify.com/)
- [Google AI Forum](https://discuss.ai.google.dev/)
- [GitHub Issues](https://github.com/your-repo/issues)

### Updates
- Check for new Gemini models
- Update dependencies regularly
- Monitor security advisories
- Review Netlify changelog

---

## ✅ Deployment Checklist

- [ ] API key obtained from Google AI Studio
- [ ] Code pushed to Git repository
- [ ] Netlify site created and connected
- [ ] Environment variables configured
- [ ] Site deployed successfully
- [ ] HTTPS enabled (automatic)
- [ ] Voice recognition tested
- [ ] Image generation tested
- [ ] Chat functionality verified
- [ ] Mobile responsiveness checked
- [ ] Custom domain configured (optional)
- [ ] Analytics enabled (optional)
- [ ] Monitoring set up
- [ ] Documentation reviewed

---

**Congratulations! Your JARVIS AI Assistant is now live! 🎉**

For support, open an issue on GitHub or contact the development team.
