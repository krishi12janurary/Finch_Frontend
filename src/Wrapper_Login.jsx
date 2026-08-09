import { useEffect, useState } from "react";
import { Navigate } from "react-router-dom";


function Wrapper_Login({children}){
    const[valid, setvalid] = useState(null)
    useEffect(() =>{
        async function Is_LoggedIn(){
            try{
                const response = await fetch("http://192.168.1.4:5000/user/account_holder",{
                    method:"GET",
                    
                    credentials:"include",
                    


                });
                if (response.ok){
                    setvalid(true)
                }
                else{
                    setvalid(false)
                }

            }
            catch(error){
                console.log("Error",error)
                setvalid(false)
            }
        }
        Is_LoggedIn();
    },[])

    if (valid === null){
        return(
           <div className="text-center">
                <div className="spinner-border" role="status">
                    <span className="visually-hidden">Loading...</span>
                </div>
            </div>
        )
    }
    else if (valid){
        return(
            <Navigate to='/AccountCreation'/>
        )
        

    }
    
    
    return children;


   
}
export default Wrapper_Login;