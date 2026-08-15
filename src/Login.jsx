import { useState } from "react"
import Account from './Account'

import { useNavigate } from "react-router-dom"

function Login(){
    const [message, setmessage] = useState("")
    const [submitted, setsubmited] = useState(false)
    const [error, seterror] = useState("")
    const [email, setemail] = useState("")
    const [password, setpassword] = useState("")
    const [role, setrole] = useState("")

    const navigate = useNavigate()

    async function submithandle(event){
        event.preventDefault()
        if (!email || !password){
            setmessage("Credentials Required!")
            return;
        }
        else{
            try{
                const response = await fetch("http://localhost:5000/user/log_in/page",{
                    method:"POST",
                    headers:{"Content-Type":"application/json"},
                    credentials:"include",
                    body:JSON.stringify({email, password})
                });
                const result = await response.json()
                console.log(result.role)
                setrole(result.role)

                if (response.ok && role === "admin"){
                    setmessage("Welcome Admin to the App!")
                    navigate("/AdminDashboard")
                }
                else if (response.ok && role === "user"){
                    setmessage("Welcome User to the App!")
                    navigate("/AccessDashboard")
                }
                else{
                    
                    
                    if (response.status === 401){
                        setmessage("Invalid credentials, please check your details!")
                    }
                    setsubmited(false)
                }
            }
            catch (error){
                alert("Looks Like Internal Server Failed!")
                console.error("Error signing in", error)
            }
        }
    }

    return (
        <>
            <StyleTag />
            <div style={styles.page}>
                {/* animated soft gradient bg + floating blobs */}
                <div style={styles.bgGradient}></div>
                <div style={{ ...styles.blob, ...styles.blobA }}></div>
                <div style={{ ...styles.blob, ...styles.blobB }}></div>
                <div style={{ ...styles.blob, ...styles.blobC }}></div>

                <div style={styles.formPanel}>
                    <div style={styles.formWrap} className="finch-card">
                        <div style={styles.brandRow}>
                            <div style={styles.logoBox}>₣</div>
                            <div style={styles.brandName}>Finch</div>
                        </div>

                        <h1 style={styles.title}>Welcome back</h1>
                        <p style={styles.subtitle}>Sign in to continue to your account.</p>

                        {error && <div style={styles.errorBox}>{error}</div>}
                        {message && !error && <div style={styles.infoBox}>{message}</div>}

                        <form onSubmit={submithandle} style={styles.form}>
                            <div>
                                <label style={styles.label}>
                                    <span style={styles.icon}>✉</span> Email
                                </label>
                                <input
                                    type="email"
                                    value={email}
                                    onChange={(event) => setemail(event.target.value)}
                                    placeholder="Enter your email"
                                    style={styles.input}
                                    className="finch-input"
                                    autoComplete="username"
                                    required
                                />
                            </div>

                            <div>
                                <label style={styles.label}>
                                    <span style={styles.icon}>🔒</span> Password
                                </label>
                                <input
                                    type="password"
                                    value={password}
                                    onChange={(event) => setpassword(event.target.value)}
                                    placeholder="Enter your password"
                                    style={styles.input}
                                    className="finch-input"
                                    autoComplete="new-password"
                                    required
                                />
                            </div>

                            <button type="submit" style={styles.submitBtn} className="finch-btn">
                                Login
                            </button>
                        </form>

                        <div style={styles.footLink}>
                            Don’t have an account?{" "}
                            <a href="/SignUp" style={styles.link}>Sign up</a>
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}


function StyleTag() {
    return (
        <style>{`
            @keyframes gradientDrift {
                0%,100% { background-position: 0% 50%; }
                50%     { background-position: 100% 50%; }
            }
            @keyframes blobFloat {
                0%,100% { transform: translate(0,0) scale(1); }
                33%     { transform: translate(30px,-40px) scale(1.08); }
                66%     { transform: translate(-20px,30px) scale(0.95); }
            }
            @keyframes fadeUp {
                from { opacity: 0; transform: translateY(16px); }
                to   { opacity: 1; transform: translateY(0); }
            }
            .finch-card { animation: fadeUp .7s ease-out both; }
            .finch-input:focus {
                border-color: #60a5fa !important;
                box-shadow: 0 0 0 4px rgba(96,165,250,0.20) !important;
            }
            .finch-btn:hover { transform: translateY(-1px); box-shadow: 0 12px 28px rgba(96,165,250,0.35); }
        `}</style>
    );
}

const styles = {
    page: {
        position: "relative",
        minHeight: "100vh",
        overflow: "hidden",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "48px 24px",
        fontFamily: "system-ui, -apple-system, sans-serif",
    },
    bgGradient: {
        position: "absolute", inset: 0, zIndex: -2,
        // slightly different ordering vs sign-up: sky → mint → lavender → peach
        background: "linear-gradient(120deg, #e3f1ff, #e0f6ef, #efe7ff, #ffe9dc)",
        backgroundSize: "300% 300%",
        animation: "gradientDrift 20s ease infinite",
    },
    blob: {
        position: "absolute", zIndex: -1, borderRadius: "50%",
        filter: "blur(80px)", opacity: 0.5,
        animation: "blobFloat 14s ease-in-out infinite",
    },
    // mirrored positions vs sign-up to differentiate the page
    blobA: { top: -120, right: -100, width: 380, height: 380, background: "#bae6fd" },
    blobB: { bottom: -140, left: -80, width: 420, height: 420, background: "#c4b5fd", animationDelay: "-6s" },
    blobC: { top: "40%", left: "40%", width: 320, height: 320, background: "#a7f3d0", animationDelay: "-10s" },

    formPanel: { width: "100%", display: "flex", justifyContent: "center" },
    formWrap: {
        width: "100%", maxWidth: 420,
        padding: 36, borderRadius: 24,
        background: "rgba(255,255,255,0.55)",
        backdropFilter: "blur(18px)",
        WebkitBackdropFilter: "blur(18px)",
        border: "1px solid rgba(255,255,255,0.6)",
        boxShadow: "0 20px 50px rgba(60, 80, 130, 0.12)",
        animation: "fadeUp .7s ease-out both",
    },

    brandRow: { display: "flex", alignItems: "center", gap: 10, marginBottom: 20 },
    logoBox: {
        width: 36, height: 36, borderRadius: 10,
        background: "linear-gradient(135deg,#60a5fa,#a78bfa)",
        color: "#fff", display: "flex", alignItems: "center", justifyContent: "center",
        fontWeight: 700, boxShadow: "0 6px 18px rgba(96,165,250,0.35)",
    },
    brandName: { fontSize: 16, fontWeight: 600, color: "#2f3b5e", letterSpacing: -0.3 },

    title: { fontSize: 30, fontWeight: 700, letterSpacing: -0.6, margin: 0, color: "#1b243a" },
    subtitle: { fontSize: 14, color: "#68709a", marginTop: 6, marginBottom: 22 },

    form: { display: "flex", flexDirection: "column", gap: 16 },
    label: { display: "block", fontSize: 12, fontWeight: 500, marginBottom: 6, color: "#465070", textTransform: "uppercase", letterSpacing: 0.4 },
    icon: { marginRight: 6, color: "#868fb8" },
    input: {
        width: "100%", height: 46, padding: "0 14px",
        borderRadius: 12, border: "1px solid rgba(96,165,250,0.25)",
        background: "rgba(255,255,255,0.75)",
        fontSize: 14, outline: "none", boxSizing: "border-box",
        transition: "border-color .15s, box-shadow .15s",
    },
    submitBtn: {
        marginTop: 10, height: 46, borderRadius: 999, border: "none",
        background: "linear-gradient(135deg,#60a5fa,#8b5cf6)",
        color: "#fff", fontSize: 15, fontWeight: 600, cursor: "pointer",
        boxShadow: "0 8px 20px rgba(96,165,250,0.28)",
        transition: "transform .15s ease, box-shadow .15s ease",
    },
    footLink: { marginTop: 22, textAlign: "center", fontSize: 14, color: "#68709a" },
    link: { color: "#2563eb", fontWeight: 600, textDecoration: "none" },

    errorBox: { padding: "10px 14px", borderRadius: 10, background: "rgba(254,226,226,0.85)", color: "#b91c1c", fontSize: 13, marginBottom: 14, border: "1px solid #fecaca" },
    infoBox: { padding: "10px 14px", borderRadius: 10, background: "rgba(219,234,254,0.85)", color: "#1d4ed8", fontSize: 13, marginBottom: 14, border: "1px solid #bfdbfe" },
};

export default Login;
