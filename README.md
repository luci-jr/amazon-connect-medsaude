<p align="center">
  <a href="README.md"><img src="https://img.shields.io/badge/LANG-ENGLISH-0969DA?style=for-the-badge&logo=googletranslate&logoColor=white" alt="English" /></a>
  &nbsp;
  <a href="README.pt-BR.md"><img src="https://img.shields.io/badge/LANG-PORTUGU%C3%8AS%20(BR)-24292F?style=for-the-badge&logo=googletranslate&logoColor=white" alt="Português (BR)" /></a>
</p>

# 🏥 Med+Saúde — Beneficiary Portal & Omnichannel Medical Guide

## 🎓 Team Project • Amazon Connect Program by Escola da Nuvem (Squad Group 6)

![Amazon Connect](https://img.shields.io/badge/AWS-Amazon%20Connect-232F3E?style=for-the-badge&logo=amazon-aws&logoColor=FF9900)
![Amazon Lex V2](https://img.shields.io/badge/AWS-Amazon%20Lex%20V2-232F3E?style=for-the-badge&logo=amazon-aws&logoColor=FF9900)
![Amazon S3](https://img.shields.io/badge/AWS-Amazon%20S3-232F3E?style=for-the-badge&logo=amazon-s3&logoColor=FF9900)
![Amazon CloudFront](https://img.shields.io/badge/AWS-CloudFront-232F3E?style=for-the-badge&logo=amazon-aws&logoColor=FF9900)
![Web Stack](https://img.shields.io/badge/Frontend-Vanilla%20JS%20%7C%20CSS3%20%7C%20HTML5-0284c7?style=for-the-badge&logo=javascript&logoColor=white)
![Live Demo](https://img.shields.io/badge/Live%20Demo-GitHub%20Pages-2563eb?style=for-the-badge&logo=githubpages&logoColor=white)
![License](https://img.shields.io/badge/License-MIT-10b981?style=for-the-badge)

> 🌐 **Access the Live Demo on GitHub Pages:** [https://luci-jr.github.io/amazon-connect-medsaude/](https://luci-jr.github.io/amazon-connect-medsaude/)

---

## 📌 About the Project & Architectural Scope Note

> **⚠️ Project Technical Scope:**  
> The core product built by **Squad Group 6** is the **Omnichannel Contact Center and Intelligent Agent on AWS (Amazon Connect + Lex V2 + Q in Connect + S3)**.  
> This web portal was conceived and built end-to-end by **Lucivaldo Junior** based strictly on the requirements of the official **Case 1 document (`ca_1` - `Case_1_Guia_Medico_Chat_Online.pdf`)** from **Escola da Nuvem**. It acts as an **executive showcase**, a patient-journey simulator, and a unified technical documentation hub across all 4 workstreams.

The application brings **Med+Saúde Case 1** to life, simulating a complete beneficiary support journey in real time with security controls aligned with **Brazil's LGPD data protection law**:

- 🩺 **Interactive Medical Guide:** Fast lookup of accredited clinical specialists by specialty, city (highlighting Curitiba/PR), and nationwide network with real-time filters.
- 🤖 **Iara Conversational Assistant:** Chatbot with NLU conversational intelligence integrated into **Amazon Lex V2** flows (bot `bot-G6`, alias `prod`) and instant protocol numbers compliant with **ANS RN 623**.
- 📞 **Intelligent Voice Channel:** Cloud telephony with continuous speech recognition (ASR) and natural language designed for seniors without rigid menus — targeting a reduction in AHT from 14 to 3 minutes (estimated goal).
- 📚 **Amazon Q in Connect Knowledge Base:** Document RAG search engine reading directly from the consolidated Markdown file stored in S3, avoiding duplication.
- 🛡️ **Governance & LGPD Compliance:** Encryption at rest with **AWS KMS (AES-256)**, encryption in transit with **TLS 1.2+**, sensitive-data masking across Contact Flows and CloudWatch logs, and IAM Least Privilege policies.
- 🔄 **Human Handoff to Tier-1 Agent:** Call and chat escalation to the unified `AgenteN1` queue preserving 100% of historical context (aligned with Brazil's SAC Decree No. 13.135/2026 and LGPD).

---

## 🏛️ Omnichannel Solution Architecture

```text
+-----------------------------------------------------------------------------------+
|                       BENEFICIARY (MED+SAÚDE PORTAL)                              |
|       [Medical Guide]     [Plans & Coverage]         [Accessibility A-/A+]        |
+-----------------------------------------------------------------------------------+
                  |                                                   |
           (Iara Web Chat)                                     (Phone Voice Channel)
                  |                                                   |
                  v                                                   v
+-----------------------------------------------------------------------------------+
|                           AMAZON CONNECT (CONTACT CENTER)                         |
|   - Dynamic Contact Flows                         - Single Queue: AgenteN1        |
|   - Neural TTS (Amazon Polly - Camila)            - Context-Preserving Handoff    |
|   - Short Protocol ANS RN 623 (#20261102-4571)    - Priority 1 (Emergency / SAMU) |
+-----------------------------------------------------------------------------------+
                  |                                                   |
          (NLU Understanding)                                 (Direct RAG Search)
                  |                                                   |
                  v                                                   v
+-------------------------------+                   +-------------------------------+
|    AMAZON LEX V2 (bot-G6)     |                   |       AMAZON Q IN CONNECT     |
| 1. ConsultarEspecialidade     |                   |  - Direct S3 indexing         |
| 2. BuscarPorLocalidade        |                   |  - Single Markdown base (.md) |
| 3. AgendarConsulta            |                   |  - Curitiba-PR specialists    |
| 4. FalarComAtendente          |                   +---------------+---------------+
| 5. SinaisDeUrgencia           |                                   |
| 6. OutrosAssuntos             |                                   v
| 7. DespedidaEncerramento      |                   +-------------------------------+
| 8. FallbackIntent             |                   |       AMAZON S3 BUCKET        |
+-------------------------------+                   | g6-medsaude-guia-medico-dados |
                                                    +-------------------------------+
```

---

## ✨ Engineering & Accessibility Highlights

- 🎨 **Modern Medical Design System:** High-density visual interface featuring glassmorphism, refined typography, and subtle micro-animations.
- 🌓 **Dynamic Theme (Dark & Light Mode):** Smart switcher with preference persistence in `localStorage` and eye-strain-friendly contrast.
- 🔠 **Typographic Accessibility (A- / A / A+):** Dynamic root font-scale control (`html`) with a reset button (`A`) back to the default size (16px / 100%).
- 📱 **Mobile-First & PWA Ready:** Adaptive navigation with a tactile native-style bottom tab bar and home-screen installability.
- 🪟 **Ergonomic Modals & Dialogs:** Smoothly rounded corners (`border-radius: 20px`), depth shadows, and quick dismissal.

---

## 👥 Squad Members (Group 6 — Escola da Nuvem)

The project was planned and executed collaboratively across 4 workstreams managed via **Trello**:

| Member | Workstream (Trello) | Case Responsibilities & Ownership | Links & Portfolio |
| :--- | :--- | :--- | :--- |
| **Daniel Villegas** | 🔵 **Track A — Connect Flows** | Amazon Connect entry points for Voice and Chat, senior-friendly voice architecture (no rigid menus), and escalation to N1. | [![LinkedIn](https://img.shields.io/badge/LinkedIn-0A66C2?style=flat&logo=linkedin&logoColor=white)](https://www.linkedin.com/in/danielvillegas63/) |
| **Rebeca Espinoza Alves** | 🔵 **Track A — Connect Flows** | Online chat Contact Flows, preservation of context attributes on the agent screen, and routing to the unified `AgenteN1` queue. | [![LinkedIn](https://img.shields.io/badge/LinkedIn-0A66C2?style=flat&logo=linkedin&logoColor=white)](https://www.linkedin.com) |
| **Jessie V** | 🟣 **Track B — Lex Bot** | Agile squad governance, Lex V2 bot versioning (`bot-G6`, alias `prod`), specification of the 8 intents, ASR, and custom vocabulary. | [![LinkedIn](https://img.shields.io/badge/LinkedIn-0A66C2?style=flat&logo=linkedin&logoColor=white)](https://www.linkedin.com/in/jessieviana/) |
| **Ana Paula Tavares Lopes** | 🟣 **Track B — Lex Bot** | Natural-language utterance mapping, calibration of Specialty and Location slots, and Iara assistant prompts. | [![LinkedIn](https://img.shields.io/badge/LinkedIn-0A66C2?style=flat&logo=linkedin&logoColor=white)](https://www.linkedin.com) |
| **Lucivaldo Junior** | 🟠 **Track C — Data & Knowledge** | S3 bucket provisioning, single `.md` knowledge base governance for Amazon Q in Connect, data engineering, and the Med+Saúde portal. | [![LinkedIn](https://img.shields.io/badge/LinkedIn-0A66C2?style=flat&logo=linkedin&logoColor=white)](https://www.linkedin.com/in/lucivaldojr/) [![Portfolio](https://img.shields.io/badge/Portfolio-0284c7?style=flat&logo=google-chrome&logoColor=white)](https://portifolio.lucivaldo.cloud/) [![GitHub](https://img.shields.io/badge/GitHub-181717?style=flat&logo=github&logoColor=white)](https://github.com/luci-jr) |
| **Felipe Henrique Souza** | 🟠 **Track C — Data & Knowledge** | Simulated specialist data modeling (Curitiba-PR), Amazon Q in Connect Knowledge Base integration, and RAG indexing. | [![LinkedIn](https://img.shields.io/badge/LinkedIn-0A66C2?style=flat&logo=linkedin&logoColor=white)](https://www.linkedin.com) |
| **Elizabeth Silva do Nascimento** | 🟢 **Track D — Metrics & QA** | Amazon Connect dashboard setup for AHT and volume, containment tracking, and test script covering all 3 scenarios. | [![LinkedIn](https://img.shields.io/badge/LinkedIn-0A66C2?style=flat&logo=linkedin&logoColor=white)](https://www.linkedin.com) |
| **Camila Landy Fernandes** | 🟢 **Track D — QA & Presentation** | End-to-end validation of test scenarios (Chat, Voice, and N1 Handoff), acceptance criteria compliance, slide deck, and pitch. | [![LinkedIn](https://img.shields.io/badge/LinkedIn-0A66C2?style=flat&logo=linkedin&logoColor=white)](https://www.linkedin.com) |

---

## 📂 Repository Structure

```text
Med+Saude/
├── package.json               # Project dependencies and npm scripts
├── server.js                  # Local Node.js / Express server
├── build.js                   # Automation pipeline (src/ -> public/)
├── README.md                  # Executive documentation (EN)
├── README.pt-BR.md            # Executive documentation (PT-BR)
│
├── src/                       # APPLICATION SOURCE CODE
│   ├── index.html             # SPA structure with all tabs and modals
│   ├── styles.css             # Stylesheet, dark/light themes, and tokens
│   ├── main.js                # Application bootstrap
│   └── assets/
│       ├── data/              # Knowledge bases (CSV, JSON, and MD)
│       ├── js/                # Medical Guide logic, accessibility, i18n, and chat
│       └── images/            # Photos, team avatars, and visual assets
│
└── public/                    # COMPILED BUNDLE (Ready for S3 & GitHub Pages)
    ├── index.html
    ├── css/style.css
    ├── js/
    └── images/
```

---

## 🚀 Running Locally & Deployment

### Prerequisites

- [Node.js](https://nodejs.org/) 18 or higher
- `npm` package manager
- Git installed and configured

### Running Locally

```bash
# 1. Clone or navigate to the repository folder
cd "Med+Saude"

# 2. Install project dependencies
npm install

# 3. Compile assets into the distribution folder (public/)
npm run build

# 4. Start the local development server
npm run dev

# 5. Open in your browser:
# http://localhost:3000
```

### 🌐 Deploying to GitHub Pages

The project includes continuous build and deploy automation via `package.json`:

```bash
# Build and publish automatically to the gh-pages branch
npm run deploy
```

> **How it works:** `npm run deploy` runs `node build.js` (syncing `src/` into `public/`) and then executes `git push origin $(git subtree split --prefix public main):gh-pages --force`, keeping the live GitHub Pages site up to date.

---

## ☁️ Static Hosting on Amazon S3 & CloudFront

Because the portal is 100% static (JAMstack), it can be deployed to **Amazon S3** in under 2 minutes:

1. Run the build:

   ```bash
   npm run build
   ```

2. Create an **Amazon S3** bucket and enable **Static website hosting** with `index.html` as the index document.
3. Sync the `public/` folder directly to the bucket root using the AWS CLI:

   ```bash
   aws s3 sync ./public s3://your-medsaude-bucket --delete
   ```

4. *(Recommended)* Place an **Amazon CloudFront** distribution with an ACM SSL certificate in front for global edge delivery and native HTTPS.

---

## 🧠 Amazon Lex V2 Intent Matrix

| Intent | Example Beneficiary Utterance | Mapped Slots | Orchestrated Action |
| :--- | :--- | :--- | :--- |
| `ConsultarEspecialidade` | *"I'd like to see a cardiologist in Belém"* | `{Especialidade}`, `{Cidade}` | Filters doctors in S3 and displays interactive cards |
| `BuscarPorLocalidade` | *"Accredited clinics in Ananindeua"* | `{Cidade}`, `{Bairro}` | Lists urgent-care and clinic addresses |
| `AgendarConsulta` | *"Book an appointment with Dr. Carlos Mendes"* | `{MedicoId}`, `{Data}`, `{Hora}` | Opens the booking modal and issues a protocol |
| `AmazonQ_KnowledgeSearch` | *"What is the waiting period for high-complexity exams?"* | `{TermoBusca}` | Queries the knowledge base with generative AI |
| `TransbordoAgenteN1` | *"I need to speak with a human agent"* | `{MotivoTransbordo}` | Transfers to the queue while preserving chat history |

---

&copy; 2026 **Med+Saúde** • Team Project — Amazon Connect Program (Escola da Nuvem • Group 6)  
Developed by | [**Lucivaldo Junior • Software Engineer**](https://portifolio.lucivaldo.cloud/)
