import { Scanner } from "@yudiel/react-qr-scanner";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
function QrCodeScanner(){
    const navigate = useNavigate();
    const [message,setmessage] = useState("")
    function QrScan(result){
        if(result && result.length > 0){
            const scannedText = result[0].rawValue;
            const data = JSON.parse(scannedText)// converting parsing the qr code text into json format 

            navigate("/user_account_dashboard/transfer",{
                state:{
                    scannedAccountNum: data.account_num,
                    scannedUserName:data.username
                }
            })
        }
    }
    return(
        <>
            <h2>Scan to pay</h2>
            <Scanner onScan={QrScan}/>
        </>
    )
}
export default QrCodeScanner;
//here in this component we are scanning the qrcode and than collecting the qr code details and navigating to transfer page/.