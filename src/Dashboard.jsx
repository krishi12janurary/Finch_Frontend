import { useEffect, useState } from "react";
import {
  Wallet,
  Landmark,
  Plus,
  X,
  ArrowDownLeft,
  ArrowUpRight,
  CheckCircle2,
  AlertCircle,
} from "lucide-react";


const FONT_IMPORT = `@import url('https://fonts.googleapis.com/css2?family=Sora:wght@600;700;800&family=Inter:wght@400;500;600&family=IBM+Plex+Mono:wght@500;600&display=swap');`;

function Dashboard() {
  const [AccountNum, setAccountNum] = useState("");
  const [Balance, setBalance] = useState("");
  const [Status, setStatus] = useState("");
  const [username, setusername] = useState("");
  // const [user_wallet, setuser_wallet] = useState("");
  const [showdashboard, setshowdashboard] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [deposit_amt, setdeposit_amt] = useState("");
  const [message, setmessage] = useState("");
  const [messageType, setMessageType] = useState("");
  const [transactionlist, settransactionlist] = useState([]);

  useEffect(() => {
    async function fetchDashboard() {
      try {
        const response = await fetch("http://localhost:5000/user/dashboard", {
          method: "GET",
          credentials: "include",
        });
        if (response.ok) {
          const result = await response.json();
          setAccountNum(result.account_num);
          setBalance(result.balance);
          setStatus(result.account_status);
          setusername(result.username);
          // setuser_wallet(result.user_wallet);
          settransactionlist(result.transaction_data);
        }
      } catch (error) {
        setmessage("Internal Server Error");
        setMessageType("error");
        console.log("Error", error);
      }
    }
    fetchDashboard();
  }, []);

  async function AddBalance(event) {
    event.preventDefault();
    try {
      const response = await fetch("http://localhost:5000/user/add_balance_route", {
        method: "POST",
        credentials: "include",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ deposit_amt }),
      });
      if (response.ok) {
        const result = await response.json();
        // setuser_wallet(result.user_wallet);
        setBalance(result.balance);
        setmessage("Balance added successfully!");
        setMessageType("success");
        setShowModal(false);
        setdeposit_amt("");
      } else {
        setmessage("Invalid credentials");
        setMessageType("error");
      }
    } catch (error) {
      setmessage("Internal Server Error");
      setMessageType("error");
      console.log("Error", error);
    }
  }

  const initials = username
    ? username.split(" ").map((n) => n[0]).join("").toUpperCase().slice(0, 2)
    : "U";

  const money = (n) => {
    const num = Number(n);
    if (Number.isNaN(num)) return n;
    return num.toLocaleString("en-IN", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  };

  const maskedAccount =
    AccountNum ? "•••• " + String(AccountNum).slice(-4) : "";

  return (
    <div style={styles.page}>
      <style>{`
        ${FONT_IMPORT}
        * { box-sizing: border-box; }
        .db-root { font-family: 'Inter', ui-sans-serif, system-ui, sans-serif; }
        .db-display { font-family: 'Sora', ui-sans-serif, system-ui, sans-serif; }
        .db-mono { font-family: 'IBM Plex Mono', ui-monospace, monospace; }

        @keyframes db-rise { from { opacity:0; transform: translateY(14px); } to { opacity:1; transform: translateY(0); } }
        @keyframes db-pop   { from { opacity:0; transform: scale(0.96); } to { opacity:1; transform: scale(1); } }
        @keyframes db-fade  { from { opacity:0; } to { opacity:1; } }
        @keyframes db-drift {
          0% { transform: translate(0,0) scale(1); }
          50% { transform: translate(3%, -4%) scale(1.07); }
          100% { transform: translate(0,0) scale(1); }
        }
        @keyframes db-pulse { 0%,100% { opacity:1; } 50% { opacity:0.45; } }

        .db-fade { opacity:0; animation: db-rise 0.55s ease forwards; }
        .db-mesh { animation: db-drift 9s ease-in-out infinite; }
        .db-dot { animation: db-pulse 1.8s ease-in-out infinite; }

        .db-add-btn { transition: background 0.2s ease, transform 0.2s ease; }
        .db-add-btn:hover { background: rgba(255,255,255,0.3); transform: translateY(-1px); }

        .db-side-card { transition: transform 0.22s ease, box-shadow 0.22s ease; }
        .db-side-card:hover { transform: translateY(-3px); box-shadow: 0 18px 34px -18px rgba(30,20,90,0.25); }

        .db-row { transition: background 0.15s ease; }
        .db-row:hover { background: #FAF9FF; }

        .db-overlay { animation: db-fade 0.2s ease both; }
        .db-modal { animation: db-pop 0.25s cubic-bezier(0.22,1,0.36,1) both; }

        .db-input:focus { outline: none; border-color: #6D5BF0 !important; background: #fff !important; }

        .db-btn-primary { transition: transform 0.2s ease, box-shadow 0.2s ease; }
        .db-btn-primary:hover { transform: translateY(-1px); box-shadow: 0 14px 26px -12px rgba(76,63,215,0.5); }

        .db-close-btn { transition: background 0.15s ease; }
        .db-close-btn:hover { background: #F3F0FF; }

        @media (max-width: 760px) {
          .db-grid { grid-template-columns: 1fr !important; }
          .db-hero { grid-column: span 1 !important; }
        }
      `}</style>

      <div className="db-root">
        {/* NAV */}
        <nav style={styles.nav}>
          <div style={styles.navInner}>
            <div style={styles.logoWrap}>
              <div style={styles.logoMark} className="db-display">F</div>
              <span className="db-display" style={styles.logoWord}>Finch</span>
            </div>
            <div style={styles.avatar} className="db-display">{initials}</div>
          </div>
        </nav>

        <main style={styles.main}>
          {/* TOAST — reflects message/messageType state */}
          {message && (
            <div
              className="db-fade"
              style={{
                ...styles.toast,
                background: messageType === "success" ? "#ECFDF5" : "#FEF2F2",
                color: messageType === "success" ? "#0E9F5F" : "#DC2626",
                border: `1px solid ${messageType === "success" ? "#A7F3D0" : "#FECACA"}`,
              }}
            >
              {messageType === "success" ? <CheckCircle2 size={16} /> : <AlertCircle size={16} />}
              {message}
            </div>
          )}

          {showdashboard && (
            <>
              <div className="db-fade" style={{ animationDelay: "0ms" }}>
                <p style={styles.eyebrow}>Good day</p>
                <h1 className="db-display" style={styles.greeting}>
                  Welcome back, {username || "there"}
                </h1>
              </div>

              <div className="db-grid" style={styles.grid}>
                {/* BALANCE — signature mesh card */}
                <div className="db-hero db-fade" style={{ ...styles.heroCard, animationDelay: "80ms" }}>
                  <div className="db-mesh" style={styles.mesh} />
                  <div style={styles.heroContent}>
                    <div style={styles.heroTop}>
                      <span style={styles.heroLabel}>Current balance</span>
                      <span style={styles.statusBadge}>
                        <span className="db-dot" style={styles.statusDot} /> {Status}
                      </span>
                    </div>
                    <div className="db-mono" style={styles.heroBalance}>₹{money(Balance)}</div>
                    <div style={styles.heroSub}>Account · {maskedAccount}</div>
                    {/* <button
                      className="db-add-btn"
                      style={styles.addBalBtn}
                      onClick={() => setShowModal(true)}
                    >
                      <Plus size={15} /> Add from wallet
                    </button> */}
                  </div>
                </div>

                {/* WALLET
                <div className="db-side-card db-fade" style={{ ...styles.sideCard, animationDelay: "160ms" }}>
                  <div style={{ ...styles.sideIconBadge, background: "#EFEBFF", color: "#6D5BF0" }}>
                    <Wallet size={18} strokeWidth={2.2} />
                  </div>
                  <div style={styles.sideLabel}>Wallet balance</div>
                  <div className="db-mono" style={styles.sideValue}>₹{money(user_wallet)}</div>
                </div> */}

                {/* ACCOUNT TYPE */}
                <div className="db-side-card db-fade" style={{ ...styles.sideCard, animationDelay: "220ms" }}>
                  <div style={{ ...styles.sideIconBadge, background: "#DBEAFE", color: "#1D4ED8" }}>
                    <Landmark size={18} strokeWidth={2.2} />
                  </div>
                  <div style={styles.sideLabel}>Account type</div>
                  <div className="db-mono" style={styles.sideValue}>Savings</div>
                </div>
              </div>
            </>
          )}

          {/* RECENT ACTIVITY */}
          <div className="db-fade" style={{ ...styles.activityCard, animationDelay: "300ms" }}>
            <div style={styles.activityHeader}>
              <h3 className="db-display" style={styles.activityTitle}>Recent transaction activity</h3>
            </div>

            {transactionlist.length > 0 ? (
              <div>
                {transactionlist.map((tx, index) => (
                  <div key={index} className="db-row" style={styles.activityRow}>
                    <div style={styles.activityLeft}>
                      <div style={styles.activityIconWrap}>
                        <ArrowUpRight size={15} color="#DC2626" />
                      </div>
                      <div>
                        <div style={styles.activityName}>{tx.category}</div>
                        <div style={styles.activityMeta}>{tx.timestamp}</div>
                        
                        
                      </div>
                    </div>
                    <div style={styles.activityMeta}>{tx.transaction_type}</div>
                    <div className="db-mono" style={styles.activityAmount}>
                      -₹{money(Math.abs(tx.amount))}
                    </div>
                    
                  </div>
                ))}
              </div>
            ) : (
              <p style={styles.emptyState}>No recent transactions.</p>
            )}
          </div>
        </main>

        {/* ADD BALANCE MODAL */}
        {showModal && (
          <div className="db-overlay" style={styles.overlay} onClick={() => setShowModal(false)}>
            <div className="db-modal" style={styles.modal} onClick={(e) => e.stopPropagation()}>
              <div style={styles.modalHeader}>
                <div>
                  <div className="db-display" style={styles.modalTitle}>Add to account</div>
                  <div style={styles.modalSub}>Transfer funds from your wallet to your account balance.</div>
                </div>
                <button
                  className="db-close-btn"
                  style={styles.closeBtn}
                  onClick={() => setShowModal(false)}
                  aria-label="Close"
                  type="button"
                >
                  <X size={16} color="#6B6785" />
                </button>
              </div>

              <form onSubmit={AddBalance}>
                <label style={styles.label}>Current wallet balance</label>
                <input className="db-input" style={styles.inputDisabled} type="text" value={user_wallet} disabled />

                <label style={styles.label}>Deposit amount</label>
                <input
                  className="db-input"
                  style={styles.input}
                  type="number"
                  placeholder="Enter amount"
                  value={deposit_amt}
                  onChange={(event) => setdeposit_amt(event.target.value)}
                  required
                />

                <div style={styles.modalFooter}>
                  <button type="button" style={styles.btnSecondary} onClick={() => setShowModal(false)}>
                    Cancel
                  </button>
                  <button type="submit" className="db-btn-primary" style={styles.btnPrimary}>
                    Add balance
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}

        <footer style={styles.footer}>© 2026 Finch App</footer>
      </div>
    </div>
  );
}

export default Dashboard;

const styles = {
  page: { minHeight: "100vh", background: "#F6F5FC", color: "#16132B" },
  nav: {
    position: "sticky",
    top: 0,
    zIndex: 10,
    background: "rgba(246,245,252,0.85)",
    backdropFilter: "blur(10px)",
    borderBottom: "1px solid #EAE7F7",
  },
  navInner: {
    maxWidth: 960,
    margin: "0 auto",
    padding: "14px 24px",
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
  },
  logoWrap: { display: "flex", alignItems: "center", gap: 10 },
  logoMark: {
    width: 34,
    height: 34,
    borderRadius: 10,
    background: "linear-gradient(135deg, #6D5BF0, #8B7CF6)",
    color: "#fff",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontWeight: 700,
    fontSize: 17,
    boxShadow: "0 6px 14px -4px rgba(109,91,240,0.55)",
  },
  logoWord: { fontWeight: 700, fontSize: 18, letterSpacing: "-0.01em" },
  avatar: {
    width: 34,
    height: 34,
    borderRadius: "50%",
    background: "#16132B",
    color: "#fff",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontSize: 13,
    fontWeight: 700,
  },
  main: { maxWidth: 960, margin: "0 auto", padding: "32px 24px 60px" },
  toast: {
    display: "flex",
    alignItems: "center",
    gap: 8,
    fontSize: 13.5,
    fontWeight: 600,
    padding: "11px 16px",
    borderRadius: 12,
    marginBottom: 20,
  },
  eyebrow: { fontSize: 13, fontWeight: 600, color: "#6D5BF0", letterSpacing: "0.02em", margin: 0 },
  greeting: { fontSize: 27, fontWeight: 700, letterSpacing: "-0.02em", margin: "4px 0 22px" },
  grid: {
    display: "grid",
    gridTemplateColumns: "1.3fr 1fr 1fr",
    gap: 16,
    marginBottom: 28,
  },
  heroCard: {
    position: "relative",
    overflow: "hidden",
    borderRadius: 20,
    padding: "26px 26px",
    background: "linear-gradient(135deg, #6D5BF0 0%, #4C3FD7 55%, #3730A3 100%)",
    boxShadow: "0 22px 46px -20px rgba(76,63,215,0.55)",
  },
  mesh: {
    position: "absolute",
    width: 220,
    height: 220,
    borderRadius: "50%",
    top: -70,
    right: -50,
    background: "radial-gradient(circle, rgba(255,255,255,0.25), transparent 70%)",
    pointerEvents: "none",
  },
  heroContent: { position: "relative", zIndex: 1 },
  heroTop: { display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 10 },
  heroLabel: { color: "rgba(255,255,255,0.78)", fontSize: 12.5, fontWeight: 500 },
  statusBadge: {
    display: "inline-flex",
    alignItems: "center",
    gap: 6,
    fontSize: 11.5,
    fontWeight: 600,
    color: "#fff",
    background: "rgba(255,255,255,0.18)",
    padding: "4px 10px",
    borderRadius: 999,
    textTransform: "capitalize",
  },
  statusDot: { width: 6, height: 6, borderRadius: "50%", background: "#4ADE80", display: "inline-block" },
  heroBalance: { fontSize: 36, fontWeight: 600, color: "#fff", letterSpacing: "-0.01em", lineHeight: 1.1 },
  heroSub: { marginTop: 8, marginBottom: 18, fontSize: 12.5, color: "rgba(255,255,255,0.7)" },
  addBalBtn: {
    display: "inline-flex",
    alignItems: "center",
    gap: 6,
    fontSize: 13,
    fontWeight: 600,
    color: "#fff",
    background: "rgba(255,255,255,0.2)",
    border: "1.5px solid rgba(255,255,255,0.35)",
    borderRadius: 10,
    padding: "9px 16px",
    cursor: "pointer",
  },
  sideCard: {
    background: "#fff",
    border: "1px solid #EEECF9",
    borderRadius: 20,
    padding: "22px 20px",
  },
  sideIconBadge: {
    width: 38,
    height: 38,
    borderRadius: 11,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 14,
  },
  sideLabel: { fontSize: 12, fontWeight: 600, color: "#8B87A3", textTransform: "uppercase", letterSpacing: "0.04em", marginBottom: 6 },
  sideValue: { fontSize: 19, fontWeight: 600, color: "#16132B" },
  activityCard: {
    background: "#fff",
    border: "1px solid #EEECF9",
    borderRadius: 18,
    padding: "6px 8px 6px",
  },
  activityHeader: { padding: "14px 14px 6px" },
  activityTitle: { fontSize: 16, fontWeight: 700, margin: 0 },
  activityRow: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    padding: "12px 14px",
    borderRadius: 12,
  },
  activityLeft: { display: "flex", alignItems: "center", gap: 12 },
  activityIconWrap: {
    width: 32,
    height: 32,
    borderRadius: 10,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    flexShrink: 0,
  },
  activityName: { fontSize: 13.5, fontWeight: 600, color: "#16132B", textTransform: "capitalize" },
  activityMeta: { fontSize: 11.5, color: "#9B97B5", marginTop: 1 },
  activityAmount: { fontSize: 13.5, fontWeight: 600, whiteSpace: "nowrap" },
  emptyState: { fontSize: 13.5, color: "#9B97B5", padding: "18px 14px 22px" },
  footer: { textAlign: "center", padding: "24px", fontSize: 12.5, color: "#9B97B5" },

  overlay: {
    position: "fixed",
    inset: 0,
    background: "rgba(22,19,43,0.45)",
    backdropFilter: "blur(3px)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    zIndex: 1000,
    padding: 16,
  },
  modal: {
    background: "#fff",
    borderRadius: 20,
    padding: 26,
    width: "100%",
    maxWidth: 400,
    boxShadow: "0 30px 70px -20px rgba(30,20,90,0.4)",
  },
  modalHeader: { display: "flex", alignItems: "flex-start", justifyContent: "space-between", marginBottom: 20 },
  modalTitle: { fontSize: 17, fontWeight: 700, marginBottom: 4 },
  modalSub: { fontSize: 12.5, color: "#8B87A3", maxWidth: 280, lineHeight: 1.4 },
  closeBtn: {
    width: 30,
    height: 30,
    borderRadius: 9,
    border: "none",
    background: "#F6F5FC",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    cursor: "pointer",
    flexShrink: 0,
  },
  label: {
    display: "block",
    fontSize: 11.5,
    fontWeight: 700,
    color: "#4A4568",
    textTransform: "uppercase",
    letterSpacing: "0.05em",
    marginBottom: 7,
  },
  input: {
    width: "100%",
    padding: "11px 14px",
    border: "1.5px solid #E1DDF4",
    borderRadius: 10,
    fontSize: 14,
    color: "#16132B",
    outline: "none",
    boxSizing: "border-box",
    background: "#F9F8FE",
    marginBottom: 16,
  },
  inputDisabled: {
    width: "100%",
    padding: "11px 14px",
    border: "1.5px solid #EEECF9",
    borderRadius: 10,
    fontSize: 14,
    color: "#9B97B5",
    background: "#F6F5FC",
    boxSizing: "border-box",
    marginBottom: 16,
    cursor: "not-allowed",
  },
  modalFooter: { display: "flex", gap: 10, justifyContent: "flex-end" },
  btnSecondary: {
    padding: "10px 18px",
    background: "#F3F0FF",
    border: "none",
    borderRadius: 10,
    fontSize: 13.5,
    fontWeight: 600,
    color: "#4A4568",
    cursor: "pointer",
  },
  btnPrimary: {
    padding: "10px 20px",
    background: "linear-gradient(135deg, #6D5BF0, #4C3FD7)",
    border: "none",
    borderRadius: 10,
    fontSize: 13.5,
    fontWeight: 700,
    color: "#fff",
    cursor: "pointer",
  },
};