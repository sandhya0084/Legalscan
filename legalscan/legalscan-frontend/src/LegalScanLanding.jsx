import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

const API = "http://localhost:5000/api/auth";

const G = `
@import url('https://fonts.googleapis.com/css2?family=Sora:wght@300;400;600;700;800&family=Crimson+Pro:ital,wght@0,400;0,600;1,400&family=JetBrains+Mono:wght@400;500&display=swap');

:root {
  --gold: #c9a84c; --gold2: #e8c97a; --gold-dim: rgba(201,168,76,0.15);
  --gold-border: rgba(201,168,76,0.25); --bg: #080a10; --bg2: #0d1018;
  --bg3: #121620; --text: #eceae3; --text2: #9e9a8e; --text3: #6a6660;
  --purple: #7c5cbf; --purple2: #a07de0; --teal: #2a8f7f;
  --success: #2a8f5f; --error: #c0392b;
}
*{box-sizing:border-box;margin:0;padding:0;}
html{scroll-behavior:smooth;}
body{background:var(--bg);font-family:'Sora',sans-serif;color:var(--text);overflow-x:hidden;}

.nav{position:fixed;top:0;left:0;right:0;z-index:100;padding:0 40px;height:64px;display:flex;align-items:center;justify-content:space-between;background:rgba(8,10,16,0.88);backdrop-filter:blur(16px);border-bottom:1px solid rgba(201,168,76,0.1);}
.nav-logo{display:flex;align-items:center;gap:10px;cursor:pointer;}
.nav-logo-icon{width:36px;height:36px;border:1.5px solid var(--gold);border-radius:8px;display:flex;align-items:center;justify-content:center;font-size:16px;color:var(--gold);}
.nav-logo-text{font-size:18px;font-weight:700;}
.nav-logo-text span{color:var(--gold);}
.nav-links{display:flex;align-items:center;gap:32px;}
.nav-link{font-size:14px;color:var(--text2);cursor:pointer;transition:.2s;background:none;border:none;font-family:inherit;}
.nav-link:hover,.nav-link.active{color:var(--text);}
.nav-auth{display:flex;align-items:center;gap:12px;}
.btn-ghost{padding:8px 18px;border:1px solid var(--gold-border);border-radius:6px;background:none;color:var(--text2);font-size:13px;cursor:pointer;font-family:inherit;transition:.2s;}
.btn-ghost:hover{border-color:var(--gold);color:var(--gold);}
.btn-gold{padding:8px 20px;border:none;border-radius:6px;background:linear-gradient(135deg,var(--gold),#a07030);color:#080a10;font-size:13px;font-weight:700;cursor:pointer;font-family:inherit;transition:.2s;}
.btn-gold:hover{transform:translateY(-1px);box-shadow:0 6px 20px rgba(201,168,76,.3);}
.user-chip{display:flex;align-items:center;gap:8px;padding:6px 14px;background:var(--gold-dim);border:1px solid var(--gold-border);border-radius:20px;font-size:13px;color:var(--gold);}
.logout-btn{padding:6px 14px;border:1px solid rgba(255,255,255,.1);border-radius:6px;background:none;color:var(--text3);font-size:12px;cursor:pointer;font-family:inherit;transition:.2s;}
.logout-btn:hover{border-color:#c0392b;color:#e74c3c;}

section{min-height:100vh;padding:100px 40px 80px;display:flex;flex-direction:column;justify-content:center;}
.section-inner{max-width:1100px;margin:0 auto;width:100%;}

#home{position:relative;overflow:hidden;background:var(--bg);}
#home::before{content:'';position:absolute;top:-200px;left:-200px;width:700px;height:700px;background:radial-gradient(circle,rgba(124,92,191,.12) 0%,transparent 65%);pointer-events:none;}
#home::after{content:'';position:absolute;bottom:-100px;right:-100px;width:500px;height:500px;background:radial-gradient(circle,rgba(42,143,127,.1) 0%,transparent 65%);pointer-events:none;}
.hero-grid{display:grid;grid-template-columns:1fr 1fr;gap:60px;align-items:center;}
.hero-badge{display:inline-flex;align-items:center;gap:8px;padding:6px 14px;border:1px solid var(--gold-border);border-radius:20px;font-size:12px;color:var(--gold);font-family:'JetBrains Mono',monospace;letter-spacing:.08em;margin-bottom:28px;animation:fadeUp .6s ease both;}
.hero-badge::before{content:'';width:7px;height:7px;border-radius:50%;background:var(--gold);animation:pulse 2s infinite;}
.hero-h1{font-size:clamp(36px,5vw,60px);font-weight:800;line-height:1.1;letter-spacing:-.02em;margin-bottom:20px;animation:fadeUp .6s .1s ease both;}
.hero-h1 em{display:block;font-style:italic;font-family:'Crimson Pro',Georgia,serif;color:var(--gold);font-weight:600;font-size:1.1em;}
.hero-sub{font-size:16px;color:var(--text2);line-height:1.7;max-width:440px;margin-bottom:36px;animation:fadeUp .6s .2s ease both;}
.hero-cta{display:inline-flex;align-items:center;gap:10px;padding:14px 32px;background:linear-gradient(135deg,var(--purple),var(--purple2));border:none;border-radius:8px;color:#fff;font-size:15px;font-weight:700;cursor:pointer;font-family:inherit;transition:.25s;animation:fadeUp .6s .3s ease both;}
.hero-cta:hover{transform:translateY(-2px);box-shadow:0 10px 30px rgba(124,92,191,.4);}
.hero-stats{display:flex;gap:36px;margin-top:40px;animation:fadeUp .6s .4s ease both;}
.hero-stat-num{font-size:28px;font-weight:800;color:var(--gold);letter-spacing:-.02em;}
.hero-stat-label{font-size:12px;color:var(--text3);margin-top:2px;}
.preview-window{background:var(--bg3);border:1px solid rgba(201,168,76,.15);border-radius:16px;overflow:hidden;animation:fadeUp .6s .15s ease both;box-shadow:0 40px 80px rgba(0,0,0,.5);}
.preview-bar{padding:14px 20px;background:rgba(255,255,255,.03);border-bottom:1px solid rgba(255,255,255,.06);display:flex;align-items:center;gap:8px;}
.preview-dot{width:10px;height:10px;border-radius:50%;}
.preview-body{padding:20px;}
.preview-lines{display:flex;flex-direction:column;gap:10px;margin-bottom:20px;}
.preview-line{height:10px;border-radius:4px;background:rgba(255,255,255,.06);}
.preview-card-inner{background:linear-gradient(135deg,rgba(124,92,191,.15),rgba(42,143,127,.08));border:1px solid rgba(124,92,191,.25);border-radius:10px;padding:18px 20px;display:flex;align-items:center;gap:16px;}
.preview-card-icon{width:40px;height:40px;background:linear-gradient(135deg,var(--purple),var(--teal));border-radius:8px;display:flex;align-items:center;justify-content:center;font-size:18px;flex-shrink:0;}
.preview-card-title{font-size:15px;font-weight:700;margin-bottom:4px;}
.preview-card-sub{font-size:12px;color:var(--text2);font-family:'JetBrains Mono',monospace;}

#features{background:var(--bg2);}
.section-header{text-align:center;margin-bottom:64px;}
.section-tag{font-family:'JetBrains Mono',monospace;font-size:11px;letter-spacing:.18em;text-transform:uppercase;color:var(--gold);margin-bottom:12px;}
.section-h2{font-size:clamp(28px,4vw,44px);font-weight:800;letter-spacing:-.02em;margin-bottom:14px;}
.section-h2 span{color:var(--gold);}
.section-sub{font-size:16px;color:var(--text2);max-width:500px;margin:0 auto;line-height:1.7;}
.features-grid{display:grid;grid-template-columns:repeat(4,1fr);gap:20px;}
@media(max-width:900px){.features-grid{grid-template-columns:repeat(2,1fr);}.hero-grid{grid-template-columns:1fr;}}
.feature-card{background:var(--bg3);border:1px solid rgba(255,255,255,.05);border-radius:14px;padding:28px 24px;transition:.3s;}
.feature-card:hover{border-color:var(--gold-border);transform:translateY(-4px);box-shadow:0 20px 40px rgba(0,0,0,.4);}
.feature-icon{width:46px;height:46px;border-radius:10px;display:flex;align-items:center;justify-content:center;font-size:22px;margin-bottom:18px;}
.feature-card:nth-child(1) .feature-icon{background:rgba(124,92,191,.15);}
.feature-card:nth-child(2) .feature-icon{background:rgba(201,168,76,.12);}
.feature-card:nth-child(3) .feature-icon{background:rgba(42,143,127,.12);}
.feature-card:nth-child(4) .feature-icon{background:rgba(220,80,80,.1);}
.feature-title{font-size:15px;font-weight:700;margin-bottom:10px;}
.feature-text{font-size:13px;color:var(--text2);line-height:1.7;}

#how{background:var(--bg);}
.steps-wrap{display:flex;flex-direction:column;gap:0;max-width:680px;margin:0 auto;}
.step-row{display:grid;grid-template-columns:80px 1fr;gap:24px;position:relative;}
.step-row:not(:last-child)::after{content:'';position:absolute;left:39px;top:80px;width:2px;height:calc(100% - 40px);background:linear-gradient(to bottom,var(--gold-border),transparent);}
.step-num{width:56px;height:56px;border-radius:50%;background:linear-gradient(135deg,var(--purple),var(--purple2));display:flex;align-items:center;justify-content:center;font-size:20px;font-weight:800;color:#fff;flex-shrink:0;margin-top:8px;box-shadow:0 8px 24px rgba(124,92,191,.35);}
.step-content{padding:8px 0 48px;}
.step-title{font-size:20px;font-weight:700;margin-bottom:8px;}
.step-text{font-size:14px;color:var(--text2);line-height:1.7;}

#about{background:var(--bg2);}
.about-grid{display:grid;grid-template-columns:1fr 1fr;gap:60px;align-items:center;}
@media(max-width:768px){.about-grid{grid-template-columns:1fr;}}
.about-text p{font-size:15px;color:var(--text2);line-height:1.8;margin-bottom:20px;}
.about-quote{background:linear-gradient(135deg,rgba(201,168,76,.08),rgba(124,92,191,.06));border:1px solid var(--gold-border);border-radius:16px;padding:36px 32px;position:relative;}
.about-quote::before{content:'"';font-family:'Crimson Pro',Georgia,serif;font-size:80px;color:var(--purple);position:absolute;top:-10px;left:24px;line-height:1;}
.about-quote-text{font-family:'Crimson Pro',Georgia,serif;font-size:22px;font-style:italic;color:var(--text);line-height:1.5;padding-top:32px;}
.about-stats{display:grid;grid-template-columns:1fr 1fr;gap:16px;margin-top:28px;}
.about-stat{background:var(--bg3);border:1px solid rgba(255,255,255,.06);border-radius:10px;padding:16px 20px;}
.about-stat-num{font-size:24px;font-weight:800;color:var(--gold);}
.about-stat-label{font-size:12px;color:var(--text3);margin-top:3px;}

.cta-section{background:var(--bg);padding:80px 40px;}
.cta-box{max-width:780px;margin:0 auto;background:linear-gradient(135deg,rgba(124,92,191,.15),rgba(42,143,127,.08));border:1px solid rgba(124,92,191,.25);border-radius:20px;padding:64px 48px;text-align:center;}
.cta-h2{font-size:clamp(26px,4vw,40px);font-weight:800;letter-spacing:-.02em;margin-bottom:12px;}
.cta-sub{font-size:15px;color:var(--text2);margin-bottom:32px;}
.cta-btn{display:inline-flex;align-items:center;gap:10px;padding:14px 36px;background:linear-gradient(135deg,var(--purple),var(--purple2));border:none;border-radius:8px;color:#fff;font-size:16px;font-weight:700;cursor:pointer;font-family:inherit;transition:.25s;}
.cta-btn:hover{transform:translateY(-2px);box-shadow:0 12px 32px rgba(124,92,191,.45);}

footer{background:#060810;border-top:1px solid rgba(255,255,255,.05);padding:56px 40px 32px;}
.footer-inner{max-width:1100px;margin:0 auto;}
.footer-grid{display:grid;grid-template-columns:1.5fr 1fr 1fr 1fr;gap:40px;margin-bottom:48px;}
@media(max-width:768px){.footer-grid{grid-template-columns:1fr 1fr;}}
.footer-brand-name{font-size:17px;font-weight:700;margin-bottom:10px;}
.footer-brand-name span{color:var(--gold);}
.footer-brand-sub{font-size:13px;color:var(--text3);line-height:1.7;max-width:220px;}
.footer-col-title{font-size:12px;font-weight:700;letter-spacing:.12em;text-transform:uppercase;color:var(--text3);margin-bottom:16px;font-family:'JetBrains Mono',monospace;}
.footer-links{display:flex;flex-direction:column;gap:10px;}
.footer-link{font-size:13px;color:var(--text2);cursor:pointer;transition:.2s;background:none;border:none;font-family:inherit;text-align:left;}
.footer-link:hover{color:var(--gold);}
.footer-bottom{border-top:1px solid rgba(255,255,255,.05);padding-top:24px;display:flex;align-items:center;justify-content:space-between;}
.footer-copy{font-size:12px;color:var(--text3);}

.modal-overlay{position:fixed;inset:0;background:rgba(0,0,0,.78);backdrop-filter:blur(8px);z-index:200;display:flex;align-items:center;justify-content:center;padding:20px;animation:fadeIn .2s ease;}
.modal{background:var(--bg3);border:1px solid var(--gold-border);border-radius:20px;padding:40px;width:100%;max-width:440px;position:relative;animation:modalUp .3s ease;}
.modal-close{position:absolute;top:16px;right:16px;width:32px;height:32px;border-radius:50%;background:rgba(255,255,255,.06);border:none;color:var(--text2);font-size:16px;cursor:pointer;display:flex;align-items:center;justify-content:center;transition:.2s;}
.modal-close:hover{background:rgba(255,255,255,.1);}
.modal-icon{width:52px;height:52px;border-radius:14px;background:linear-gradient(135deg,var(--purple),var(--purple2));display:flex;align-items:center;justify-content:center;font-size:22px;margin-bottom:20px;}
.modal-title{font-size:24px;font-weight:800;letter-spacing:-.02em;margin-bottom:6px;}
.modal-sub{font-size:14px;color:var(--text2);margin-bottom:28px;line-height:1.6;}
.form-group{margin-bottom:16px;}
.form-label{font-size:11px;font-weight:600;letter-spacing:.08em;text-transform:uppercase;color:var(--text3);margin-bottom:7px;display:block;font-family:'JetBrains Mono',monospace;}
.form-input{width:100%;padding:11px 14px;background:rgba(255,255,255,.05);border:1px solid rgba(255,255,255,.08);border-radius:8px;color:var(--text);font-size:14px;font-family:inherit;transition:.2s;outline:none;}
.form-input:focus{border-color:var(--gold);background:rgba(201,168,76,.05);}
.form-row{display:grid;grid-template-columns:1fr 1fr;gap:12px;}
.form-submit{width:100%;padding:13px;background:linear-gradient(135deg,var(--purple),var(--purple2));border:none;border-radius:8px;color:#fff;font-size:15px;font-weight:700;cursor:pointer;font-family:inherit;transition:.25s;margin-top:8px;display:flex;align-items:center;justify-content:center;gap:8px;}
.form-submit:hover:not(:disabled){transform:translateY(-1px);box-shadow:0 8px 24px rgba(124,92,191,.4);}
.form-submit:disabled{opacity:.6;cursor:not-allowed;}
.form-forgot{display:flex;justify-content:flex-end;margin-top:-4px;margin-bottom:4px;}
.form-forgot button{background:none;border:none;font-size:12px;color:var(--text3);cursor:pointer;font-family:inherit;}
.form-forgot button:hover{color:var(--gold);}
.modal-switch{text-align:center;font-size:13px;color:var(--text2);margin-top:16px;}
.modal-switch button{background:none;border:none;color:var(--gold);cursor:pointer;font-family:inherit;font-size:13px;font-weight:600;text-decoration:underline;}
.alert{padding:12px 16px;border-radius:8px;font-size:13px;margin-bottom:16px;line-height:1.5;}
.alert.success{background:rgba(42,143,95,.12);border:1px solid rgba(42,143,95,.3);color:#3ecf8e;}
.alert.error{background:rgba(192,57,43,.1);border:1px solid rgba(192,57,43,.3);color:#e74c3c;}
.spinner{width:16px;height:16px;border:2px solid rgba(255,255,255,.3);border-top-color:#fff;border-radius:50%;animation:spin .7s linear infinite;display:inline-block;}

@keyframes fadeUp{from{opacity:0;transform:translateY(18px);}to{opacity:1;transform:translateY(0);}}
@keyframes fadeIn{from{opacity:0;}to{opacity:1;}}
@keyframes modalUp{from{opacity:0;transform:translateY(20px) scale(.97);}to{opacity:1;transform:translateY(0) scale(1);}}
@keyframes pulse{0%,100%{opacity:1;}50%{opacity:.4;}}
@keyframes spin{to{transform:rotate(360deg);}}
`;

const NAV_ITEMS = ["home","features","how","about"];

export default function LegalScanLanding() {
  const navigate = useNavigate();
  const [active, setActive] = useState("home");
  const [modal, setModal] = useState(null);
  const [user, setUser] = useState(() => {
    try { return JSON.parse(localStorage.getItem("ls_user")) || null; } catch { return null; }
  });
  const [siData, setSiData] = useState({ email:"", password:"" });
  const [siLoading, setSiLoading] = useState(false);
  const [siMsg, setSiMsg] = useState(null);
  const [regData, setRegData] = useState({ firstName:"", lastName:"", email:"", password:"", confirm:"" });
  const [regLoading, setRegLoading] = useState(false);
  const [regMsg, setRegMsg] = useState(null);

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior:"smooth" });
    setActive(id);
  };

  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => entries.forEach(e => e.isIntersecting && setActive(e.target.id)),
      { threshold: 0.4 }
    );
    NAV_ITEMS.forEach(id => { const el = document.getElementById(id); if(el) obs.observe(el); });
    return () => obs.disconnect();
  }, []);

  useEffect(() => {
    document.body.style.overflow = modal ? "hidden" : "";
  }, [modal]);

  const closeModal = () => {
    setModal(null);
    setSiMsg(null); setRegMsg(null);
    setSiData({ email:"", password:"" });
    setRegData({ firstName:"", lastName:"", email:"", password:"", confirm:"" });
  };

  const saveUser = (userData, token) => {
    localStorage.setItem("ls_token", token);
    localStorage.setItem("ls_user", JSON.stringify(userData));
    setUser(userData);
  };

  const logout = () => {
    localStorage.removeItem("ls_token");
    localStorage.removeItem("ls_user");
    setUser(null);
  };

  const handleSignIn = async () => {
    setSiMsg(null);
    if (!siData.email || !siData.password) { setSiMsg({ type:"error", text:"Please fill in all fields." }); return; }
    setSiLoading(true);
    try {
      const res = await fetch(`${API}/signin`, { method:"POST", headers:{ "Content-Type":"application/json" }, body: JSON.stringify({ email: siData.email, password: siData.password }) });
      const data = await res.json();
      if (!res.ok) { setSiMsg({ type:"error", text: data.error }); return; }
      saveUser(data.user, data.token);
      setSiMsg({ type:"success", text:`Welcome back, ${data.user.firstName}! 🎉` });
      setTimeout(() => closeModal(), 1200);
    } catch {
      setSiMsg({ type:"error", text:"Cannot reach server. Make sure backend is running on port 5000." });
    } finally { setSiLoading(false); }
  };

  const handleRegister = async () => {
    setRegMsg(null);
    const { firstName, lastName, email, password, confirm } = regData;
    if (!firstName || !lastName || !email || !password || !confirm) { setRegMsg({ type:"error", text:"Please fill in all fields." }); return; }
    if (password.length < 8) { setRegMsg({ type:"error", text:"Password must be at least 8 characters." }); return; }
    if (password !== confirm) { setRegMsg({ type:"error", text:"Passwords do not match." }); return; }
    setRegLoading(true);
    try {
      const res = await fetch(`${API}/register`, { method:"POST", headers:{ "Content-Type":"application/json" }, body: JSON.stringify({ firstName, lastName, email, password }) });
      const data = await res.json();
      if (!res.ok) { setRegMsg({ type:"error", text: data.error }); return; }
      saveUser(data.user, data.token);
      setRegMsg({ type:"success", text:`Account created! Welcome, ${data.user.firstName}! 🎉` });
      setTimeout(() => closeModal(), 1200);
    } catch {
      setRegMsg({ type:"error", text:"Cannot reach server. Make sure backend is running on port 5000." });
    } finally { setRegLoading(false); }
  };

  return (
    <>
      <style>{G}</style>

      {/* NAV */}
      <nav className="nav">
        <div className="nav-logo" onClick={() => scrollTo("home")}>
          <div className="nav-logo-icon">⚖</div>
          <div className="nav-logo-text">Legal<span>Scan</span></div>
        </div>
        <div className="nav-links">
          {[["home","Home"],["features","Features"],["how","How It Works"],["about","About"]].map(([id,label]) => (
            <button key={id} className={`nav-link${active===id?" active":""}`} onClick={() => scrollTo(id)}>{label}</button>
          ))}
        </div>
        <div className="nav-auth">
          {user ? (
            <>
              <div className="user-chip">👤 {user.firstName} {user.lastName}</div>
              <button className="logout-btn" onClick={logout}>Sign Out</button>
            </>
          ) : (
            <>
              <button className="btn-ghost" onClick={() => setModal("signin")}>Sign In</button>
              <button className="btn-gold" onClick={() => setModal("register")}>Register</button>
            </>
          )}
        </div>
      </nav>

      {/* HOME */}
      <section id="home">
        <div className="section-inner">
          <div className="hero-grid">
            <div>
              <div className="hero-badge">⚖ AI-Powered Legal Document Reader</div>
              <h1 className="hero-h1">Decode Any Legal Document<em>Instantly.</em></h1>
              <p className="hero-sub">Transform handwritten or scanned legal documents into clear, structured information — contracts, NDAs, deeds, and more.</p>
              <button className="hero-cta" onClick={() => navigate("/scan")}>Start Scanning &nbsp;→</button>
              <div className="hero-stats">
                {[["99%","Accuracy"],["10+","Doc Types"],["24/7","Available"]].map(([n,l]) => (
                  <div key={l}><div className="hero-stat-num">{n}</div><div className="hero-stat-label">{l}</div></div>
                ))}
              </div>
            </div>
            <div style={{ position:"relative" }}>
              <div className="preview-window">
                <div className="preview-bar">
                  <div className="preview-dot" style={{ background:"#ff5f57" }}/>
                  <div className="preview-dot" style={{ background:"#febc2e" }}/>
                  <div className="preview-dot" style={{ background:"#28c840" }}/>
                  <span style={{ marginLeft:8,fontSize:12,color:"var(--text3)",fontFamily:"'JetBrains Mono',monospace" }}>Document Preview</span>
                </div>
                <div className="preview-body">
                  <div className="preview-lines">
                    {[100,80,92,65].map((w,i) => <div key={i} className="preview-line" style={{ width:`${w}%` }}/>)}
                  </div>
                  <div className="preview-card-inner">
                    <div className="preview-card-icon">📋</div>
                    <div>
                      <div className="preview-card-title">Non-Disclosure Agreement</div>
                      <div className="preview-card-sub">2 parties · Expires Dec 2026 · Low Risk</div>
                    </div>
                  </div>
                  <div style={{ display:"flex",gap:10,marginTop:14,flexWrap:"wrap" }}>
                    {["Parties","Clauses","Obligations","Risk"].map(t => (
                      <div key={t} style={{ padding:"5px 12px",background:"rgba(201,168,76,.1)",border:"1px solid var(--gold-border)",borderRadius:20,fontSize:11,color:"var(--gold)",fontFamily:"'JetBrains Mono',monospace" }}>{t}</div>
                    ))}
                  </div>
                </div>
              </div>
              <div style={{ position:"absolute",bottom:-14,right:-10,padding:"7px 14px",background:"rgba(42,143,127,.2)",border:"1px solid rgba(42,143,127,.4)",borderRadius:20,fontSize:11,color:"#4ecdb4",fontFamily:"'JetBrains Mono',monospace" }}>
                ✦ AI Processing Active
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FEATURES */}
      <section id="features">
        <div className="section-inner">
          <div className="section-header">
            <div className="section-tag">Why LegalScan</div>
            <h2 className="section-h2">Why Choose <span>LegalScan</span></h2>
            <p className="section-sub">Experience the future of legal document reading with advanced AI technology</p>
          </div>
          <div className="features-grid">
            {[
              { icon:"📸", title:"Smart Capture", text:"Upload or photograph any legal document with instant preview and quality enhancement." },
              { icon:"🤖", title:"AI Extraction", text:"Advanced vision AI processes handwritten or printed text with maximum accuracy." },
              { icon:"📋", title:"Document Cards", text:"Structured, easy-to-read display of parties, clauses, obligations, and key dates." },
              { icon:"⚠️", title:"Risk Analysis", text:"Instant risk-level assessment — low, medium, or high — with plain-English explanations." },
            ].map((f,i) => (
              <div key={i} className="feature-card">
                <div className="feature-icon">{f.icon}</div>
                <div className="feature-title">{f.title}</div>
                <div className="feature-text">{f.text}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section id="how">
        <div className="section-inner">
          <div className="section-header">
            <div className="section-tag">Process</div>
            <h2 className="section-h2">Simple <span>3-Step</span> Process</h2>
            <p className="section-sub">Get your legal document analyzed in seconds</p>
          </div>
          <div className="steps-wrap">
            {[
              { n:"1", title:"Upload Document", text:"Take a photo or upload an image of any legal document — contract, NDA, rental agreement, deed, or notice." },
              { n:"2", title:"AI Processing", text:"Our AI extracts and structures all key legal information: parties, dates, clauses, obligations, and risk level." },
              { n:"3", title:"Get Results", text:"View clear document cards with plain-English summaries, clause breakdowns, and export your results as JSON." },
            ].map((s,i) => (
              <div key={i} className="step-row">
                <div style={{ display:"flex",justifyContent:"center" }}>
                  <div className="step-num">{s.n}</div>
                </div>
                <div className="step-content">
                  <div className="step-title">{s.title}</div>
                  <div className="step-text">{s.text}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ABOUT */}
      <section id="about">
        <div className="section-inner">
          <div className="section-header">
            <div className="section-tag">Our Story</div>
            <h2 className="section-h2">About <span>LegalScan</span></h2>
            <p className="section-sub">Making legal documents accessible through technology</p>
          </div>
          <div className="about-grid">
            <div className="about-text">
              <p>LegalScan was built from a simple observation: millions of people sign legal documents they don't fully understand, leading to disputes, missed obligations, and costly mistakes.</p>
              <p>Our mission is to bridge this gap using cutting-edge AI and vision technology, making legal information clear and accessible to everyone — regardless of legal background or location.</p>
              <div className="about-stats">
                {[["50K+","Documents Scanned"],["99%","Extraction Accuracy"],["10+","Document Types"],["24/7","Availability"]].map(([n,l]) => (
                  <div key={l} className="about-stat">
                    <div className="about-stat-num">{n}</div>
                    <div className="about-stat-label">{l}</div>
                  </div>
                ))}
              </div>
            </div>
            <div className="about-quote">
              <div className="about-quote-text">Making legal documents readable — and understandable — for everyone.</div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <div className="cta-section">
        <div className="cta-box">
          <h2 className="cta-h2">Ready to Understand Your Documents?</h2>
          <p className="cta-sub">Start scanning legal documents with AI-powered clarity today.</p>
          <button className="cta-btn" onClick={() => navigate("/scan")}>Get Started Now &nbsp;→</button>
        </div>
      </div>

      {/* FOOTER */}
      <footer>
        <div className="footer-inner">
          <div className="footer-grid">
            <div>
              <div style={{ display:"flex",alignItems:"center",gap:10,marginBottom:12 }}>
                <div style={{ width:32,height:32,border:"1.5px solid var(--gold)",borderRadius:8,display:"flex",alignItems:"center",justifyContent:"center",fontSize:14,color:"var(--gold)" }}>⚖</div>
                <div className="footer-brand-name">Legal<span>Scan</span></div>
              </div>
              <div className="footer-brand-sub">Making legal documents readable for everyone, everywhere.</div>
            </div>
            {[["Product",["Features","How It Works","FAQ","Pricing"]],["Company",["About","Careers","Blog","Contact"]],["Legal",["Privacy","Terms","Security","Cookie Policy"]]].map(([title,links]) => (
              <div key={title}>
                <div className="footer-col-title">{title}</div>
                <div className="footer-links">
                  {links.map(l => <button key={l} className="footer-link">{l}</button>)}
                </div>
              </div>
            ))}
          </div>
          <div className="footer-bottom">
            <div className="footer-copy">© 2026 LegalScan. All rights reserved.</div>
            <div style={{ fontSize:12,color:"var(--text3)",fontFamily:"'JetBrains Mono',monospace" }}>AI-Powered · Built By Sandhya</div>
          </div>
        </div>
      </footer>

      {/* SIGN IN MODAL */}
      {modal === "signin" && (
        <div className="modal-overlay" onClick={closeModal}>
          <div className="modal" onClick={e => e.stopPropagation()}>
            <button className="modal-close" onClick={closeModal}>✕</button>
            <div className="modal-icon">🔐</div>
            <div className="modal-title">Welcome back</div>
            <div className="modal-sub">Sign in to your LegalScan account.</div>
            {siMsg && <div className={`alert ${siMsg.type}`}>{siMsg.text}</div>}
            <div className="form-group">
              <label className="form-label">Email Address</label>
              <input className="form-input" type="email" placeholder="you@example.com" value={siData.email} onChange={e => setSiData({...siData,email:e.target.value})} onKeyDown={e => e.key==="Enter" && handleSignIn()} />
            </div>
            <div className="form-group">
              <label className="form-label">Password</label>
              <input className="form-input" type="password" placeholder="••••••••" value={siData.password} onChange={e => setSiData({...siData,password:e.target.value})} onKeyDown={e => e.key==="Enter" && handleSignIn()} />
              <div className="form-forgot"><button>Forgot password?</button></div>
            </div>
            <button className="form-submit" onClick={handleSignIn} disabled={siLoading}>
              {siLoading ? <><span className="spinner"/>Signing in…</> : "Sign In →"}
            </button>
            <div className="modal-switch">Don't have an account? <button onClick={() => { setModal("register"); setSiMsg(null); }}>Create one</button></div>
          </div>
        </div>
      )}

      {/* REGISTER MODAL */}
      {modal === "register" && (
        <div className="modal-overlay" onClick={closeModal}>
          <div className="modal" onClick={e => e.stopPropagation()}>
            <button className="modal-close" onClick={closeModal}>✕</button>
            <div className="modal-icon">✨</div>
            <div className="modal-title">Create account</div>
            <div className="modal-sub">Join LegalScan and start analyzing documents.</div>
            {regMsg && <div className={`alert ${regMsg.type}`}>{regMsg.text}</div>}
            <div className="form-row">
              <div className="form-group">
                <label className="form-label">First Name</label>
                <input className="form-input" placeholder="John" value={regData.firstName} onChange={e => setRegData({...regData,firstName:e.target.value})} />
              </div>
              <div className="form-group">
                <label className="form-label">Last Name</label>
                <input className="form-input" placeholder="Doe" value={regData.lastName} onChange={e => setRegData({...regData,lastName:e.target.value})} />
              </div>
            </div>
            <div className="form-group">
              <label className="form-label">Email Address</label>
              <input className="form-input" type="email" placeholder="you@example.com" value={regData.email} onChange={e => setRegData({...regData,email:e.target.value})} />
            </div>
            <div className="form-group">
              <label className="form-label">Password</label>
              <input className="form-input" type="password" placeholder="Min. 8 characters" value={regData.password} onChange={e => setRegData({...regData,password:e.target.value})} />
            </div>
            <div className="form-group">
              <label className="form-label">Confirm Password</label>
              <input className="form-input" type="password" placeholder="••••••••" value={regData.confirm} onChange={e => setRegData({...regData,confirm:e.target.value})} onKeyDown={e => e.key==="Enter" && handleRegister()} />
            </div>
            <button className="form-submit" onClick={handleRegister} disabled={regLoading}>
              {regLoading ? <><span className="spinner"/>Creating account…</> : "Create Account →"}
            </button>
            <div className="modal-switch">Already have an account? <button onClick={() => { setModal("signin"); setRegMsg(null); }}>Sign in</button></div>
          </div>
        </div>
      )}
    </>
  );
}
