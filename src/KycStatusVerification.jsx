import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

function KycStatusVerification(){
    const [message,setmessage] = useState("")
    const [success,setsuccess] = useState(false)
    const navigate = useNavigate()
    
    useEffect(() =>{
        async function AccountCreationFacilitation(){
            try{
                const response = await fetch("http://192.168.1.4:5000/user/account_creation",{
                    method:"GET",
                    credentials:"include"
                })
                if (response.status === 200){
                    setmessage("Account Founded")
                    
                    navigate("/AccessDashboard")
                }
                else if(response.status === 202){
                    setmessage("Your kyc is still under verification!")
                    setsuccess(true)
                    
                }
                else{
                    setmessage("Account not founded")
                    

                }

            }
            catch(error){
                setmessage("Internal Server Error")
                alert("Internal Server Error")

            }
        }
        AccountCreationFacilitation();
    },[])

    useEffect(() =>{
        async function KycVerification(){
            try{
    
                const response = await fetch("http://192.168.1.4:5000/request_to_bank_app_by/my_fintech_app",{
                method:"POST",
                credentials:"include"
                })
                if (response.status === 200 || response.status === 202){
                setmessage("your account in under process")
                setsuccess(true)

                }
                else{
                const result = await response.json()
                setmessage(result.message)

                }
            }
        
            catch(error){
            setmessage("Internal Server Error")
            alert("INTERNAL SERVER ERROR")
            }
        }
        KycVerification();
    },[])
    return(
        <>
        <h1>{message}</h1>
        

        {success && (
            <div>
                
                <h2>Your ocr verification has been done successfully! </h2>
                    <h3>Please give us time to verify you when your account confirmation will arrived we'll sent you a mail</h3>
                        <h4>Thank You!</h4>
            </div>
        )}
            

        </>
    )
}
export default KycStatusVerification;