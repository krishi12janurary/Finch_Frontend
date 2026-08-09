import QRCode from "react-qr-code";
import { useEffect,useState } from "react";
function QrCodeScanner(){
    
    return(
        <>
        <QRCode value="Hello World"
        />{/*A QR code library (react-qr-code) does exactly one job: turn text into a scannable pattern, and turn that pattern back into text when scanned. so here where i have passed the value hello world it will create an qr code and when we will scan the qr we will get only the encoded string hello world that's it as qr code itself doesn't perform the payment it just wrap the data and create qr and when the qr code scan the data get decoded again and than it checks and tranfer so qr code is just taking and giving the data. */}
        </>
    )
}
export default QrCodeScanner;
