import {useState, useEffect} from "react";
import Welcome from "./Welcome";

function CheckingEmailVerfied(props){
    const [message,setmessage] = useState("Please Check Your mail and verify yourself...")
    const [verified,setverified] = useState(false)
    const email = props.email

    useEffect(() =>{
        async function checkEmailVerification(){
            try{
                const response = await fetch("http://192.168.1.4:5000/user/log_in/page",{
                method:"POST",
                headers:{"Content-Type":"application/json"},
                body:JSON.stringify({email})

            });
            
            if (response.ok){
                const result = await response.json()
                setverified(true)
                setmessage("Your email is verified! Redirecting to welcome page...")
            }
            else{
                setverified(false)
                setmessage("Your email is not verified yet. Please check your inbox and click on the verification link.")
            }

                
            }
            catch(error){
                setmessage("An error occurred while checking email verification. Please try again later.")
            }
        }
        checkEmailVerification();
        // this interval is built-in under useeffect which will check every 3000 means 3 second by asking at backend and when that route says verified it will redirect to welcome page directly and then it will stop rendering for that we had to stop interval by clearinterval otherwise it will keep rendering and calling fetching calls.
        // const interval_check = setInterval(() => {
        //     checkEmailVerification()
        // }, 3000)

        // return () =>{
        //     clearInterval(interval_check)

        // } 
            
        

    },[])



    if (verified){
        return (
            <Welcome/>
        )
    }
    return(
        <>
            <h2>{message && <p>{message}</p>}</h2>
        </>
    )
}
export default CheckingEmailVerfied;