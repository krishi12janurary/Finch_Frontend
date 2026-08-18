import { useParams } from "react-router-dom";
import { useState, useEffect } from "react";

function AdminRoute(){
        
        const [status, setstatus] = useState("Verifying you........")
        const [message, setmessage] = useState("")
        const [kyclist,setkyclist] = useState([])
        const [showtable,setshowtable] = useState(false)
        const [user_lists,setuser_lists] = useState([])
        const [showusers,setshowusers] = useState(false)
        const [approvedlists,setapprovedlists] = useState([])
        const [showtable2,setshowtable2] = useState(false)
        const [approved2,setapproved2] = useState(true)
    
        
        async function KycVerified(kyc_id){
            
            try{
                const response = await fetch(`http://localhost:5000/user/kyc_verfying/${kyc_id}`,{
                    method:"POST",
                    headers:{"Content-Type":"application/json"},
                    credentials:"include"
                       
                        
                    })
                    
                    if (response.ok){
                        const result = await response.json()
                        setmessage("KYC verified")
                        

                        
                    }
    
                    else{
                        setmessage("You're kyc is not verified")
                    }
    
    
                }  
                catch(error){
                    setmessage("Error",error)
                }
        }
    
        async function EmailSending(kyc_id){
            
            try{
                const response = await fetch(`http://localhost:5000/user/kyc_verfying/${kyc_id}`,{
                    method:"GET",
                    // headers:{"Content-Type":"application/json"},
                    credentials:"include"
                       
                        
                    })
                    
                    if (response.ok){
                        const result = await response.json()
                        setmessage("EMail Send successfully!")
                        setapproved2(false)

                        
                    }
    
                    else{
                        const error = await response.json()
                        alert("Error",error)
                        setmessage("Email cannot sent")
                    }
    
    
                }  
                catch(error){
                    setmessage("Error",error)
                }
        }
    
        
        async function kyc_pending_list(){
            
                try{
                    const response = await fetch("http://localhost:5000/user/pending_kyc_list/records",{
                        method:"GET",
                        credentials:"include"
                    })
                    
                    
                    if (response.ok){
                        const result = await response.json()
                        setmessage("Approved")
                        setkyclist(result.kyc_list_record)
                        
    
    
                    }
                    else{
                        setmessage("Something Wrong happened!")
                    }
                }
                catch(error){
                    setmessage("Internal Server Error")
                    console.log("Error",error)
                }
            }
            useEffect(() =>{
                const interval = setInterval(kyc_pending_list,10000);
                return () => clearInterval(interval);
            },[]);
        async function approved_kyc_list(){
            
            try{
                const response = await fetch("http://localhost:5000/user/approved_user_list",{
                    method:"GET",
                    credentials:"include"
                })
                if (response.ok){
                    const result = await response.json()
                    setmessage("List fetched successfully!")
                    setapprovedlists(result.kyc_list_record)
                    console.log(result.kyc_list_record)
                }
                else{
                    setmessage("Failed to fetch the records")
                }

            }
            catch(error){
                setmessage("Internal Server Error!")
                alert("Internal Server Error")
            }
        }
            
            async function User_Records(){
                
                try{
                    const response = await fetch("http://localhost:5000/fetching_user_logged_in_users/by_admin_only",{
                        method:"GET",
                        credentials:"include"
                    })
                    if (response.ok){
                        const result = await response.json()
                        setuser_lists(result.u_records)
                        setmessage(result.message)


                        }
                    else{
                        setmessage("Could Not Found User Records")

                        }
                    }
                catch(error){
                    setmessage("Internal Server Error")
                }
            }
                

            
        
            
            
        return(
            <>
                <nav className="navbar navbar-dark bg-dark fixed-top">
                    <div className="container-fluid">
                        <a className="navbar-brand" href="#">Offcanvas dark navbar</a>
                        <button className="navbar-toggler" type="button" data-bs-toggle="offcanvas" data-bs-target="#offcanvasDarkNavbar" aria-controls="offcanvasDarkNavbar" aria-label="Toggle navigation">
                            <span className="navbar-toggler-icon"></span>
                        </button>
                        <div className="offcanvas offcanvas-end text-bg-dark" tabindex="-1" id="offcanvasDarkNavbar" aria-labelledby="offcanvasDarkNavbarLabel">
                            <div className="offcanvas-header">
                                <h5 className="offcanvas-title" id="offcanvasDarkNavbarLabel">Dark offcanvas</h5>
                                <button type="button" className="btn-close btn-close-white" data-bs-dismiss="offcanvas" aria-label="Close"></button>
                            </div>
                            <div className="offcanvas-body">
                                <ul className="navbar-nav justify-content-end flex-grow-1 pe-3">
                                    <li className="nav-item">
                                        
                                        <button className="nav-link active" aria-current="page" onClick={() => kyc_pending_list().then(() => setshowtable(!showtable))}> Pending KYC RECORDS</button>
    
                                    </li>
                                    <li className="nav-item">
                                        
                                        <button className="nav-link active" aria-current="page" onClick={() => approved_kyc_list().then(() => setshowtable2(!showtable2))}> Approved KYC LISTS</button>
    
                                    </li>
                                    <li className="nav-item">
                                        <a className="nav-link active" aria-current="page" onClick={() =>{ 

                                            User_Records()
                                            setshowusers(!showusers)
                                            }}>View Users</a>
                                        
                                    </li>
                                    
    
                                </ul>
                            </div>
                        </div>
                    </div>
                </nav>

                {showtable &&
                <div className="container mt-5">
                    <h1>KYC With Pending List</h1>
                    <table className="table table-hover">
                        <thead>
                        <tr>
                            <th>KYC-ID</th>
                            <th>KYC_STATUS</th>
                            <th>Bank Status</th>
                            <th>Request Action</th>
                            
                        </tr>
                        </thead>
                        <tbody>
                            {kyclist.map((kyc) =>(
                                <tr key={kyc.kyc_id} className="table-active">
                                    <td className="table-success">{kyc.kyc_id}</td>
                                    
                                    <td className="table-info">{kyc.kyc_status? "True": "False"}</td>{/*why writing this way becuase react treat boolean values , null as undefined values so writing delibrately tells if it's true write true else false so let's say backend sends true that means condition hold value and it execute the true part as index or first part if backend sends false that means there is no vlaue than it execute the else part. */}
                                    <td className="table-success">{kyc.kyc_pending}</td>
                                    <td className="table-success"><button onClick={() =>KycVerified(kyc.kyc_id)} className="btn btn-outline-success" disabled={!approved2}>Ask Bank</button></td>
                                    

                                </tr>
                            ))}
                        </tbody>

                    </table>
                </div>
                        }
                {showtable2 &&
                <div className="container mt-5">
                    <h1>KYC With Approved List</h1>
                    <table className="table table-hover">
                        <thead>
                        <tr>
                            <th>KYC-ID</th>
                            <th>KYC_STATUS</th>
                            <th>Bank Status</th>
                            
                            <th>Email Action</th>
                        </tr>
                        </thead>
                        <tbody>
                            {approvedlists.map((kyc_in) =>(
                                <tr key={kyc_in.kyc_id} className="table-active">
                                    <td className="table-success">{kyc_in.kyc_id}</td>
                                    
                                    <td className="table-info">{kyc_in.kyc_status? "True": "False"}</td>{/*why writing this way becuase react treat boolean values , null as undefined values so writing delibrately tells if it's true write true else false so let's say backend sends true that means condition hold value and it execute the true part as index or first part if backend sends false that means there is no vlaue than it execute the else part. */}
                                    <td className="table-success">{kyc_in.kyc_approved}</td>
                                    <td className="table-success"><button onClick={() =>EmailSending(kyc_in.kyc_id)} className="btn btn-outline-success" disabled={!approved2}>Sent Email</button></td>

                                    

                                </tr>
                            ))}
                                    </tbody>

                                </table>
                            </div>
                        }
                {showusers && (
                    
                        <table>
                            <thead>
                                <tr><th>Username</th><th>E-Mail</th></tr>
                            </thead>
                            <tbody>
                                {user_lists.map((user) =>(
                                    <tr key={user.id}>
                                        <td>{user.username}</td>
                                        <td>{user.email}</td>
                                        <td>{user.Exists_Or_Not}</td>
                                        <td>{user.Has_Account}</td>
                                        <td>{user.demat_have}</td>
                                        <td>{user.Investment}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    

                )

                }
            </>
    
        )
}

export default AdminRoute;