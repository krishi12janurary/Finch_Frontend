import { useEffect, useState, useRef } from "react";
import io from "socket.io-client"
import { Link, Outlet } from "react-router-dom";
import { useNavigate } from "react-router-dom";

import Plotly from "plotly.js-dist-min";
// import Buy_Sell from './Buy_Sell';

import InvestmentsReturnCalculator from './InvestmentsReturnCalculator';
import LiveMarket from "./LiveMarket";
import Dashboard from "./Dashboard";

const KEYFRAMES = `
  @keyframes fadeSlideUp {
    from { opacity: 0; transform: translateY(24px); }
    to   { opacity: 1; transform: translateY(0); }
  }
  @keyframes fadeSlideIn {
    from { opacity: 0; transform: translateX(-16px); }
    to   { opacity: 1; transform: translateX(0); }
  }
  @keyframes fadeIn {
    from { opacity: 0; }
    to   { opacity: 1; }
  }
  @keyframes scaleIn {
    from { opacity: 0; transform: scale(0.96); }
    to   { opacity: 1; transform: scale(1); }
  }
  @keyframes marketPulse {
    0%, 100% { transform: scale(1); opacity: 1; }
    50% { transform: scale(1.08); opacity: 0.8; }
  }
`;

if (typeof document !== "undefined" && !document.getElementById("finch-animations")) {
  const style = document.createElement("style");
  style.id = "finch-animations";
  style.textContent = KEYFRAMES;
  document.head.appendChild(style);
}

const C = {
  purple:      "#7C3AED",
  purpleLight: "#8B5CF6",
  purpleDark:  "#5B21B6",
  purpleBg:    "#F5F3FF",
  purpleMid:   "#EDE9FE",
  white:       "#FFFFFF",
  gray50:      "#F9FAFB",
  gray100:     "#F3F4F6",
  gray200:     "#E5E7EB",
  gray400:     "#9CA3AF",
  gray600:     "#4B5563",
  gray800:     "#1F2937",
  green:       "#10B981",
  greenBg:     "#ECFDF5",
  red:         "#EF4444",
  redBg:       "#FEF2F2",
};

const s = {
  shell: {
    display: "flex",
    minHeight: "100vh",
    background: "linear-gradient(135deg, #EDE9FE 0%, #F5F3FF 50%, #E0F2FE 100%)",
    fontFamily: "'Segoe UI', system-ui, -apple-system, sans-serif",
  },
  sidebar: (collapsed) => ({
    width: collapsed ? "0px" : "220px",
    minWidth: collapsed ? "0px" : "220px",
    minHeight: "100vh",
    background: C.white,
    borderRight: collapsed ? "none" : `1px solid ${C.gray200}`,
    display: "flex",
    flexDirection: "column",
    padding: "0",
    boxShadow: collapsed ? "none" : "2px 0 12px rgba(124,58,237,0.06)",
    flexShrink: 0,
    overflow: "hidden",
    transition: "width 0.2s ease, min-width 0.2s ease",
    animation: "fadeSlideIn 0.45s cubic-bezier(0.22,1,0.36,1) both",
  }),
  sidebarLogo: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    gap: "10px",
    padding: "18px 16px 16px",
    borderBottom: `1px solid ${C.gray100}`,
  },
  logoIcon: {
    width: "28px",
    height: "28px",
    background: "linear-gradient(135deg, #7C3AED, #5B21B6)",
    borderRadius: "8px",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    color: C.white,
    fontWeight: "700",
    fontSize: "13px",
  },
  logoName: {
    fontSize: "14px",
    fontWeight: "600",
    color: C.gray800,
    letterSpacing: "-0.01em",
  },
  collapseBtn: {
    width: "26px",
    height: "26px",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    background: "transparent",
    border: "none",
    borderRadius: "6px",
    cursor: "pointer",
    color: C.gray400,
    flexShrink: 0,
  },
  expandBtn: {
    position: "fixed",
    top: "18px",
    left: "14px",
    width: "32px",
    height: "32px",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    background: C.white,
    border: `1px solid ${C.gray200}`,
    borderRadius: "8px",
    cursor: "pointer",
    color: C.gray600,
    boxShadow: "0 2px 8px rgba(0,0,0,0.08)",
    zIndex: 10,
  },
  sidebarUser: {
    padding: "12px 16px",
    borderBottom: `1px solid ${C.gray100}`,
  },
  avatarRow: {
    display: "flex",
    alignItems: "center",
    gap: "9px",
  },
  avatar: {
    width: "32px",
    height: "32px",
    borderRadius: "50%",
    background: "linear-gradient(135deg, #7C3AED, #8B5CF6)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    color: C.white,
    fontWeight: "600",
    fontSize: "12px",
    flexShrink: 0,
  },
  avatarName: {
    fontSize: "13px",
    fontWeight: "600",
    color: C.gray800,
  },
  avatarSub: {
    fontSize: "10px",
    color: C.gray400,
    marginTop: "1px",
  },
  navList: {
    listStyle: "none",
    margin: "10px 0 0",
    padding: "0 10px",
    flex: 1,
  },
  navItem: (active) => ({
    display: "flex",
    alignItems: "center",
    gap: "9px",
    padding: "9px 10px",
    borderRadius: "8px",
    marginBottom: "2px",
    cursor: "pointer",
    fontSize: "13px",
    fontWeight: active ? "600" : "500",
    color: active ? C.purple : C.gray600,
    background: active ? C.purpleBg : "transparent",
    border: "none",
    width: "100%",
    textAlign: "left",
    transition: "all 0.15s",
  }),
  main: {
    flex: 1,
    padding: "28px 32px",
    overflowY: "auto",
  },
  pageHeader: {
    marginBottom: "20px",
  },
  pageTitle: {
    fontSize: "17px",
    fontWeight: "600",
    color: C.gray800,
    letterSpacing: "-0.01em",
    margin: 0,
  },
  pageSubtitle: {
    fontSize: "12px",
    color: C.gray400,
    marginTop: "2px",
  },
  cardGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
    gap: "16px",
    marginBottom: "24px",
  },
  card: {
    background: C.white,
    borderRadius: "16px",
    padding: "24px",
    boxShadow: "0 1px 3px rgba(0,0,0,0.06), 0 4px 16px rgba(124,58,237,0.05)",
    border: `1px solid ${C.gray100}`,
  },
  heroCard: {
    background: "linear-gradient(135deg, #7C3AED 0%, #5B21B6 100%)",
    borderRadius: "16px",
    padding: "28px",
    boxShadow: "0 8px 32px rgba(124,58,237,0.3)",
    color: C.white,
    gridColumn: "span 2",
  },
  heroLabel: {
    fontSize: "12px",
    fontWeight: "600",
    opacity: 0.75,
    textTransform: "uppercase",
    letterSpacing: "0.08em",
    marginBottom: "6px",
  },
  heroBalance: {
    fontSize: "40px",
    fontWeight: "800",
    letterSpacing: "-0.03em",
    marginBottom: "4px",
  },
  heroAccNum: {
    fontSize: "13px",
    opacity: 0.7,
    letterSpacing: "0.05em",
    marginBottom: "20px",
  },
  heroRow: {
    display: "flex",
    alignItems: "center",
    gap: "12px",
    flexWrap: "wrap",
  },
  statusBadge: {
    display: "inline-flex",
    alignItems: "center",
    gap: "5px",
    padding: "4px 10px",
    borderRadius: "20px",
    background: "rgba(255,255,255,0.2)",
    fontSize: "12px",
    fontWeight: "600",
  },
  addBalBtn: {
    padding: "8px 18px",
    background: "rgba(255,255,255,0.2)",
    border: "1.5px solid rgba(255,255,255,0.4)",
    borderRadius: "8px",
    color: C.white,
    fontSize: "13px",
    fontWeight: "600",
    cursor: "pointer",
    transition: "background 0.15s",
  },
  cardLabel: {
    fontSize: "11px",
    fontWeight: "700",
    color: C.gray400,
    textTransform: "uppercase",
    letterSpacing: "0.08em",
    marginBottom: "8px",
  },
  cardValue: {
    fontSize: "20px",
    fontWeight: "700",
    color: C.gray800,
  },
  cardIcon: {
    width: "40px",
    height: "40px",
    borderRadius: "10px",
    background: C.purpleBg,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontSize: "18px",
    marginBottom: "12px",
  },
  toast: (type) => ({
    display: "flex",
    alignItems: "center",
    gap: "10px",
    padding: "12px 16px",
    borderRadius: "10px",
    marginBottom: "20px",
    fontSize: "13px",
    fontWeight: "500",
    background: type === "success" ? C.greenBg : C.redBg,
    color: type === "success" ? C.green : C.red,
    border: `1px solid ${type === "success" ? "#A7F3D0" : "#FECACA"}`,
  }),
  overlay: {
    position: "fixed",
    inset: 0,
    background: "rgba(0,0,0,0.4)",
    backdropFilter: "blur(4px)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    zIndex: 1000,
    padding: "16px",
    animation: "fadeIn 0.2s ease both",
  },
  modal: {
    background: C.white,
    borderRadius: "16px",
    padding: "32px",
    width: "100%",
    maxWidth: "420px",
    boxShadow: "0 24px 64px rgba(0,0,0,0.2)",
    animation: "scaleIn 0.3s cubic-bezier(0.22,1,0.36,1) both",
  },
  modalTitle: {
    fontSize: "18px",
    fontWeight: "700",
    color: C.gray800,
    marginBottom: "4px",
  },
  modalSub: {
    fontSize: "13px",
    color: C.gray400,
    marginBottom: "24px",
  },
  modalDivider: {
    height: "1px",
    background: C.gray100,
    margin: "20px 0",
  },
  label: {
    display: "block",
    fontSize: "12px",
    fontWeight: "700",
    color: C.gray600,
    textTransform: "uppercase",
    letterSpacing: "0.06em",
    marginBottom: "7px",
  },
  input: {
    width: "100%",
    padding: "11px 14px",
    border: `1.5px solid ${C.gray200}`,
    borderRadius: "8px",
    fontSize: "14px",
    color: C.gray800,
    outline: "none",
    boxSizing: "border-box",
    background: C.gray50,
    marginBottom: "16px",
  },
  inputDisabled: {
    width: "100%",
    padding: "11px 14px",
    border: `1.5px solid ${C.gray100}`,
    borderRadius: "8px",
    fontSize: "14px",
    color: C.gray400,
    background: C.gray100,
    boxSizing: "border-box",
    marginBottom: "16px",
    cursor: "not-allowed",
  },
  modalFooter: {
    display: "flex",
    gap: "10px",
    justifyContent: "flex-end",
  },
  btnSecondary: {
    padding: "10px 20px",
    background: C.gray100,
    border: "none",
    borderRadius: "8px",
    fontSize: "14px",
    fontWeight: "600",
    color: C.gray600,
    cursor: "pointer",
  },
  btnPrimary: {
    padding: "10px 20px",
    background: "linear-gradient(135deg, #7C3AED, #5B21B6)",
    border: "none",
    borderRadius: "8px",
    fontSize: "14px",
    fontWeight: "600",
    color: C.white,
    cursor: "pointer",
  },
  pageEnter: {
    animation: "fadeSlideUp 0.45s cubic-bezier(0.22,1,0.36,1) both",
  },
  cardStagger0: {
    animation: "fadeSlideUp 0.45s cubic-bezier(0.22,1,0.36,1) 0.05s both",
  },
  cardStagger1: {
    animation: "fadeSlideUp 0.45s cubic-bezier(0.22,1,0.36,1) 0.15s both",
  },
  cardStagger2: {
    animation: "fadeSlideUp 0.45s cubic-bezier(0.22,1,0.36,1) 0.25s both",
  },
  transferCard: {
    background: C.white,
    borderRadius: "16px",
    padding: "28px",
    boxShadow: "0 1px 3px rgba(0,0,0,0.06)",
    border: `1px solid ${C.gray100}`,
    maxWidth: "480px",
  },
  balancePill: {
    display: "inline-flex",
    alignItems: "center",
    gap: "6px",
    padding: "6px 14px",
    background: C.purpleBg,
    borderRadius: "20px",
    fontSize: "13px",
    fontWeight: "600",
    color: C.purple,
    marginBottom: "24px",
  },
};

// ── Minimal line icons (no external deps, no emoji) ─────────────────────────
const IconHome = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M3 10.5L12 3l9 7.5" /><path d="M5 9.5V21h14V9.5" />
  </svg>
);
const IconSwap = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M7 4v13M7 17l-3-3M7 17l3-3" /><path d="M17 20V7M17 7l3 3M17 7l-3 3" />
  </svg>
);
const IconList = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M4 6h16M4 12h16M4 18h10" />
  </svg>
);
const IconChart = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M4 20V10M11 20V4M18 20v-7" />
  </svg>
);
const IconUser = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="8" r="4" /><path d="M4 21c0-4 4-6 8-6s8 2 8 6" />
  </svg>
);
const IconChevronLeft = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M15 18l-6-6 6-6" />
  </svg>
);
const IconChevronRight = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M9 18l6-6-6-6" />
  </svg>
);

const NAV = [
  { key: "dashboard",    label: "Dashboard",              icon: IconHome },
  { key: "transfer",     label: "Payment",                icon: IconSwap },
  { key: "transaction",  label: "My Transaction History", icon: IconList },
  { key: "livemarketupdates",label: "My Investments",     icon: IconChart },
  { key: "profile",      label: "Profile",                icon: IconUser },
];

const INVESTMENT_TABS = [
  { key: "livemarketupdates",    label: "View Market" },
  { key: "SectorInvestment", label: "MyPortfolio"}
  
];

function UserDashboard() {
  const [message, setmessage]         = useState("");
  const [messageType, setMessageType] = useState("error");
  const [showdashboard, setshowdashboard]     = useState(true);
  const [showprofile, setshowprofile]         = useState(false);
  const [showtransaction, setshowtransaction] = useState(false);
  const [Investment,setInvestment] = useState(false);
  const [AccountNum, setAccountNum]   = useState("");
  const [Balance, setBalance]         = useState("");
  const [Status, setStatus]           = useState("");
  const [username, setusername]       = useState("");
  const [showTransfer, setTransfer]   = useState(false);
  const [deposit_amt, setdeposit_amt] = useState("");
  const [user_wallet, setuser_wallet] = useState("");
  const [showModal, setShowModal]     = useState(false);
  const [InvestmentSubHeader,setInvestmentSubHeader] = useState("livemarketupdates");
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false); // needed for close/open toggle

  const navigate = useNavigate()

  const activeNav = showdashboard ? "dashboard"
    : showTransfer   ? "transfer"
    : showtransaction ? "transaction"
    : showprofile    ? "profile"
    : Investment ? "livemarketupdates"
    : "dashboard";

  function switchNav(key) {
    setshowdashboard(key === "dashboard");
    setTransfer(key === "transfer");
    setshowtransaction(key === "transaction");
    setshowprofile(key === "profile");
    setInvestment(key === "livemarketupdates");
    setmessage("");
  }

  useEffect(() => {
    async function fetchDashboard() {
      try {
        const response = await fetch("http://192.168.1.4:5000/user/dashboard", {
          method: "GET",
          credentials: "include"
        });
        if (response.ok) {
          const result = await response.json();
          setAccountNum(result.account_num);
          setBalance(result.balance);
          setStatus(result.account_status);
          setusername(result.username);
          setuser_wallet(result.user_wallet);
        }
      } catch (error) {
        setmessage("Internal Server Error");
        setMessageType("error");
        console.log("Error", error);
      }
    }
    fetchDashboard();
  }, []);

  const initials = username
    ? username.split(" ").map((n) => n[0]).join("").toUpperCase().slice(0, 2)
    : "U";

  return (
    <div style={s.shell}>

      {/* ── Sidebar ── */}
      <aside style={s.sidebar(sidebarCollapsed)}>
        <div style={s.sidebarLogo}>
          <div style={{ display: "flex", alignItems: "center", gap: "9px" }}>
            <div style={s.logoIcon}>F</div>
            <span style={s.logoName}>Finch</span>
          </div>
          <button
            style={s.collapseBtn}
            onClick={() => setSidebarCollapsed(true)}
            aria-label="Collapse sidebar"
          >
            <IconChevronLeft />
          </button>
        </div>

        <div style={s.sidebarUser}>
          <div style={s.avatarRow}>
            <div style={s.avatar}>{initials}</div>
            <div>
              <div style={s.avatarName}>{username}</div>
              <div style={s.avatarSub}>Savings Account</div>
            </div>
          </div>
        </div>

        <ul style={s.navList}>
          {NAV.map((item) => {
            const ItemIcon = item.icon;
            return (
              <li key={item.key}>
                <button
                  style={s.navItem(activeNav === item.key)}
                  onClick={() => {
                    switchNav(item.key)
                    navigate(`/user_account_dashboard/${item.key}`)
                  }}
                >
                  <ItemIcon />
                  {item.label}
                </button>
              </li>
            );
          })}
        </ul>
      </aside>

      {/* ── Reopen button when collapsed ── */}
      {sidebarCollapsed && (
        <button
          style={s.expandBtn}
          onClick={() => setSidebarCollapsed(false)}
          aria-label="Open sidebar"
        >
          <IconChevronRight />
        </button>
      )}

      {/* ── Main ── */}
      <main style={s.main}>

        {message && (
          <div style={s.toast(messageType)}>
            <span>{messageType === "success" ? "✓" : "✕"}</span>
            {message}
          </div>
        )}

        {Investment && (
          <div style={{ ...s.pageEnter }}>
            <nav style={{
              display: "flex",
              alignItems: "center",
              padding: "10px 0",
              marginBottom: "20px",
            }}>
              <span style={{
                fontSize: "13px",
                fontWeight: "600",
                color: C.purple,
                letterSpacing: "-0.01em",
              }}>Finch</span>
            </nav>
            <div style={{ display: "flex", gap: "8px", margin: "0 0 20px" }}>
              {INVESTMENT_TABS.map((tab) => (
                <button
                  key={tab.key}
                  style={s.navItem(InvestmentSubHeader === tab.key)}
                  onClick={() => {
                    setInvestmentSubHeader(tab.key)
                    navigate(`/user_account_dashboard/${tab.key}`)
                  }}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>
        )}
        <Outlet/>
      </main>

    </div>
  );
}

export default UserDashboard;