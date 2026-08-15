import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

function KycStatusVerification(){
    const [message,setmessage] = useState("")
    const [success,setsuccess] = useState(false)
    const navigate = useNavigate()

    useEffect(() =>{
        async function AccountCreationFacilitation(){
            try{
                const response = await fetch("http://localhost:5000/user/account_creation",{
                    method:"GET",
                    credentials:"include"
                })
                if (response.status === 200){
                    navigate("/AccessDashboard")
                }
                else if(response.status === 202){
                    setsuccess(true)
                }
                else{
                    setmessage("Account not founded")
                }
            }
            catch(error){
                setmessage("Internal Server Error")
            }
        }
        AccountCreationFacilitation();
    },[])

    useEffect(() =>{
        async function KycVerification(){
            try{
                const response = await fetch("http://localhost:5000/request_to_bank_app_by/my_fintech_app",{
                    method:"POST",
                    credentials:"include"
                })
                if (response.status === 200 || response.status === 202){
                    setsuccess(true)
                }
                else{
                    const result = await response.json()
                    setmessage(result.message)
                }
            }
            catch(error){
                setmessage("Internal Server Error")
            }
        }
        KycVerification();
    },[])

    return(
        <div style={{ display:"flex", alignItems:"center", justifyContent:"center", minHeight:"80vh", padding:"2rem" }}>
            {success ? (
                <div style={{ background:"#fff", border:"1px solid #E5E7EB", borderRadius:"16px", padding:"2.5rem 2rem", maxWidth:"400px", width:"100%", textAlign:"center", boxShadow:"0 1px 3px rgba(0,0,0,0.06)" }}>
                    <div style={{ width:"72px", height:"72px", borderRadius:"50%", background:"#EEF2FF", display:"flex", alignItems:"center", justifyContent:"center", margin:"0 auto 1.5rem", position:"relative" }}>
                        <div style={{ position:"absolute", inset:"-6px", borderRadius:"50%", border:"2px solid #6366F1", opacity:0.4, animation:"pulseRing 2s ease-out infinite" }} />
                        <svg width="32" height="32" viewBox="0 0 24 24" fill="none">
                            <circle cx="12" cy="12" r="9" stroke="#4F46E5" strokeWidth="2"/>
                            <path d="M12 7v5l3 3" stroke="#4F46E5" strokeWidth="2" strokeLinecap="round"/>
                        </svg>
                    </div>

                    <h3 style={{ margin:"0 0 8px", fontSize:"18px", fontWeight:600, color:"#1F2937" }}>
                        Verification in progress
                    </h3>
                    <p style={{ fontSize:"14px", color:"#6B7280", margin:"0 0 24px", lineHeight:1.6 }}>
                        We've received your documents and OTP confirmation. Your account is being reviewed by our bank partner.
                    </p>

                    <div style={{ display:"flex", flexDirection:"column", gap:"12px", marginBottom:"24px", textAlign:"left" }}>
                        <div style={{ display:"flex", alignItems:"center", gap:"10px" }}>
                            <span style={{ color:"#10B981", fontSize:"16px" }}>✓</span>
                            <span style={{ fontSize:"13px", color:"#1F2937" }}>Documents submitted</span>
                        </div>
                        <div style={{ display:"flex", alignItems:"center", gap:"10px" }}>
                            <span style={{ color:"#10B981", fontSize:"16px" }}>✓</span>
                            <span style={{ fontSize:"13px", color:"#1F2937" }}>OTP verified</span>
                        </div>
                        <div style={{ display:"flex", alignItems:"center", gap:"10px" }}>
                            <div style={{ width:"16px", height:"16px", borderRadius:"50%", border:"2px solid #6366F1", borderTopColor:"transparent", animation:"spin 0.8s linear infinite" }} />
                            <span style={{ fontSize:"13px", color:"#1F2937" }}>Bank approval pending</span>
                        </div>
                    </div>

                    <div style={{ background:"#F9FAFB", borderRadius:"8px", padding:"12px 16px", fontSize:"12px", color:"#9CA3AF" }}>
                        We'll email you the moment your account is approved.
                    </div>
                </div>
            ) : (
                <p style={{ fontSize:"14px", color:"#6B7280" }}>{message || "Checking your account status..."}</p>
            )}

            <style>{`
                @keyframes pulseRing { 0% { transform: scale(1); opacity: 0.4; } 100% { transform: scale(1.3); opacity: 0; } }
                @keyframes spin { to { transform: rotate(360deg); } }
            `}</style>
        </div>
    )
}
export default KycStatusVerification;