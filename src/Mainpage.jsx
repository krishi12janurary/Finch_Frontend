import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

function StyleTag() {
  return (
    <style>{`
      @keyframes gradientDrift {
        0%, 100% { background-position: 0% 50%; }
        50% { background-position: 100% 50%; }
      }
      @keyframes blobFloat {
        0%, 100% { transform: translate(0,0) scale(1); }
        33% { transform: translate(40px,-30px) scale(1.1); }
        66% { transform: translate(-30px,30px) scale(0.95); }
      }
      @keyframes fadeUp {
        from { opacity: 0; transform: translateY(24px); }
        to   { opacity: 1; transform: translateY(0); }
      }
      @keyframes modalPop {
        from { opacity: 0; transform: scale(0.92) translateY(10px); }
        to   { opacity: 1; transform: scale(1) translateY(0); }
      }
      @keyframes overlayFade {
        from { opacity: 0; }
        to   { opacity: 1; }
      }
      .finch-card {
        background: rgba(255,255,255,0.6);
        backdrop-filter: blur(18px);
        -webkit-backdrop-filter: blur(18px);
        border: 1px solid rgba(255,255,255,0.7);
        box-shadow: 0 20px 60px -20px rgba(120, 90, 200, 0.25);
      }
      .finch-input {
        width: 100%;
        height: 46px;
        padding: 0 16px;
        border-radius: 12px;
        border: 1px solid rgba(180,180,210,0.5);
        background: rgba(255,255,255,0.75);
        font-size: 15px;
        outline: none;
        transition: all 0.2s ease;
      }
      .finch-input:focus {
        border-color: #8b5cf6;
        box-shadow: 0 0 0 3px rgba(139,92,246,0.15);
      }
      .finch-btn {
        width: 100%;
        height: 48px;
        border: none;
        border-radius: 999px;
        background: linear-gradient(135deg, #8b5cf6, #6366f1);
        color: #fff;
        font-weight: 600;
        font-size: 15px;
        cursor: pointer;
        transition: transform 0.15s ease, box-shadow 0.2s ease;
        box-shadow: 0 10px 24px -8px rgba(99,102,241,0.5);
      }
      .finch-btn:hover { transform: translateY(-1px); }
      .finch-btn:disabled { opacity: 0.6; cursor: not-allowed; transform: none; }
      .feature-pill {
        display: flex; align-items: center; gap: 10px;
        padding: 10px 14px;
        background: rgba(255,255,255,0.55);
        border: 1px solid rgba(255,255,255,0.7);
        border-radius: 14px;
        font-size: 13px; color: #3d3a5a;
        backdrop-filter: blur(10px);
      }
    `}</style>
  );
}

function MainPage() {
  const [message, setmessage] = useState("");
  const [app_password, setapp_password] = useState("");
  const [confirm_password, setconfirm_password] = useState("");
  const [modal, setmodal] = useState(true);
  const [userinfo, setuserinfo] = useState(true); // was referenced but never declared
  const [modalMessage, setModalMessage] = useState("");
  const [modalSuccess, setModalSuccess] = useState(false);
  const navigate = useNavigate();

  
  async function account_details_submit(event) {
    event.preventDefault();
    try {
      const response = await fetch("http://localhost:5000/user/account_holder", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({ app_password })
      });
      if (response.status === 200) {
        const result = await response.json();
        setmessage("Account Founded");
        navigate("/user_account_dashboard");
      } else {
        setmessage("Account Not Found!");
      }
    } catch (error) {
      console.log("Error", error);
      setmessage("Internal Server Error");
    }
  }

  useEffect(() =>{
    async function AlreadyCreatedApp(){
      setModalMessage("");
      try{
          const response = await fetch("http://localhost:5000/user/create_password/mainpage",{
            method:"GET",
            credentials:"include"
          })
        if (response.ok){
          setmodal(false)
          setmessage("Password Already Created, Please enter the password before login into your dashboard!")
        }

      }
      catch(error){
        setmessage("error",error)
        

      }
    }
    AlreadyCreatedApp();

  },[])
  async function CreateAppPassword(event) {
    event.preventDefault();
    setModalMessage("");

    if (!app_password || !confirm_password) {
      setModalMessage("Please fill both fields.");
      return;
    }

    if (app_password !== confirm_password) {
      setModalMessage("Passwords do not match.");
      return;
    }

    try {
      const response = await fetch("http://localhost:5000/user/create_password/mainpage", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({ app_password })
      });

      if (response.ok) {
        setModalMessage("Password created successfully!");
        setModalSuccess(true);
        setapp_password("");
        setconfirm_password("");

        // give the user a moment to see the success message, then close modal
        setTimeout(() => {
          setmodal(false);
          setModalMessage("");
          setModalSuccess(false);
        }, 1500);
      } else {
        setModalMessage("Cannot Create Password!");
        setModalSuccess(false);
      }
    } catch (error) {
      console.log("Error", error);
      setModalMessage("Something went wrong. Please try again.");
      setModalSuccess(false);
    }
  }

 
  return (
    <>
      <StyleTag />
      <div style={styles.bgGradient}>
        <div style={{ ...styles.blob, ...styles.blobA }} />
        <div style={{ ...styles.blob, ...styles.blobB }} />
        <div style={{ ...styles.blob, ...styles.blobC }} />

        <div style={styles.wrap}>
          <div style={styles.grid}>
            {/* LEFT: pitch */}
            <div style={styles.pitch}>
              <div style={styles.logoRow}>
                <div style={styles.logoBox}>F</div>
                <span style={styles.logoText}>Finch</span>
              </div>
              <h1 style={styles.h1}>Your money, beautifully in one place.</h1>
              <p style={styles.lede}>
                Open your account, send money instantly, track every rupee,
                and grow with smart insights — all from one calm dashboard.
              </p>
              <div style={styles.features}>
                <div className="feature-pill">⚡ Instant transfers</div>
                <div className="feature-pill">🔒 Bank-grade security</div>
                <div className="feature-pill">📊 Smart insights</div>
                <div className="feature-pill">💳 Virtual cards</div>
              </div>
            </div>

            {/* RIGHT: account form */}
            <div className="finch-card" style={styles.formWrap}>
              <h2 style={styles.formTitle}>Visit Your Account</h2>
              <p style={styles.formSub}>Enter your account credentials to continue.</p>

              {message && <div style={styles.infoBox}>{message}</div>}

              <form onSubmit={account_details_submit} style={{ display: "grid", gap: 14 }}>
                <div>
                  <label style={styles.label}>Enter your Password</label>
                  <input
                    type="password"
                    className="finch-input"
                    placeholder="Enter your password"
                    value={app_password}
                    onChange={(event) => setapp_password(event.target.value)}
                    required
                  />
                </div>

                <button type="submit" className="finch-btn">Go →</button>

                <a href="/AccountCreation" style={styles.linkRow}>
                  Don't Have Account? <span style={styles.linkAccent}>Create Account</span>
                </a>
              </form>
            </div>
          </div>
        </div>
      </div>

      {/* ── Create App Password Modal ── */}
      {modal && (
        <div style={styles.overlay}>
          <div className="finch-card" style={styles.modalBox}>
            <h2 style={styles.formTitle}>Create Your App Password</h2>
            <p style={styles.formSub}>
              This is your first time here — set a password to secure your account.
            </p>

            {modalMessage && (
              <div style={{
                ...styles.infoBox,
                background: modalSuccess ? "rgba(16,185,129,0.12)" : "rgba(239,68,68,0.1)",
                color: modalSuccess ? "#047857" : "#b91c1c",
              }}>
                {modalMessage}
              </div>
            )}

            <form onSubmit={CreateAppPassword} style={{ display: "grid", gap: 14 }}>
              <div>
                <label style={styles.label}>Create Password</label>
                <input
                  type="password"
                  className="finch-input"
                  placeholder="Enter a new password"
                  value={app_password}
                  onChange={(event) => setapp_password(event.target.value)}
                  required
                />
              </div>

              <div>
                <label style={styles.label}>Confirm Password</label>
                <input
                  type="password"
                  className="finch-input"
                  placeholder="Re-enter your password"
                  value={confirm_password}
                  onChange={(event) => setconfirm_password(event.target.value)}
                  required
                />
              </div>

              <button type="submit" className="finch-btn" disabled={modalSuccess} onClick={(event) => CreateAppPassword(event)}>
                CREATE
              </button>
              {modalSuccess ? "✅ Password Created" : "Create Password"}
  
            </form>
          </div>
        </div>
      )}
    </>
  );
}

const styles = {
  bgGradient: {
    minHeight: "100vh",
    width: "100%",
    position: "relative",
    overflow: "hidden",
    background: "linear-gradient(135deg, #efe7ff 0%, #e3f1ff 35%, #e0f6ef 65%, #ffe9dc 100%)",
    backgroundSize: "300% 300%",
    animation: "gradientDrift 22s ease infinite",
    padding: "40px 20px",
    boxSizing: "border-box",
  },
  blob: {
    position: "absolute",
    borderRadius: "50%",
    filter: "blur(80px)",
    opacity: 0.5,
    zIndex: 0,
    animation: "blobFloat 18s ease-in-out infinite",
  },
  blobA: { width: 380, height: 380, top: -100, left: -80, background: "#c4b5fd" },
  blobB: { width: 420, height: 420, top: "35%", right: -120, background: "#a5f3d6", animationDelay: "-6s" },
  blobC: { width: 360, height: 360, bottom: -120, left: "30%", background: "#fdd8b5", animationDelay: "-12s" },

  wrap: { position: "relative", zIndex: 1, maxWidth: 1100, margin: "0 auto" },
  grid: {
    display: "grid",
    gridTemplateColumns: "1fr 420px",
    gap: 60,
    alignItems: "center",
    minHeight: "calc(100vh - 80px)",
  },
  pitch: { animation: "fadeUp 0.8s ease-out both" },
  logoRow: { display: "flex", alignItems: "center", gap: 12, marginBottom: 32 },
  logoBox: {
    width: 44, height: 44, borderRadius: 12,
    background: "linear-gradient(135deg, #8b5cf6, #6366f1)",
    color: "#fff", display: "flex", alignItems: "center", justifyContent: "center",
    fontWeight: 700, fontSize: 20,
    boxShadow: "0 8px 20px -6px rgba(99,102,241,0.6)",
  },
  logoText: { fontSize: 22, fontWeight: 700, color: "#2a2750", letterSpacing: -0.5 },
  h1: {
    fontSize: 48, lineHeight: 1.1, margin: "0 0 20px",
    color: "#1f1d3a", fontWeight: 700, letterSpacing: -1.5,
  },
  lede: { fontSize: 17, lineHeight: 1.6, color: "#5b577a", margin: "0 0 28px", maxWidth: 460 },
  features: { display: "flex", flexWrap: "wrap", gap: 10, maxWidth: 460 },

  formWrap: {
    borderRadius: 24,
    padding: 32,
    animation: "fadeUp 0.8s ease-out 0.15s both",
  },
  formTitle: { margin: "0 0 6px", fontSize: 24, fontWeight: 700, color: "#1f1d3a", letterSpacing: -0.5 },
  formSub: { margin: "0 0 22px", fontSize: 14, color: "#6b6889" },
  label: { display: "block", fontSize: 12, fontWeight: 500, color: "#6b6889", marginBottom: 6, marginLeft: 2 },
  infoBox: {
    padding: "10px 14px", borderRadius: 12, marginBottom: 14,
    background: "rgba(139,92,246,0.1)", color: "#5b21b6",
    fontSize: 13, textAlign: "center",
  },
  linkRow: {
    textAlign: "center", fontSize: 13, color: "#6b6889",
    textDecoration: "none", marginTop: 4,
  },
  linkAccent: { color: "#6366f1", fontWeight: 600 },

  overlay: {
    position: "fixed",
    top: 0, left: 0, right: 0, bottom: 0,
    background: "rgba(30, 20, 60, 0.45)",
    backdropFilter: "blur(4px)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    zIndex: 999,
    animation: "overlayFade 0.2s ease-out both",
  },
  modalBox: {
    width: "100%",
    maxWidth: 420,
    borderRadius: 24,
    padding: 32,
    margin: "0 20px",
    animation: "modalPop 0.25s ease-out both",
  },
};

export default MainPage;