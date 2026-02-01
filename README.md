# 🧾 AI Financial Auditor - Intelligent Invoice Processing

![Next.js](https://img.shields.io/badge/Next.js-14-black?style=for-the-badge&logo=next.js&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-5.0-blue?style=for-the-badge&logo=typescript&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-3.0-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)
![Hostinger](https://img.shields.io/badge/Deployed%20on-Hostinger-673DE6?style=for-the-badge&logo=hostinger&logoColor=white)

Frontend application for the **AI Financial Auditor**, a system designed to automate invoice validation using Multimodal AI and rigorous mathematical verification.

🔗 **Live Demo:** [https://auditor.gejsolutions.com](https://auditor.gejsolutions.com)
🔗 **Backend Logic Repo:** [Link to your Backend/Python Repo](https://github.com/GaLoF2002/invoice_parser_backend)

---

## 🏗️ System Architecture

This frontend acts as the secure entry point for the auditing pipeline. It handles file uploads, connects to the orchestration layer (n8n), and renders the AI analysis results.

![Architecture Workflow](<img width="2021" height="1002" alt="image" src="https://github.com/user-attachments/assets/fa2a09ca-340a-4eba-88f3-a340f27ea9f8" />
)

### The Tech Stack
* **Frontend:** Next.js 14 (App Router), TypeScript, Tailwind CSS, Lucide React.
* **Orchestration:** n8n (Self-hosted workflow).
* **AI Engine:** Google Gemini 1.5 Flash (Vision & OCR).
* **Validation Logic:** Python Microservice (Tax math verification).
* **Infrastructure:** Static Export (`output: 'export'`) hosted on Hostinger.

---

## 🛠️ Development Journey: From Concept to Production

This project was built to solve the problem of manual invoice data entry and validation errors. Here is the engineering process:

### Phase 1: Backend & Logic Design
1.  **AI Integration:** Leveraged **Google Gemini 1.5 Flash** to perform OCR and semantic extraction from images/PDFs.
2.  **Math Verification:** Created a **Python** script to perform reverse-tax calculation (validating if `Total / 1.15` matches the extracted Subtotal). This prevents "AI hallucinations" regarding numbers.
3.  **Orchestration:** Wired everything together in **n8n**, creating a pipeline with error handling (`Try/Catch`) and branching logic (`If` nodes) for valid/invalid documents.

### Phase 2: Frontend Development (This Repo)
1.  **UI/UX:** Built a clean, responsive interface using **Next.js 14** and **Tailwind CSS**.
2.  **State Management:** Implemented React hooks to handle upload states (`Uploading`, `Analyzing`, `Success`, `Error`) giving real-time feedback to the user.
3.  **API Integration:** Connected the frontend to the n8n Webhook using `axios`, sending `FormData` securely.

### Phase 3: Security & Deployment
1.  **CORS Protection:** Configured the n8n webhook to strictly accept requests only from `auditor.gejsolutions.com`, blocking unauthorized external access.
2.  **Static Build:** Optimized the Next.js build using `output: 'export'` in `next.config.ts` to generate static HTML/CSS/JS assets.
3.  **Production:** Deployed the static build to a dedicated sub-domain on **Hostinger**, secured with SSL/HTTPS.

---

## 🚀 Features

* **Drag & Drop Interface:** Intuitive file upload area.
* **Real-time Analysis:** Visual indicators while the AI processes the document.
* **Smart Validation:**
    * ✅ Extracts Provider Name, RUC, Date, and Invoice Number.
    * ✅ Displays calculated Subtotal and VAT based on local tax laws.
    * ✅ Flags inconsistencies between the image data and mathematical logic.
* **Responsive Design:** Fully functional on mobile and desktop.

---

## 💻 Getting Started (Local Development)

If you want to run this frontend locally:

1.  **Clone the repository:**
    ```bash
    git clone [https://github.com/GaLoF2002/ai-financial-auditor-front.git](https://github.com/GaLoF2002/ai-financial-auditor-front.git)
    cd ai-financial-auditor-front
    ```

2.  **Install dependencies:**
    ```bash
    npm install
    ```

3.  **Run the development server:**
    ```bash
    npm run dev
    ```

4.  Open [http://localhost:3000](http://localhost:3000) with your browser.

---

## 👨‍💻 Author

**Galo F.**
*Full Stack Developer & Automation Specialist*

This project demonstrates the integration of Modern Frontend frameworks with AI Agents and Serverless Automation.

[LinkedIn](TU_LINKEDIN_AQUI) | [Portfolio](https://gejsolutions.com)
