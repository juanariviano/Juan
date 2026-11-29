# Aivise: Personalized AI Advisor & Analytic Chatbot

**Aivise** combines data analysis, business forecasts, and personalized advice based on the ideas of business authors. Users can choose a mentor and explore insights from their own data.

---

## Main features

### 1. AI chatbot with a choice of mentors
- Choose Michael Gerber, Stephen Covey, or Eric Ries to shape the content and style of the AI's answers.
- Each mentor has a unique `mentorCode`, such as `EMYTH`, `7HABITS`, or `LEAN`.
- Enter a question by typing or using speech recognition.

### 2. Automated CSV analysis
- Upload a CSV file through the form.
- Review descriptive statistics including the minimum, mean, maximum, median, variance, and range.
- View bar charts generated with the QuickChart API.
- Get a summary from the AI agent and predictions from linear regression.

### 3. Business forecasts
- A linear regression model predicts values for columns such as `Profit` or `GrowthRate`.
- n8n trains the model on demand and handles it on the backend.

### 4. Interactive tutorial
- New users see a step-by-step tutorial in `TutorialModal` when they get started.
- The tutorial highlights controls such as the dropdown, text input, and microphone.

---

## Tech stack

- **Frontend:** ReactJS, TailwindCSS
- **Backend Workflow:** [n8n.io](https://n8n.io/)
- **AI & statistics:** Python through n8n code nodes, scikit-learn for linear regression
- **Chart rendering:** QuickChart API
- **Cloud & Storage:** Supabase
- **File Handling:** n8n Binary + JSON Convert
- **Speech:** `react-speech-recognition`

---

## Project structure

```
/frontend
  └── components/
  └── pages/
  └── assets/
  └── data/
  └── App.js

/n8n
  └── workflows/
      └── csv-analysis.json
      └── regression-predict.json
      └── generate-report.json

/public
  └── downloads/
```

---

## n8n workflow

1. **Form submission**
   - n8n receives the CSV, reads it as binary data, and converts it to JSON.
2. **Statistics and charts**
   - n8n calculates the minimum, mean, maximum, median, variance, and range.
   - QuickChart generates a bar chart with multiple datasets.
3. **Insights and reports**
   - The workflow summarizes its findings and can generate a PDF report.
   - Users can download the report from a button or link.

---

## Example dataset (4 numeric and 2 categorical columns)

```csv
Revenue,Cost,Profit,GrowthRate,Category,Region
5000,2500,2500,0.10,Tech,Asia
6000,2700,3300,0.15,Finance,Europe
...
```

---

## Running the project

### 1. Run the React frontend

```bash
cd frontend
npm install
npm run dev
```

### 2. Set up the n8n workflow

- Deploy `csv-analysis.json` to n8n.
- Make sure the `on form submission` node accepts files.
- Add PDF.co and QuickChart credentials if needed.

### 3. Set up Supabase

- Add Supabase credentials to `lib/supabaseClient.js`.

---

## Notes

- Forecasts and charts require a valid CSV with numeric columns the app can detect automatically.

---

## Credits

- The mentors are based on the work of Michael Gerber (*The E-Myth*), Stephen Covey (*7 Habits*), and Eric Ries (*The Lean Startup*).
- The team built Aivise for a hackathon as a starting point for a personal AI business advisor.
