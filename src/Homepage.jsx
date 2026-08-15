
import { useState,useEffect } from "react";
import { Link } from "react-router-dom";
import VerifyEmail from "./VerifyEmail";
import { useNavigate } from "react-router-dom";

function Homepage() {
    const [message, setmessage] = useState("")
    const [username, setusername] = useState("")
    const [password, setpassword] = useState("")
    const [email, setemail] = useState("")
    const [isSubmitted, setSubmitted] = useState(false)
    const [error, seterror] = useState("")
    const navigate = useNavigate();

    // useEffect(() => {
    //     async function checkLoggedIn() {
    //         try {
    //             const response = await fetch("http://localhost:5000/user/log_in/page",{
    //                 method:"POST",
    //                 credentials:"include",

    //             })
    //             if(response.ok){
    //                 setmessage("You're already signed in")
    //                 navigate("/AccessDashboard")

    //             }
    //             else{
    //                 setmessage("You're not Logged in, please Login In")
    //                 navigate("/Login")
    //             }
    //         }
    //         catch (error) {
    //             console.log("Error", error)
    //         }
    //     }
    //     checkLoggedIn();

    // },[])


    async function submithandle(event) {
        event.preventDefault()
        try {
            const response = await fetch("http://localhost:5000/user/sign_up/page", {
                method: "POST",
                headers: { "Content-type": "application/json"},
                body: JSON.stringify({username, email, password})
            });
            
            if (response.status === 200) {
                const result = await response.json()
                setmessage("Successfully signed-up");
                setSubmitted(true);
                setemail(result.email)
            }
            else if (response.status === 202) {
                setmessage("You're already signed in")
            }
            else {
                if (response.status === 400) {
                    setmessage("Please Fill the required feilds")
                }
                else if (response.status === 409) {
                    setmessage("User Already exists")
                    seterror("User Already exists")
                    setSubmitted(false)
                }
                else if (response.status === 500) {
                    setmessage("Connection issue, internal server is not working")
                    setSubmitted(false)
                }
                
            }
        }
        catch (error) {
            seterror("Sorry Internal server Fail")
            console.error("Error signing up", error);
        }
    }

    if (isSubmitted === true) {
        return (
            <div style={styles.successWrap}>
                <StyleTag />
                <div style={styles.bgGradient} />
                <div style={{ ...styles.blob, ...styles.blobA }} />
                <div style={{ ...styles.blob, ...styles.blobB }} />
                <div style={styles.successCard}>
                    <div style={styles.checkCircle}>✓</div>
                    <h1 style={styles.successTitle}>
                        Please check your mail and verify yourself,
                    </h1>
                    <Link to="/Login" style={styles.loginBtn}>Login</Link>
                </div>
            </div>
        )
    }

    return (
        <div style={styles.page}>
            <StyleTag />
            {/* animated soft gradient bg + floating blobs */}
            <div style={styles.bgGradient} />
            <div style={{ ...styles.blob, ...styles.blobA }} />
            <div style={{ ...styles.blob, ...styles.blobB }} />
            <div style={{ ...styles.blob, ...styles.blobC }} />

            <main style={styles.formPanel}>
                <div style={styles.formWrap}>
                    <div style={styles.brandRow}>
                        <div style={styles.logoBox}>₣</div>
                        <span style={styles.brandName}>Finch</span>
                    </div>

                    <h1 style={styles.title}>Create your account</h1><br/><br/>
                    

                    {error && <p style={styles.errorBox}>{error}</p>}
                    {message && !error && <p style={styles.infoBox}>{message}</p>}

                    <form onSubmit={submithandle} style={styles.form}>
                        <div>
                            <label style={styles.label}>
                                <i className="fa-regular fa-user" style={styles.icon}></i> Username
                            </label>
                            <input
                                type="text"
                                value={username}
                                onChange={(event) => setusername(event.target.value)}
                                placeholder="Enter your name"
                                style={styles.input}
                                autoComplete="off"
                                required
                            />
                        </div>

                        <div>
                            <label style={styles.label}>
                                <i className="fa-solid fa-key" style={styles.icon}></i> Password
                            </label>
                            <input
                                type="password"
                                value={password}
                                onChange={(event) => setpassword(event.target.value)}
                                placeholder="Enter your password"
                                style={styles.input}
                                autoComplete="new-password"
                                required
                            />
                        </div>

                        <div>
                            <label style={styles.label}>
                                <i className="fa-regular fa-envelope" style={styles.icon}></i> Email
                            </label>
                            <input
                                type="text"
                                value={email}
                                onChange={(event) => setemail(event.target.value)}
                                placeholder="Enter your Email"
                                style={styles.input}
                                autoComplete="off"
                                required
                            />
                        </div>

                        <button type="submit" style={styles.submitBtn}>Sign Up</button>
                    </form>

                    <p style={styles.footLink}>
                        Already signed in? <Link to="/Login" style={styles.link}>Login</Link>
                    </p>
                </div>
            </main>
        </div>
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
                border-color: #a78bfa !important;
                box-shadow: 0 0 0 4px rgba(167,139,250,0.18) !important;
            }
            .finch-btn:hover { transform: translateY(-1px); box-shadow: 0 12px 28px rgba(139,92,246,0.35); }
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
        background: "linear-gradient(120deg, #efe7ff, #e0f6ef, #ffe9dc, #e3f1ff)",
        backgroundSize: "300% 300%",
        animation: "gradientDrift 18s ease infinite",
    },
    blob: {
        position: "absolute", zIndex: -1, borderRadius: "50%",
        filter: "blur(80px)", opacity: 0.55,
        animation: "blobFloat 14s ease-in-out infinite",
    },
    blobA: { top: -120, left: -100, width: 380, height: 380, background: "#c4b5fd" },
    blobB: { bottom: -140, right: -80,  width: 420, height: 420, background: "#fbc4ab", animationDelay: "-6s" },
    blobC: { top: "40%", left: "45%",   width: 320, height: 320, background: "#a7f3d0", animationDelay: "-10s" },

    formPanel: { width: "100%", display: "flex", justifyContent: "center" },
    formWrap: {
        width: "100%", maxWidth: 440,
        padding: 36, borderRadius: 24,
        background: "rgba(255,255,255,0.55)",
        backdropFilter: "blur(18px)",
        WebkitBackdropFilter: "blur(18px)",
        border: "1px solid rgba(255,255,255,0.6)",
        boxShadow: "0 20px 50px rgba(80, 60, 130, 0.12)",
        animation: "fadeUp .7s ease-out both",
    },

    brandRow: { display: "flex", alignItems: "center", gap: 10, marginBottom: 20 },
    logoBox: {
        width: 36, height: 36, borderRadius: 10,
        background: "linear-gradient(135deg,#a78bfa,#60a5fa)",
        color: "#fff", display: "flex", alignItems: "center", justifyContent: "center",
        fontWeight: 700, boxShadow: "0 6px 18px rgba(139,92,246,0.35)",
    },
    brandName: { fontSize: 16, fontWeight: 600, color: "#3b2f5e", letterSpacing: -0.3 },

    title: { fontSize: 30, fontWeight: 700, letterSpacing: -0.6, margin: 0, color: "#1f1b3a" },
    subtitle: { fontSize: 14, color: "#6b6890", marginTop: 6, marginBottom: 22 },

    form: { display: "flex", flexDirection: "column", gap: 16 },
    label: { display: "block", fontSize: 12, fontWeight: 500, marginBottom: 6, color: "#4a4670", textTransform: "uppercase", letterSpacing: 0.4 },
    icon: { marginRight: 6, color: "#8b86b8" },
    input: {
        width: "100%", height: 46, padding: "0 14px",
        borderRadius: 12, border: "1px solid rgba(167,139,250,0.25)",
        background: "rgba(255,255,255,0.75)",
        fontSize: 14, outline: "none", boxSizing: "border-box",
        transition: "border-color .15s, box-shadow .15s",
        className: "finch-input",
    },
    submitBtn: {
        marginTop: 10, height: 46, borderRadius: 999, border: "none",
        background: "linear-gradient(135deg,#8b5cf6,#60a5fa)",
        color: "#fff", fontSize: 15, fontWeight: 600, cursor: "pointer",
        boxShadow: "0 8px 20px rgba(139,92,246,0.28)",
        transition: "transform .15s ease, box-shadow .15s ease",
    },
    footLink: { marginTop: 22, textAlign: "center", fontSize: 14, color: "#6b6890" },
    link: { color: "#7c3aed", fontWeight: 600, textDecoration: "none" },

    errorBox: { padding: "10px 14px", borderRadius: 10, background: "rgba(254,226,226,0.85)", color: "#b91c1c", fontSize: 13, marginBottom: 14, border: "1px solid #fecaca" },
    infoBox:  { padding: "10px 14px", borderRadius: 10, background: "rgba(219,234,254,0.85)", color: "#1d4ed8", fontSize: 13, marginBottom: 14, border: "1px solid #bfdbfe" },

    successWrap: { position: "relative", minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center", padding: 24, overflow: "hidden" },
    successCard: {
        position: "relative",
        background: "rgba(255,255,255,0.6)",
        backdropFilter: "blur(18px)",
        WebkitBackdropFilter: "blur(18px)",
        border: "1px solid rgba(255,255,255,0.6)",
        padding: 44, borderRadius: 24,
        boxShadow: "0 20px 50px rgba(80,60,130,0.15)",
        textAlign: "center", maxWidth: 460,
        animation: "fadeUp .7s ease-out both",
    },
    checkCircle: { width: 68, height: 68, borderRadius: "50%", background: "linear-gradient(135deg,#a7f3d0,#6ee7b7)", color: "#047857", fontSize: 34, display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 20px", boxShadow: "0 10px 24px rgba(16,185,129,0.25)" },
    successTitle: { fontSize: 20, fontWeight: 600, color: "#1f1b3a", marginBottom: 22 },
    loginBtn: { display: "inline-block", padding: "12px 28px", background: "linear-gradient(135deg,#8b5cf6,#60a5fa)", color: "#fff", borderRadius: 999, textDecoration: "none", fontWeight: 600, boxShadow: "0 8px 20px rgba(139,92,246,0.28)" },
};

export default Homepage;
