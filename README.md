# NeuroScope AI - Alzheimer's Disease Assessment System

NeuroScope AI is an advanced multimodal web application that uses artificial intelligence to assess Alzheimer's disease through analysis of MRI brain scans and handwriting samples. Powered by Google Gemini 2.5 Flash, it provides comprehensive severity classification and clinical recommendations.

## 🧠 Features

- **Multimodal Analysis**: Combines MRI neuroimaging and handwriting motor-cognitive assessment
- **Severity Classification**: 5-level diagnosis (No Alzheimer's, Very Mild, Mild, Moderate, Severe)
- **Detailed Findings**: 
  - MRI: Hippocampal atrophy, ventricular dilation, cortical thinning, white matter lesions
  - Handwriting: Micrographia, tremors, spatial inconsistency, pressure variation
- **PDF & Text Reports**: Professional clinical reports with all findings and recommendations
- **Medical-Grade UI**: Beautiful, responsive design optimized for clinical workflows
- **Secure API**: Gemini API key never exposed to client (serverless proxy)

## 🚀 Tech Stack

- **Frontend**: React 19 + TypeScript + Vite
- **Styling**: Tailwind CSS with custom neuro/medical theme
- **AI Model**: Google Gemini 2.5 Flash (multimodal vision + text)
- **Deployment**: Vercel (with serverless functions)
- **Reports**: jsPDF for PDF generation

## 📋 Prerequisites

- Node.js 18+ and npm
- Google Gemini API key ([Get one here](https://makersuite.google.com/app/apikey))
- Vercel account (free tier works)

## 🛠️ Local Development Setup

### 1. Clone and Install

```bash
cd C:\freelance\alzheimer-detection
npm install
```

### 2. Environment Configuration

The `.env.local` file is already created with the API key. For production deployment, you'll need to set the environment variable in Vercel Dashboard (see deployment section below).

**Create `.env.local` file:**
```
GEMINI_API_KEY=your_gemini_api_key_here
```

Get your API key from: https://makersuite.google.com/app/apikey

### 3. Run Development Server

```bash
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

### 4. Build for Production

```bash
npm run build
npm run preview  # Preview production build locally
```

## 🌐 Deployment to Vercel

### Option 1: Using Vercel MCP (Automated)

The deployment can be triggered programmatically using Vercel's MCP integration.

### Option 2: Manual Deployment via Vercel CLI

1. **Install Vercel CLI**:
```bash
npm install -g vercel
```

2. **Login to Vercel**:
```bash
vercel login
```

3. **Deploy**:
```bash
vercel
```

Follow the prompts:
- Set up and deploy? **Y**
- Which scope? Select your account
- Link to existing project? **N**
- Project name? `neuroscope-ai` (or your choice)
- Directory? `./` (press Enter)
- Override settings? **N**

4. **Set Environment Variable in Vercel Dashboard**:
   - Go to your project in [Vercel Dashboard](https://vercel.com/dashboard)
   - Settings → Environment Variables
   - Add: `GEMINI_API_KEY` = `your_gemini_api_key_here`
   - Environment: Production, Preview, Development (select all)
   - Save

5. **Redeploy** (to apply environment variables):
```bash
vercel --prod
```

Your app will be live at: `https://neuroscope-ai.vercel.app` (or your custom domain)

### Option 3: Git Integration (Recommended for Continuous Deployment)

1. **Push to GitHub**:
```bash
git init
git add .
git commit -m "Initial commit: NeuroScope AI"
git branch -M main
git remote add origin https://github.com/yourusername/neuroscope-ai.git
git push -u origin main
```

2. **Connect to Vercel**:
   - Go to [Vercel Dashboard](https://vercel.com/new)
   - Import your GitHub repository
   - Configure:
     - Framework Preset: **Vite**
     - Root Directory: `./`
     - Build Command: `npm run build`
     - Output Directory: `dist`
   - Add Environment Variable: `GEMINI_API_KEY`
   - Deploy

Now every push to `main` will automatically deploy!

## 🧪 Testing

### Sample Test Workflow

1. **Fill Patient Form**:
   - Name: John Doe
   - Age: 68
   - Gender: Male
   - Patient ID: PT-2025-001
   - Referring Doctor: Dr. Jane Smith

2. **Upload Images**:
   - MRI: Brain scan showing hippocampus (use T1-weighted or FLAIR sequences)
   - Handwriting: Clear photo of handwritten text

3. **Add Clinical Notes** (optional):
   - "Patient reports memory issues for 6 months; family history of Alzheimer's"

4. **Run Analysis**:
   - Click "Run AI Analysis"
   - Wait 15-30 seconds for results

5. **Review Results**:
   - Check diagnosis severity and confidence
   - Review MRI and handwriting findings
   - Read recommendations
   - Download PDF/Text report

## 📱 Mobile Responsive Design

The app is fully optimized for:
- Desktop (1920px+)
- Laptop (1280px - 1920px)
- Tablet (768px - 1280px)
- Mobile (320px - 768px)

All components adapt gracefully with touch-friendly interactions.

## 🔒 Security Features

- ✅ API key stored server-side only (never exposed to client)
- ✅ Environment variables managed securely in Vercel
- ✅ HTTPS enforced in production
- ✅ CORS properly configured
- ✅ No patient data stored (HIPAA-friendly architecture)

## 📊 System Prompts & Medical Accuracy

The AI is guided by a comprehensive medical prompt that includes:

- **MRI Analysis Criteria**: Hippocampal volume thresholds, Braak staging references
- **Handwriting Markers**: Micrographia patterns, motor control indicators
- **Severity Guidelines**: Evidence-based classification thresholds
- **Medical Ethics**: Conservative diagnosis approach, mandatory disclaimers

## 🎨 UI Design Philosophy

- **Neuro Theme**: Blue gradient (#0ea5e9) representing cognitive clarity
- **Glass Morphism**: Modern, clean aesthetic with backdrop blur
- **Medical Professionalism**: Serious tone befitting clinical use
- **Accessibility**: WCAG 2.1 AA compliant colors and contrast

## 📄 License

Private project for client engagement. Do not distribute without authorization.

## 🤝 Support

For issues or questions:
- Client: Contact project manager
- Developer: Review code documentation in `/src` folders

## 🚨 Important Medical Disclaimer

**This application is for educational and research purposes only.**

- NOT approved for clinical diagnostic use
- NOT a substitute for professional medical diagnosis
- Requires validation by board-certified neurologist/radiologist
- Should be used alongside standard cognitive tests (MMSE, MoCA)
- All AI-generated findings must be clinically correlated

---

**Built with ❤️ using React, TypeScript, Tailwind CSS, and Google Gemini AI**
