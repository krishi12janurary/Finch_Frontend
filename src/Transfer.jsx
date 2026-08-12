import {useEffect,useState} from "react";
import { useLocation, useNavigate } from "react-router-dom";
import QrCodeScanner from "./QrCodeScanner";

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
  sidebar: {
    width: "240px",
    minHeight: "100vh",
    background: C.white,
    borderRight: `1px solid ${C.gray200}`,
    display: "flex",
    flexDirection: "column",
    padding: "0",
    boxShadow: "2px 0 12px rgba(124,58,237,0.06)",
    flexShrink: 0,
    animation: "fadeSlideIn 0.45s cubic-bezier(0.22,1,0.36,1) both",
  },
  sidebarLogo: {
    display: "flex",
    alignItems: "center",
    gap: "10px",
    padding: "24px 20px 20px",
    borderBottom: `1px solid ${C.gray100}`,
  },
  logoIcon: {
    width: "36px",
    height: "36px",
    background: "linear-gradient(135deg, #7C3AED, #5B21B6)",
    borderRadius: "10px",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    color: C.white,
    fontWeight: "800",
    fontSize: "16px",
  },
  logoName: {
    fontSize: "18px",
    fontWeight: "700",
    color: C.gray800,
    letterSpacing: "-0.01em",
  },
  sidebarUser: {
    padding: "16px 20px",
    borderBottom: `1px solid ${C.gray100}`,
  },
  avatarRow: {
    display: "flex",
    alignItems: "center",
    gap: "10px",
  },
  avatar: {
    width: "38px",
    height: "38px",
    borderRadius: "50%",
    background: "linear-gradient(135deg, #7C3AED, #8B5CF6)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    color: C.white,
    fontWeight: "700",
    fontSize: "15px",
    flexShrink: 0,
  },
  avatarName: {
    fontSize: "14px",
    fontWeight: "600",
    color: C.gray800,
  },
  avatarSub: {
    fontSize: "11px",
    color: C.gray400,
    marginTop: "1px",
  },
  navList: {
    listStyle: "none",
    margin: "12px 0 0",
    padding: "0 12px",
    flex: 1,
  },
  navItem: (active) => ({
    display: "flex",
    alignItems: "center",
    gap: "10px",
    padding: "10px 12px",
    borderRadius: "8px",
    marginBottom: "2px",
    cursor: "pointer",
    fontSize: "14px",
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
    padding: "32px",
    overflowY: "auto",
  },
  pageHeader: {
    marginBottom: "28px",
  },
  pageTitle: {
    fontSize: "24px",
    fontWeight: "700",
    color: C.gray800,
    letterSpacing: "-0.02em",
    margin: 0,
  },
  pageSubtitle: {
    fontSize: "14px",
    color: C.gray400,
    marginTop: "4px",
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

function Transfer() {
    const location = useLocation();
    const [sender_acc_num,setsender_acc_num] = useState("");{/*useState(location.state?.scannedAccountNum || "")*/}
    const [reciever_acc_num,setreciever_acc_num] = useState(location.state?.scannedAccountNum || "")
    // const [userverify,setuseverify] = useState(true)
    const[amount,setamount] = useState("")
    const [Balance, setBalance] = useState("");
    const [message,setmessage] = useState("")
    const [messageType, setMessageType] = useState("error");
    // const [otp,setotp] = useState("")
    const [category,setcategory] = useState("")
    const [showTransfer, setTransfer]   = useState(true);
    const [username,setusername] = useState(location.state?.scannedUserName||"")
    const navigate = useNavigate();
    const [success,setsuccess] = useState(false)
    const [TransactionId,setTransactionId] = useState("")
    
    
    
    useEffect(() => {
    async function fetchDashboard() {
      try {
        const response = await fetch("http://localhost:5000/user/dashboard", {
          method: "GET",
          credentials: "include"
        });
        if (response.ok) {
          const result = await response.json();
          setsender_acc_num(result.account_num)
          setBalance(result.balance);
          
          
          
        }
      } catch (error) {
        setmessage("Internal Server Error");
        setMessageType("error");
        console.log("Error", error);
      }
    }
    fetchDashboard();
  }, []);
  async function PerformTransaction(event){
  event.preventDefault();
  if (!reciever_acc_num || !amount || !category){
    setmessage("Please Enter Details Correctly!")
    alert("Please Fill in all the fields!")
    return;
  }
  try{
    const response = await fetch("http://localhost:5000/create_order",{
      method:"POST",
      headers:{"Content-Type":"application/json"},
      credentials:"include",
      body:JSON.stringify({sender_acc_num,reciever_acc_num,amount,category})
    })
    if(response.ok){
      const data = await response.json()
      
      if(!data){
        setmessage("error has been occured backend is not sending something crucial",data)
        alert("AN error has been occured")
        return;
      }
      setBalance(data.updated_bal)
      setTransactionId(data.transaction_id)
      setsuccess(true)

    
    }
    else{
      const error = await response.json()
      setmessage(error.message || "Invalid Credentials!");
      alert(error.message || "Transaction initialization failed.");
      setsuccess(false)
    }
  }
  catch(error){
    console.log("CAUGHT ERROR:", error);
    setmessage("Something went wrong: " + error.message);
    alert("Error: " + error.message);
    setsuccess(false)
  }
}

function resetToScan(){
  setsuccess(false)
  setamount("")
  setcategory("")
  setreciever_acc_num("")
  setusername("")
  setTransactionId("")
  navigate('/user_account_dashboard/transfer', { replace: true, state: null })
}

return (
  <div style={{ display: "flex", justifyContent: "center", padding: "40px 20px" }}>
    <div style={{ width: "100%", maxWidth: "480px" }}>

      {!success && (
        <>
          <div style={{ ...s.pageHeader, ...s.pageEnter, textAlign: "center" }}>
            <h1 style={s.pageTitle}>Transfer Money</h1>
            <p style={s.pageSubtitle}>Send money instantly to any Finch account.</p>
          </div>

          <div style={{ marginBottom: "24px", textAlign: "center" }}>
            <div style={{ ...s.balancePill, display: "inline-flex" }}>💰 Available Balance: ₹ {Balance}</div>
          </div>

          {!reciever_acc_num ? (
            <div style={{ ...s.transferCard, ...s.cardStagger0, textAlign: "center", margin: "0 auto" }}>
              <p style={{ marginBottom: "16px", color: C.gray600, fontSize: "15px" }}>
                Scan a recipient's QR code to send money.
              </p>
              <button type="button" onClick={() => navigate('/scan_to_pay')} style={s.btnPrimary}>
                Scan QR to Pay
              </button>
            </div>
          ) : (
            <div style={{ ...s.transferCard, ...s.cardStagger0, margin: "0 auto" }}>
              <div style={{ fontSize: "16px", fontWeight: "700", color: C.gray800, marginBottom: "20px" }}>
                Payment Details
              </div>

              <div style={{ ...s.toast("success"), marginBottom: "20px", fontSize: "14px" }}>
                Paying to: {username || "Recipient"}{" "}(****{reciever_acc_num.slice(-3)})
              </div>

              <form onSubmit={PerformTransaction}>
                <div style={{ marginBottom: "24px" }}>
                  <label style={s.label}>Amount (₹)</label>
                  <input
                    style={{ ...s.input, fontSize: "16px" }}
                    type="number"
                    placeholder="Enter amount to transfer"
                    value={amount}
                    onChange={(event) => setamount(event.target.value)}
                  />
                </div>
                <div style={{ marginBottom: '25px' }}>
                  <label style={s.label}>Spending Category</label>
                  <select
                    value={category}
                    onChange={(e) => setcategory(e.target.value)}
                    style={{ width: '100%', padding: '11px 14px', borderRadius: '8px', border: `1.5px solid ${C.gray200}`, backgroundColor: C.gray50, fontSize: '14px', boxSizing: 'border-box' }}
                  >
                    <option value="">Select a category</option>
                    <option value="Food_Beverages">🍔 Food & Beverages</option>
                    <option value="Investments">📈 Pocket Money</option>
                    <option value="Games">🎮 Games & Entertainment</option>
                    <option value="Dairy">🥛 Dairy Products</option>
                    <option value="Skincare">🧴 Skincare Products</option>
                    <option value="Medical">💊 Medical & Medicines</option>
                    <option value="Stationary">📎 Stationary & Xerox</option>
                  </select>
                </div>
                <div style={s.modalDivider} />
                <button type="submit" style={{ ...s.btnPrimary, width: "100%", padding: "14px", fontSize: "15px" }}>
                  Pay & Send OTP →
                </button>
              </form>
            </div>
          )}
        </>
      )}

      {success && (
        <div style={{ ...s.transferCard, ...s.cardStagger0, textAlign: "center", padding: "40px 32px", margin: "0 auto" }}>
          <div style={{
            width: "64px", height: "64px", borderRadius: "50%", background: C.greenBg,
            display: "flex", alignItems: "center", justifyContent: "center",
            margin: "0 auto 20px", animation: "scaleIn 0.4s cubic-bezier(0.22,1,0.36,1) both",
          }}>
            <svg width="32" height="32" viewBox="0 0 24 24" fill="none">
              <path d="M5 13l4 4L19 7" stroke={C.green} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </div>

          <h1 style={{ fontSize: "20px", fontWeight: "700", color: C.gray800, margin: "0 0 8px" }}>
            Payment Successful
          </h1>
          <p style={{ fontSize: "14px", color: C.gray600, margin: "0 0 4px" }}>
            Paid to <strong style={{ color: C.gray800 }}>{username || "Recipient"}</strong>
          </p>
          <p style={{ fontSize: "28px", fontWeight: "800", color: C.purple, margin: "12px 0 8px" }}>
            ₹ {amount}
          </p>
          <p style={{ fontSize: "12px", color: C.gray400, marginBottom: "24px" }}>
            Transaction ID: #{TransactionId}
          </p>

          <button onClick={resetToScan} style={{ ...s.btnPrimary, width: "100%", padding: "12px" }}>
            Make Another Payment
          </button>
        </div>
      )}
    </div>
  </div>
)

    

  

}
export default Transfer;