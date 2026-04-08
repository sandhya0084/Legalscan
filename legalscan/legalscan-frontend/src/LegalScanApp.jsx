import { useState, useRef, useCallback } from "react";
import { useNavigate } from "react-router-dom";

const styles = `
@import url('https://fonts.googleapis.com/css2?family=Sora:wght@300;400;600;700;800&family=Crimson+Pro:ital,wght@0,400;0,600;1,400&family=JetBrains+Mono:wght@400;500&display=swap');

:root {
  --gold: #c9a84c; --gold2: #e8c97a;
  --gold-dim: rgba(201,168,76,0.12);
  --gold-border: rgba(201,168,76,0.25);
  --bg: #080a10; --bg2: #0d1018; --bg3: #121620;
  --text: #eceae3; --text2: #9e9a8e; --text3: #6a6660;
  --purple: #7c5cbf; --purple2: #a07de0; --teal: #2a8f7f;
}

* { box-sizing: border-box; margin: 0; padding: 0; }
body { background: var(--bg); font-family: 'Sora', sans-serif; color: var(--text); }

.scan-nav {
  position: sticky; top: 0; z-index: 10;
  padding: 0 32px; height: 60px;
  display: flex; align-items: center; justify-content: space-between;
  background: rgba(8,10,16,0.92); backdrop-filter: blur(16px);
  border-bottom: 1px solid rgba(201,168,76,0.1);
}
.scan-nav-logo { display: flex; align-items: center; gap: 10px; cursor: pointer; }
.scan-nav-icon { width: 32px; height: 32px; border: 1.5px solid var(--gold); border-radius: 8px; display: flex; align-items: center; justify-content: center; font-size: 14px; color: var(--gold); }
.scan-nav-title { font-size: 16px; font-weight: 700; }
.scan-nav-title span { color: var(--gold); }
.back-btn { display: flex; align-items: center; gap: 6px; padding: 7px 16px; border: 1px solid var(--gold-border); border-radius: 6px; background: none; color: var(--text2); font-size: 13px; cursor: pointer; font-family: inherit; transition: .2s; }
.back-btn:hover { border-color: var(--gold); color: var(--gold); }

.scan-main { max-width: 900px; margin: 0 auto; padding: 40px 24px 80px; }

.scan-hero { text-align: center; margin-bottom: 40px; animation: fadeUp .5s ease both; }
.scan-hero h1 { font-size: clamp(24px, 4vw, 38px); font-weight: 800; letter-spacing: -.02em; margin-bottom: 10px; }
.scan-hero h1 em { font-style: italic; font-family: 'Crimson Pro', serif; color: var(--gold); }
.scan-hero p { font-size: 15px; color: var(--text2); }

.upload-zone {
  border: 1.5px dashed var(--gold-border); border-radius: 14px;
  padding: 56px 32px; text-align: center; cursor: pointer;
  transition: all .25s; background: var(--gold-dim);
  animation: fadeUp .5s .1s ease both;
}
.upload-zone:hover, .upload-zone.drag { border-color: var(--gold); background: rgba(201,168,76,.07); }
.upload-icon { font-size: 44px; margin-bottom: 14px; display: block; }
.upload-title { font-size: 18px; font-weight: 700; margin-bottom: 6px; }
.upload-sub { font-size: 12px; color: var(--text3); font-family: 'JetBrains Mono', monospace; letter-spacing: .08em; }
.upload-btn { display: inline-block; margin-top: 18px; padding: 9px 24px; border: 1px solid var(--gold); border-radius: 6px; color: var(--gold); font-family: 'JetBrains Mono', monospace; font-size: 12px; letter-spacing: .08em; text-transform: uppercase; cursor: pointer; background: none; transition: .2s; }
.upload-btn:hover { background: var(--gold); color: #080a10; }

.preview-area { animation: fadeUp .4s ease both; }
.preview-card { border: 1px solid var(--gold-border); border-radius: 12px; overflow: hidden; margin-bottom: 18px; }
.preview-head { padding: 14px 18px; border-bottom: 1px solid rgba(201,168,76,.1); display: flex; align-items: center; justify-content: space-between; background: rgba(201,168,76,.04); }
.preview-label { font-family: 'JetBrains Mono', monospace; font-size: 11px; color: var(--gold); letter-spacing: .1em; text-transform: uppercase; }
.preview-img { width: 100%; max-height: 300px; object-fit: contain; display: block; background: #1a1c22; padding: 14px; }
.change-btn { background: none; border: 1px solid rgba(201,168,76,.2); border-radius: 4px; color: var(--text3); font-family: 'JetBrains Mono', monospace; font-size: 11px; padding: 4px 10px; cursor: pointer; transition: .2s; }
.change-btn:hover { border-color: var(--gold); color: var(--gold); }

.scan-btn { width: 100%; padding: 15px; background: linear-gradient(135deg, var(--purple), var(--purple2)); border: none; border-radius: 10px; color: #fff; font-family: 'Sora', sans-serif; font-size: 16px; font-weight: 700; cursor: pointer; transition: .25s; display: flex; align-items: center; justify-content: center; gap: 10px; }
.scan-btn:hover:not(:disabled) { transform: translateY(-2px); box-shadow: 0 10px 28px rgba(124,92,191,.4); }
.scan-btn:disabled { opacity: .6; cursor: not-allowed; }

.loading-state { text-align: center; padding: 72px 32px; animation: fadeUp .4s ease both; }
.loading-ring { width: 64px; height: 64px; border: 2px solid var(--gold-border); border-top-color: var(--gold); border-radius: 50%; margin: 0 auto 24px; animation: spin 1.2s linear infinite; }
.loading-title { font-size: 18px; font-weight: 700; margin-bottom: 8px; }
.loading-sub { font-family: 'JetBrains Mono', monospace; font-size: 12px; color: var(--gold); letter-spacing: .08em; animation: pulse 1.5s infinite; }

.results { animation: fadeUp .5s ease both; }
.results-top { display: flex; align-items: center; justify-content: space-between; margin-bottom: 28px; }
.results-title { font-size: 26px; font-weight: 800; letter-spacing: -.02em; }
.results-badge { padding: 5px 14px; background: rgba(42,143,127,.15); border: 1px solid rgba(42,143,127,.3); border-radius: 20px; font-family: 'JetBrains Mono', monospace; font-size: 11px; color: #4ecdb4; letter-spacing: .1em; }

.doc-banner { background: linear-gradient(135deg, rgba(201,168,76,.1), rgba(201,168,76,.03)); border: 1px solid var(--gold-border); border-radius: 12px; padding: 20px 24px; margin-bottom: 24px; display: flex; align-items: center; gap: 16px; }
.doc-banner-icon { font-size: 30px; flex-shrink: 0; }
.doc-type-tag { font-family: 'JetBrains Mono', monospace; font-size: 10px; color: var(--gold); letter-spacing: .15em; text-transform: uppercase; margin-bottom: 4px; }
.doc-type-val { font-size: 20px; font-weight: 700; }

.summary-card { background: var(--bg3); border: 1px solid rgba(255,255,255,.05); border-radius: 10px; padding: 18px 20px; margin-bottom: 24px; }
.summary-label { font-family: 'JetBrains Mono', monospace; font-size: 10px; color: var(--gold); letter-spacing: .14em; text-transform: uppercase; margin-bottom: 8px; }
.summary-text { font-style: italic; font-family: 'Crimson Pro', serif; font-size: 16px; color: var(--text2); line-height: 1.7; }

.risk-box { border-radius: 10px; padding: 16px 20px; margin-bottom: 24px; display: flex; align-items: flex-start; gap: 12px; }
.risk-box.low { background: rgba(42,143,95,.08); border: 1px solid rgba(42,143,95,.25); }
.risk-box.medium { background: rgba(220,160,50,.08); border: 1px solid rgba(220,160,50,.25); }
.risk-box.high { background: rgba(192,57,43,.08); border: 1px solid rgba(192,57,43,.25); }
.risk-icon { font-size: 20px; flex-shrink: 0; margin-top: 1px; }
.risk-tag { font-family: 'JetBrains Mono', monospace; font-size: 10px; letter-spacing: .14em; text-transform: uppercase; margin-bottom: 4px; }
.risk-box.low .risk-tag { color: #3ecf8e; }
.risk-box.medium .risk-tag { color: #f0a500; }
.risk-box.high .risk-tag { color: #e74c3c; }
.risk-text { font-size: 13px; color: var(--text2); line-height: 1.6; }

.divider { height: 1px; background: rgba(255,255,255,.05); margin: 24px 0; }
.sec-title { font-size: 14px; font-weight: 700; color: var(--gold); margin-bottom: 14px; padding-bottom: 8px; border-bottom: 1px solid rgba(201,168,76,.12); letter-spacing: .02em; font-family: 'JetBrains Mono', monospace; text-transform: uppercase; }

.fields-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(260px, 1fr)); gap: 14px; margin-bottom: 24px; }
.field-card { background: var(--bg3); border: 1px solid rgba(255,255,255,.05); border-radius: 10px; padding: 16px 18px; transition: .2s; }
.field-card:hover { border-color: var(--gold-border); }
.field-lbl { font-family: 'JetBrains Mono', monospace; font-size: 10px; color: var(--gold); letter-spacing: .14em; text-transform: uppercase; margin-bottom: 7px; }
.field-val { font-size: 14px; color: var(--text); line-height: 1.6; }

.clauses { display: flex; flex-direction: column; gap: 10px; margin-bottom: 24px; }
.clause { background: var(--bg3); border: 1px solid rgba(255,255,255,.04); border-left: 3px solid var(--gold); border-radius: 0 8px 8px 0; padding: 13px 16px; }
.clause-title { font-family: 'JetBrains Mono', monospace; font-size: 10px; color: var(--gold); letter-spacing: .1em; text-transform: uppercase; margin-bottom: 6px; }
.clause-text { font-size: 13px; color: var(--text2); line-height: 1.65; }

.action-row { display: flex; gap: 12px; flex-wrap: wrap; margin-top: 8px; }
.act-btn { padding: 10px 20px; border-radius: 6px; font-family: 'JetBrains Mono', monospace; font-size: 12px; letter-spacing: .06em; cursor: pointer; transition: .2s; border: 1px solid var(--gold-border); background: none; color: var(--gold); }
.act-btn:hover { background: var(--gold-dim); }
.act-btn.primary { background: linear-gradient(135deg, var(--purple), var(--purple2)); border-color: transparent; color: #fff; font-family: 'Sora', sans-serif; font-weight: 700; }
.act-btn.primary:hover { box-shadow: 0 6px 20px rgba(124,92,191,.4); transform: translateY(-1px); }

.error-box { background: rgba(192,57,43,.08); border: 1px solid rgba(192,57,43,.3); border-radius: 10px; padding: 16px 20px; color: #e74c3c; font-size: 14px; margin-bottom: 18px; line-height: 1.6; }

@keyframes fadeUp { from { opacity: 0; transform: translateY(16px); } to { opacity: 1; transform: translateY(0); } }
@keyframes spin { to { transform: rotate(360deg); } }
@keyframes pulse { 0%, 100% { opacity: 1; } 50% { opacity: .4; } }
`;

const SYSTEM_PROMPT = `You are a legal document analysis AI. When given an image of a legal document, extract and return ONLY a valid JSON object with no markdown, no explanation:

{
  "documentType": "string",
  "parties": [{"role": "string", "name": "string"}],
  "effectiveDate": "string or null",
  "expiryDate": "string or null",
  "jurisdiction": "string or null",
  "keyObligations": [{"party": "string", "obligation": "string"}],
  "keyClauses": [{"title": "string", "summary": "string"}],
  "riskLevel": "low | medium | high",
  "riskSummary": "string",
  "summary": "string - 2-3 sentence plain English summary",
  "confidentiality": "string or null",
  "terminationConditions": "string or null"
}

If not a legal document, set documentType to "Not a Legal Document".`;

const DOC_ICONS = { "employment": "💼", "rental": "🏠", "lease": "🏠", "nda": "🔒", "non-disclosure": "🔒", "power": "⚖️", "purchase": "🤝", "service": "📋" };
const getIcon = (type = "") => { const l = type.toLowerCase(); for (const [k, v] of Object.entries(DOC_ICONS)) if (l.includes(k)) return v; return "📄"; };
const RISK = { low: { icon: "✅", label: "Low Risk" }, medium: { icon: "⚠️", label: "Medium Risk" }, high: { icon: "🚨", label: "High Risk" } };

export default function LegalScanApp() {
  const navigate = useNavigate();
  const [image, setImage] = useState(null);
  const [b64, setB64] = useState(null);
  const [mime, setMime] = useState(null);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState(null);
  const [drag, setDrag] = useState(false);
  const fileRef = useRef();

  const handleFile = (file) => {
    if (!file || !file.type.startsWith("image/")) return;
    setError(null); setResult(null);
    setImage(URL.createObjectURL(file));
    setMime(file.type);
    const r = new FileReader();
    r.onload = (e) => setB64(e.target.result.split(",")[1]);
    r.readAsDataURL(file);
  };

  const handleDrop = useCallback((e) => {
    e.preventDefault(); setDrag(false);
    handleFile(e.dataTransfer.files[0]);
  }, []);

  const reset = () => { setImage(null); setB64(null); setResult(null); setError(null); };

  const scan = async () => {
    if (!b64) return;
    setLoading(true); setError(null);
    try {
      const res = await fetch("https://api.anthropic.com/v1/messages", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          model: "claude-sonnet-4-20250514",
          max_tokens: 1000,
          system: SYSTEM_PROMPT,
          messages: [{ role: "user", content: [
            { type: "image", source: { type: "base64", media_type: mime, data: b64 } },
            { type: "text", text: "Analyze this legal document and return the JSON." }
          ]}]
        })
      });
      const data = await res.json();
      const text = data.content?.map(b => b.text || "").join("") || "";
      setResult(JSON.parse(text.replace(/```json|```/g, "").trim()));
    } catch {
      setError("Failed to analyze. Please try again with a clearer image.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <style>{styles}</style>

      <nav className="scan-nav">
        <div className="scan-nav-logo">
          <div className="scan-nav-icon">⚖</div>
          <div className="scan-nav-title">Legal<span>Scan</span></div>
        </div>
        <button className="back-btn" onClick={() => navigate("/")}>← Back to Home</button>
      </nav>

      <div className="scan-main">
        {/* HERO */}
        {!image && !loading && !result && (
          <>
            <div className="scan-hero">
              <h1>Scan Any Legal Document <em>Instantly</em></h1>
              <p>Upload a photo of any contract, NDA, deed, or agreement and get structured AI analysis.</p>
            </div>
            <div
              className={`upload-zone${drag ? " drag" : ""}`}
              onDragOver={(e) => { e.preventDefault(); setDrag(true); }}
              onDragLeave={() => setDrag(false)}
              onDrop={handleDrop}
              onClick={() => fileRef.current.click()}
            >
              <span className="upload-icon">📄</span>
              <div className="upload-title">Drop your document here</div>
              <div className="upload-sub">Contracts · NDAs · Agreements · Deeds · Notices</div>
              <button className="upload-btn" onClick={e => { e.stopPropagation(); fileRef.current.click(); }}>Choose File</button>
              <input ref={fileRef} type="file" accept="image/*" style={{ display:"none" }} onChange={e => handleFile(e.target.files[0])} />
            </div>
          </>
        )}

        {/* PREVIEW */}
        {image && !loading && !result && (
          <div className="preview-area">
            <div className="preview-card">
              <div className="preview-head">
                <span className="preview-label">📎 Document Preview</span>
                <button className="change-btn" onClick={reset}>✕ Change</button>
              </div>
              <img src={image} className="preview-img" alt="preview" />
            </div>
            {error && <div className="error-box">⚠️ {error}</div>}
            <button className="scan-btn" onClick={scan}>⚖️ &nbsp; Analyze Document</button>
          </div>
        )}

        {/* LOADING */}
        {loading && (
          <div className="loading-state">
            <div className="loading-ring" />
            <div className="loading-title">Examining your document…</div>
            <div className="loading-sub">Extracting clauses · Identifying parties · Assessing risk</div>
          </div>
        )}

        {/* RESULTS */}
        {result && !loading && (
          <div className="results">
            <div className="results-top">
              <div className="results-title">Analysis Complete</div>
              <div className="results-badge">✓ Analyzed</div>
            </div>

            <div className="doc-banner">
              <div className="doc-banner-icon">{getIcon(result.documentType)}</div>
              <div>
                <div className="doc-type-tag">Document Type</div>
                <div className="doc-type-val">{result.documentType}</div>
              </div>
            </div>

            {result.summary && (
              <div className="summary-card">
                <div className="summary-label">📝 Plain English Summary</div>
                <div className="summary-text">{result.summary}</div>
              </div>
            )}

            {result.riskLevel && (
              <div className={`risk-box ${result.riskLevel}`}>
                <div className="risk-icon">{RISK[result.riskLevel]?.icon}</div>
                <div>
                  <div className="risk-tag">{RISK[result.riskLevel]?.label}</div>
                  <div className="risk-text">{result.riskSummary}</div>
                </div>
              </div>
            )}

            <div className="divider" />
            <div className="sec-title">👥 Parties & Key Dates</div>
            <div className="fields-grid">
              {result.parties?.map((p, i) => (
                <div key={i} className="field-card">
                  <div className="field-lbl">{p.role}</div>
                  <div className="field-val">{p.name}</div>
                </div>
              ))}
              {result.effectiveDate && <div className="field-card"><div className="field-lbl">📅 Effective Date</div><div className="field-val">{result.effectiveDate}</div></div>}
              {result.expiryDate && <div className="field-card"><div className="field-lbl">⏳ Expiry Date</div><div className="field-val">{result.expiryDate}</div></div>}
              {result.jurisdiction && <div className="field-card"><div className="field-lbl">🏛️ Jurisdiction</div><div className="field-val">{result.jurisdiction}</div></div>}
              {result.confidentiality && <div className="field-card"><div className="field-lbl">🔒 Confidentiality</div><div className="field-val">{result.confidentiality}</div></div>}
            </div>

            {result.keyObligations?.length > 0 && (
              <>
                <div className="sec-title">📌 Key Obligations</div>
                <div className="clauses">
                  {result.keyObligations.map((o, i) => (
                    <div key={i} className="clause">
                      <div className="clause-title">{o.party}</div>
                      <div className="clause-text">{o.obligation}</div>
                    </div>
                  ))}
                </div>
              </>
            )}

            {result.keyClauses?.length > 0 && (
              <>
                <div className="sec-title">📜 Key Clauses</div>
                <div className="clauses">
                  {result.keyClauses.map((c, i) => (
                    <div key={i} className="clause">
                      <div className="clause-title">{c.title}</div>
                      <div className="clause-text">{c.summary}</div>
                    </div>
                  ))}
                </div>
              </>
            )}

            {result.terminationConditions && (
              <>
                <div className="sec-title">🔚 Termination Conditions</div>
                <div className="clause" style={{ marginBottom:24 }}>
                  <div className="clause-text">{result.terminationConditions}</div>
                </div>
              </>
            )}

            <div className="divider" />
            <div className="action-row">
              <button className="act-btn primary" onClick={() => { const a = document.createElement("a"); a.href = "data:text/json," + encodeURIComponent(JSON.stringify(result,null,2)); a.download = "legalscan.json"; a.click(); }}>⬇ Export JSON</button>
              <button className="act-btn" onClick={() => { setResult(null); }}>↩ Scan Another</button>
              <button className="act-btn" onClick={reset}>✕ Start Over</button>
            </div>
          </div>
        )}
      </div>
    </>
  );
}
