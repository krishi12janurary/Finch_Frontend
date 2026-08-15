import {useEffect,useState} from "react";
import QRCode from "react-qr-code";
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

function Profile(){
    const [updated_pass,setupdated_pass] = useState("")
    const [confirm_pass,setconfirm_pass] = useState("")
    const [app_password,setapp_password] = useState("")
    const [showPasskeyForm, setShowPasskeyForm] = useState(false)
    const [showprofile, setshowprofile] = useState(true);
    const [message, setmessage] = useState("");
    const [messageType, setMessageType] = useState("error");
    const [username,setusername] = useState("")
    const [AccountNum,setAccountNum] = useState("")
    
    const [Balance,setBalance] = useState(0.00)
    const [lastupdatedtime,setlastupdatedtime] = useState("")
    const [lastupdateddate,setlastupdateddate] = useState("")
    const [user_wallet, setuser_wallet] = useState("");
    const [Status,setStatus] = useState("")
    const [count,setcount] = useState(0)
    const [notification,setnotification] = useState(false)
    const [showQrModal, setShowQrModal] = useState(false);
    

    useEffect(() =>{
      async function GetStatus(){
        try{
          const response = await fetch("http://localhost:5000/user/check_active_or_inactive_status",{
            method:"GET",
            credentials:"include"
          })
          if (response.ok){
            const result = await response.json()
            setmessage(result.message)
            setStatus(result.Status)
            setcount(result.count)
            
          }
          else{
            setmessage("Invalid syntax")

          }



        }
        catch(error){
          alert("An internal server error has been occured!")
          setmessage("An internal server error has been occured!")
          console.log("Error",error)

        }
      }
      GetStatus();


    },[])
    useEffect(() =>{
      if(count >= 4){
          setmessage("Alert:1: It has been noticed You have not used Account from so long")
          setnotification(true)

      }
      else{
        setmessage("")
      }
    })

    useEffect(() => {
    async function fetchDashboard() {
      try {
        const response = await fetch("http://localhost:5000/user/dashboard", {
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
          setlastupdatedtime(result.last_login_time);
          setlastupdateddate(result.last_login_date);
        }
      } catch (error) {
        setmessage("Internal Server Error");
        setMessageType("error");
        console.log("Error", error);
      }
    }
    fetchDashboard();
  }, []);


    async function PasswordUpdation(event){
    event.preventDefault();
    try{
      if (updated_pass !== confirm_pass ){
        setmessage("Passkey are invalid")
      }
      const response = await fetch("http://localhost:5000/user/create_app_password",{
        method:"PUT",
        headers:{'Content-Type':"application/json"},
        credentials:"include",
        body:JSON.stringify({app_password,updated_pass})
      })
      if (response.ok){
        setmessage("You're Password updated Successfully!")
        setMessageType("success")
      }
      else{
        setmessage("Invalid Credentials!")
      }
    }
    catch(error){
      setmessage("Internal Server Error")
    }
  }
  const initials = username
    ? username.split(" ").map((n) => n[0]).join("").toUpperCase().slice(0, 2)
    : "U";


    return(
        <>
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", padding: "0 20px" }}>

              <div style={{ textAlign: "center", marginBottom: "32px" }}>
                <div
                  onClick={() => setShowQrModal(true)}
                  style={{ background: "white", padding: "20px", borderRadius: "16px", display: "inline-block", boxShadow: "0 1px 3px rgba(0,0,0,0.08)", cursor: "pointer" }}
                >
                  <QRCode value={JSON.stringify({ account_num: AccountNum, username: username })} size={180} />
                </div>
                <p style={{ fontSize: "22px", fontWeight: "700", margin: "16px 0 4px", color: C.gray800 }}>
                  {username}
                </p>
                <p style={{ fontSize: "13px", color: C.gray400, margin: 0 }}>
                  Tap QR to enlarge
                </p>
              </div>


            {showprofile && (
          <>
            <div style={{ ...s.pageHeader, ...s.pageEnter }}>
              <h1 style={s.pageTitle}>My Profile</h1>
              <p style={s.pageSubtitle}>Your personal and account information.</p>
            </div>
            <div style={{ ...s.card, maxWidth: "480px", ...s.cardStagger0 }}>

              <div style={{ display: "flex", alignItems: "center", gap: "16px", marginBottom: "24px" }}>
                <div style={{ ...s.avatar, width: "56px", height: "56px", fontSize: "22px" }}>{initials}</div>
                <div>
                  <div style={{ fontSize: "18px", fontWeight: "700", color: "#1F2937" }}>{username}</div>
                  <div style={{ fontSize: "13px", color: "#9CA3AF" }}>Savings Account · {AccountNum}</div>
                </div>
              </div>

              <div style={{ height: "1px", background: "#F3F4F6", marginBottom: "20px" }} />

              {[
                { label: "Account Number", value: AccountNum },
                { label: "Account Status", value: Status },
                { label: "Account Type",   value: "Savings" },
                {label: "Last_Login_Date", value: lastupdateddate},
                {label: "Last_Login_Time", value: lastupdatedtime}
                
              ].map((row) => (
                <div key={row.label} style={{ display: "flex", justifyContent: "space-between", padding: "10px 0", borderBottom: "1px solid #F9FAFB" }}>
                  <span style={{ fontSize: "13px", color: "#9CA3AF", fontWeight: "600" }}>{row.label}</span>
                  <span style={{ fontSize: "13px", color: "#1F2937", fontWeight: "600" }}>{row.value}</span>
                </div>
              ))}

              {!showPasskeyForm && (
                <div style={{ marginTop: "24px" }}>
                  <button style={s.btnPrimary} onClick={() => setShowPasskeyForm(true)}>
                    Change Passkey
                  </button>
                </div>
              )}

              {showPasskeyForm && (
                <div style={{ marginTop: "24px", animation: "fadeSlideUp 0.35s cubic-bezier(0.22,1,0.36,1) both" }}>
                  <div style={{ height: "1px", background: "#F3F4F6", marginBottom: "20px" }} />
                  <div style={{ fontSize: "15px", fontWeight: "700", color: "#1F2937", marginBottom: "16px" }}>
                    Change Passkey
                  </div>
                  <form onSubmit={PasswordUpdation}>
                    <div style={{ marginBottom: "14px" }}>
                      <label style={s.label}>Current Passkey</label>
                      <input
                        style={s.input}
                        type="password"
                        placeholder="Enter your current passkey"
                        value={app_password}
                        onChange={(event) => setapp_password(event.target.value)}
                      />
                    </div>
                    <div style={{ marginBottom: "14px" }}>
                      <label style={s.label}>New Passkey</label>
                      <input
                        style={s.input}
                        type="password"
                        placeholder="Enter new passkey"
                        value={updated_pass}
                        onChange={(event) => setupdated_pass(event.target.value)}
                      />
                    </div>
                    <div style={{ marginBottom: "20px" }}>
                      <label style={s.label}>Confirm New Passkey</label>
                      <input
                        style={s.input}
                        type="password"
                        placeholder="Re-enter new passkey"
                        value={confirm_pass}
                        onChange={(event) => setconfirm_pass(event.target.value)}
                      />
                    </div>
                    <div style={s.modalFooter}>
                      <button type="button" style={s.btnSecondary} onClick={() => setShowPasskeyForm(false)}>
                        Cancel
                      </button>
                      <button type="submit" style={s.btnPrimary}>
                        Update Passkey
                      </button>
                    </div>
                  </form>
                </div>
              )}
            </div>
            
          </>
        )}
          {notification && (
          <div class="toast-container position-static">
            <div class="toast" role="alert" aria-live="assertive" aria-atomic="true">
                <div class="toast-header">
                  <img src="..." class="rounded me-2" alt="..."/>
                  <strong class="me-auto">Bootstrap</strong>
                  <small class="text-body-secondary">just now</small>
                  <button type="button" class="btn-close" data-bs-dismiss="toast" aria-label="Close"></button>
                </div>
                <div class="toast-body">
                  <h1>{message}</h1>
                </div>
            </div>
            </div>
            )}

            
              {showQrModal && (
                <div
                  style={{
                    position: "fixed", inset: 0, background: "rgba(0,0,0,0.6)", backdropFilter: "blur(8px)",
                    display: "flex", alignItems: "center", justifyContent: "center", zIndex: 2000,
                    animation: "fadeIn 0.2s ease both"
                  }}
                  onClick={() => setShowQrModal(false)}
                >
                  <button
                    onClick={() => setShowQrModal(false)}
                    aria-label="Close"
                    style={{ position: "absolute", top: "24px", right: "24px", width: "40px", height: "40px", borderRadius: "50%", background: "rgba(255,255,255,0.15)", border: "none", color: "white", fontSize: "20px", cursor: "pointer" }}
                  >
                    ✕
                  </button>
                  <button
                    onClick={() => setShowQrModal(false)}
                    aria-label="Back"
                    style={{ position: "absolute", top: "24px", left: "24px", width: "40px", height: "40px", borderRadius: "50%", background: "rgba(255,255,255,0.15)", border: "none", color: "white", fontSize: "20px", cursor: "pointer" }}
                  >
                    ←
                  </button>

                  <div
                    onClick={(e) => e.stopPropagation()}
                    style={{ background: "white", padding: "32px", borderRadius: "20px", textAlign: "center", animation: "scaleIn 0.3s cubic-bezier(0.22,1,0.36,1) both" }}
                  >
                    <QRCode value={JSON.stringify({ account_num: AccountNum, username: username })} size={260} />
                    <p style={{ fontSize: "16px", fontWeight: "700", color: C.gray800, margin: "16px 0 0" }}>
                      {username}
                    </p>
                  </div>
                </div>
              )}

            </div>
        
        </>
    )
}
export default Profile;