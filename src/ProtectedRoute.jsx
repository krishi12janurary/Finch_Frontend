import { useState, useEffect } from "react";
import { Navigate } from "react-router-dom";




function ProtectedRoute({children}){
    const [isloggedin, setloggedIn] = useState(null)

    useEffect(() =>{
      const AccountDataFetch = async () =>{
        try{
          const response = await fetch("http://192.168.1.4:5000/user/account_holder",{
          method:"GET",
          credentials:"include"
          });

          if (response.ok){
            setloggedIn(true);
            
          }
          else{
            setloggedIn(false)
            
          }

        }
        catch(error) {
                console.log("Error:",error)
                alert("Server connection fails")
        }
        

      }
      AccountDataFetch();
    },[])
    
    if (isloggedin === null) {
      return(
        <div className="text-center">
          <div className="spinner-border" role="status">
            <span className="visually-hidden">Loading...</span>
          </div>
        </div>
      )
    }
    else if(isloggedin === false){
      return (
        <Navigate to='/Login'/>
      )
    }
    
    return children;

    
}
export default ProtectedRoute;