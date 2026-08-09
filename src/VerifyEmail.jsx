import {useState,useEffect} from 'react'
import { useParams } from 'react-router-dom';
import Welcome from './Welcome';

function VerifyEmail(){
    const {token} = useParams();//so basically params takes the value of key name mentioned in the url and that {} is the thing we are defining that from the params i only want token it's called destructring
    const [message, setmessage] = useState('Verifying your email....')
    const [verified,setverified] = useState(false)


    useEffect(() =>{

        async function verify_Email(){
            try{
                if (!token){
                    setmessage("Invalid verification link")
                }
                const response = await fetch(`http://192.168.1.4:5000/user/verify_email/${token}`,{// here we are fetching by connecting to the network becuase the user made request from the phone and the app is not running on server through which the repsonse will be sent and the token which we will recieve is from the phone not from the same network so if we sue localhost the otken is none and we will see blank to the token is getting from the phone so we are saying this is my comuter network ip address go there and send the token on this prt 5173 than that token will be sent to backend and get cerified.
                    method:'GET',
                    
                    headers:{'Content-Type':'application/json'}
                    
                })

                    

                    if(response.ok){
                        const result = await response.json()
                        setmessage("Successfully verified email")
                        setverified(true)

                    }
                    else if(response.status === 400){
                        setmessage("Invalid token or token expired")
                    }
                    else if(response.status === 401){
                        setmessage("Unauthorized access. Please login to verify your email.")
                    }


                
            }
            catch(error){
                setmessage("An error occurred while verifying your email. Please try again later.")
            }
            
        }
        verify_Email();

    },[token])
    if (verified){
        return(
            <h1>{message}</h1>
        )
    }
    return(
        <>
            <div className="fs-1 fw-bold text-center text-danger">
                {message && <p>{message}</p>}
            </div>
        </>
    )



}
export default VerifyEmail;

