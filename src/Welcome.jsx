import { useState, useEffect } from "react";
import { Navigate } from "react-router-dom";
import { useNavigate } from "react-router-dom";

function FinchStyle() {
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
      .finch-input:focus {
        outline: none !important;
        border-color: #8b5cf6 !important;
        box-shadow: 0 0 0 3px rgba(139,92,246,0.15) !important;
      }
      .finch-cta:hover:not(:disabled) { transform: translateY(-1px); box-shadow: 0 14px 30px -8px rgba(99,102,241,0.6); }
      .finch-cta { transition: all .2s ease; }
      .finch-cta:disabled { opacity: .5; cursor: not-allowed; }
    `}</style>
  );
}

function Welcome() {
  const [message, setmessage] = useState("");
  const [phone_num, setphone_num] = useState("");
  const [verified, setverified] = useState(false);
  const [otp, setotp] = useState("");
  const [sent, setsent] = useState(false);
  const [timer, settimer] = useState(300); // 5 minutes
  const [disabled, setdisabled] = useState(false);
  const [kycid, setkycid] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    async function verifyOTP() {
      try {
        const response = await fetch("http://192.168.1.4:5000/user/otp_verification", {
          method: "GET",
          headers: { "Content-Type": "application/json" },
          credentials: "include",
        });
        const result = await response.json();
        if (response.status === 200) {
          setsent(true);
          setmessage("OTP has been sent!");
        } else if (response.status === 202) {
          setmessage("OTP verified, Verifying you!");
          navigate("/KycVerification");
        } else if (response.status === 400) {
          setsent(false);
          setmessage("OTP verification failed. Please try again.");
        } else if (response.status === 404) {
          setsent(false);
          setmessage("Phone number not found. Please check and try again.");
        } else if (response.status === 401) {
          setsent(false);
          setmessage("Unauthorized User, your identity is not matching ");
        }
      } catch (error) {
        setsent(false);
        setmessage("An error occurred during OTP verification. Please try again later.");
      }
    }

    verifyOTP();
  }, []);

  useEffect(() => {
    if (timer <= 0) {
      setdisabled(false);
      return;
    }
    const interval = setInterval(() => {
      settimer((prev) => prev - 1);
    }, 1000);
    return () => clearInterval(interval);
  }, [timer]);

  const minutes = Math.floor(timer / 60);
  const seconds = timer % 60;

  async function sendOTP(event) {
    event.preventDefault();
    try {
      const response = await fetch("http://192.168.1.4:5000/user/otp_authentication", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({ otp }),
      });
      if (response.ok) {
        setmessage("OTP is verified successfully!");
        setverified(true);
      }
    } catch (error) {
      setmessage("An error occurred while sending OTP. Please try again later.");
    }
  }

  if (sent) {
    return (
      <>
        <FinchStyle />
        <div style={pageBg}>
          <div style={{ ...blob, ...blobA }} />
          <div style={{ ...blob, ...blobB }} />
          <div style={{ ...blob, ...blobC }} />

          <div style={pageWrap}>
            <div style={brandRow}>
              <div style={logoBox}>F</div>
              <div style={logoText}>Finch</div>
            </div>

            <div style={{ ...glassCard, animation: "fadeUp .6s ease both" }}>
              {verified && (
                <div style={{ textAlign: "center" }}>
                  <div style={{ ...iconCircle, margin: "0 auto 18px", background: "linear-gradient(135deg, #a7f3d0, #6ee7b7)" }}>✓</div>
                  <h2 style={heroH1}>Verified!</h2>
                  <p style={heroLede}>{message}</p>
                </div>
              )}

              {!verified && (
                <form onSubmit={sendOTP}>
                  <div style={{ textAlign: "center", marginBottom: 24 }}>
                    <div style={{ ...iconCircle, margin: "0 auto 16px" }}>📧</div>
                    <h2 style={heroH1}>Check your inbox</h2>
                    <p style={heroLede}>
                      We have sent you an OTP to your mail. Please check your
                      inbox and enter the code below.
                    </p>
                  </div>

                  {message && <div style={infoBox}>{message}</div>}

                  <label style={lbl}>Enter your OTP</label>
                  <input
                    type="password"
                    placeholder="Enter your OTP"
                    value={otp}
                    onChange={(event) => setotp(event.target.value)}
                    style={{ ...inp, textAlign: "center", letterSpacing: 6, fontSize: 18 }}
                    className="finch-input"
                  />

                  <div style={timerRow}>
                    <span style={{ fontSize: 13, color: "#7a7596" }}>Time left</span>
                    <span style={timerPill}>
                      {minutes}:{seconds.toString().padStart(2, "0")}
                    </span>
                  </div>

                  <button
                    type="submit"
                    disabled={disabled}
                    style={{ ...submitBtn, width: "100%", marginTop: 18 }}
                    className="finch-cta"
                  >
                    Verify OTP
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </>
    );
  }

  return (
    <>
      <FinchStyle />
      <div style={pageBg}>
        <div style={{ ...blob, ...blobA }} />
        <div style={{ ...blob, ...blobB }} />
        <div style={{ ...blob, ...blobC }} />

        <div style={pageWrap}>
          <div style={brandRow}>
            <div style={logoBox}>F</div>
            <div style={logoText}>Finch</div>
          </div>

          <div style={{ ...glassCard, textAlign: "center", animation: "fadeUp .6s ease both" }}>
            <div style={{ ...iconCircle, margin: "0 auto 16px" }}>⏳</div>
            <h2 style={heroH1}>Just a moment…</h2>
            {message && <p style={heroLede}>{message}</p>}
          </div>
        </div>
      </div>
    </>
  );
}

const pageBg = {
  minHeight: "100vh", width: "100%", position: "relative", overflow: "hidden",
  background: "linear-gradient(135deg, #e3f1ff 0%, #efe7ff 35%, #e0f6ef 65%, #ffe9dc 100%)",
  backgroundSize: "300% 300%",
  animation: "gradientDrift 22s ease infinite",
  padding: "40px 20px", boxSizing: "border-box",
  display: "flex", alignItems: "center", justifyContent: "center",
};
const blob = { position: "absolute", borderRadius: "50%", filter: "blur(80px)", opacity: 0.5, zIndex: 0, animation: "blobFloat 18s ease-in-out infinite" };
const blobA = { width: 380, height: 380, top: -100, right: -80, background: "#c4b5fd" };
const blobB = { width: 420, height: 420, top: "40%", left: -120, background: "#a5f3d6", animationDelay: "-6s" };
const blobC = { width: 360, height: 360, bottom: -120, right: "20%", background: "#fdd8b5", animationDelay: "-12s" };

const pageWrap = { position: "relative", zIndex: 1, maxWidth: 480, width: "100%", margin: "0 auto" };
const brandRow = { display: "flex", alignItems: "center", gap: 12, marginBottom: 24, justifyContent: "center" };
const logoBox = { width: 44, height: 44, borderRadius: 12, background: "linear-gradient(135deg, #8b5cf6, #6366f1)", color: "#fff", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 700, fontSize: 20, boxShadow: "0 8px 20px -6px rgba(99,102,241,0.6)" };
const logoText = { fontSize: 22, fontWeight: 700, color: "#2a2750", letterSpacing: -0.5 };

const glassCard = {
  background: "rgba(255,255,255,0.65)",
  backdropFilter: "blur(18px)",
  WebkitBackdropFilter: "blur(18px)",
  border: "1px solid rgba(255,255,255,0.7)",
  boxShadow: "0 20px 60px -20px rgba(120, 90, 200, 0.25)",
  borderRadius: 24,
  padding: 36,
};

const iconCircle = { width: 64, height: 64, borderRadius: "50%", background: "linear-gradient(135deg, #ede9fe, #dbeafe)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 28, color: "#fff" };
const heroH1 = { fontSize: 26, fontWeight: 700, color: "#1f1d3a", letterSpacing: -0.5, marginBottom: 10 };
const heroLede = { fontSize: 14, color: "#5b577a", lineHeight: 1.6, margin: "0 0 14px" };
const infoBox = { padding: "10px 14px", borderRadius: 12, marginBottom: 14, background: "rgba(139,92,246,0.1)", color: "#5b21b6", fontSize: 13, textAlign: "center" };

const lbl = { display: "block", fontSize: 13, fontWeight: 500, color: "#3d3a5a", marginBottom: 6 };
const inp = { width: "100%", boxSizing: "border-box", borderRadius: 12, border: "1px solid rgba(180,180,210,0.5)", padding: "12px 14px", background: "rgba(255,255,255,0.8)", color: "#1f1d3a", transition: "all .2s ease" };

const timerRow = { display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: 12 };
const timerPill = { padding: "4px 12px", borderRadius: 999, background: "rgba(139,92,246,0.12)", color: "#6d28d9", fontWeight: 600, fontSize: 13, fontVariantNumeric: "tabular-nums" };

const submitBtn = { background: "linear-gradient(135deg, #8b5cf6, #6366f1)", border: "none", color: "#fff", borderRadius: 999, padding: "12px 28px", fontWeight: 600, fontSize: 15, cursor: "pointer", boxShadow: "0 10px 24px -8px rgba(99,102,241,0.5)" };

export default Welcome;
