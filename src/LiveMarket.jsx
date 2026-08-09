import { useEffect,useState, useRef } from "react"
import io from "socket.io-client"
import Plotly from "plotly.js-dist-min";
import { LineChart, XAxis, YAxis, Line } from "recharts";
import * as XLSX from 'xlsx';
const KEYFRAMES = `
  @keyframes fadeSlideUp {
    from { opacity: 0; transform: translateY(24px); }
    to   { opacity: 1; transform: translateY(0); }
  }
  @keyframes fadeSlideIn {
    from { opacity: 0; transform: translateX(-16px); }
    to   { opacity: 1; transform: translateX(0); }
  }
  @keyframes fadeIn {
    from { opacity: 0; }
    to   { opacity: 1; }
  }
  @keyframes scaleIn {
    from { opacity: 0; transform: scale(0.96); }
    to   { opacity: 1; transform: scale(1); }
  }
  @keyframes marketPulse {
    0%, 100% { transform: scale(1); opacity: 1; }
    50% { transform: scale(1.08); opacity: 0.8; }
  }
  @keyframes spin {
    from { transform: rotate(0deg); }
    to   { transform: rotate(360deg); }
  }
  @keyframes floatIn {
    from { opacity: 0; transform: translateY(20px); }
    to   { opacity: 1; transform: translateY(0); }
  }
  @keyframes bounceIcon {
    0%, 100% { transform: translateY(0); }
    50%      { transform: translateY(-12px); }
  }
  @keyframes slideBounceIn {
    0%   { opacity: 0; transform: translateX(70px) scale(0.92); }
    55%  { opacity: 1; transform: translateX(-12px) scale(1.03); }
    75%  { transform: translateX(6px) scale(0.99); }
    100% { opacity: 1; transform: translateX(0) scale(1); }
  }
`;

if (typeof document !== "undefined" && !document.getElementById("finch-animations")) {
  const style = document.createElement("style");
  style.id = "finch-animations";
  style.textContent = KEYFRAMES;
  document.head.appendChild(style);
}

const C = {
  purple:      "#7C3AED",
  purpleLight: "#8B5CF6",
  purpleDark:  "#5B21B6",
  purpleBg:    "#F5F3FF",
  purpleMid:   "#EDE9FE",
  white:       "#FFFFFF",
  gray50:      "#F9FAFB",
  gray100:     "#F3F4F6",
  gray200:     "#E5E7EB",
  gray400:     "#9CA3AF",
  gray600:     "#4B5563",
  gray800:     "#1F2937",
  green:       "#10B981",
  greenBg:     "#ECFDF5",
  red:         "#EF4444",
  redBg:       "#FEF2F2",
};

const s = {
  shell: {
    display: "flex",
    minHeight: "100vh",
    background: "linear-gradient(135deg, #EDE9FE 0%, #F5F3FF 50%, #E0F2FE 100%)",
    fontFamily: "'Segoe UI', system-ui, -apple-system, sans-serif",
  },
  sidebar: {
    width: "240px",
    minHeight: "100vh",
    background: C.white,
    borderRight: `1px solid ${C.gray200}`,
    display: "flex",
    flexDirection: "column",
    padding: "0",
    boxShadow: "2px 0 12px rgba(124,58,237,0.06)",
    flexShrink: 0,
    animation: "fadeSlideIn 0.45s cubic-bezier(0.22,1,0.36,1) both",
  },
  sidebarLogo: {
    display: "flex",
    alignItems: "center",
    gap: "10px",
    padding: "24px 20px 20px",
    borderBottom: `1px solid ${C.gray100}`,
  },
  logoIcon: {
    width: "36px",
    height: "36px",
    background: "linear-gradient(135deg, #7C3AED, #5B21B6)",
    borderRadius: "10px",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    color: C.white,
    fontWeight: "800",
    fontSize: "16px",
  },
  logoName: {
    fontSize: "18px",
    fontWeight: "700",
    color: C.gray800,
    letterSpacing: "-0.01em",
  },
  sidebarUser: {
    padding: "16px 20px",
    borderBottom: `1px solid ${C.gray100}`,
  },
  avatarRow: {
    display: "flex",
    alignItems: "center",
    gap: "10px",
  },
  avatar: {
    width: "38px",
    height: "38px",
    borderRadius: "50%",
    background: "linear-gradient(135deg, #7C3AED, #8B5CF6)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    color: C.white,
    fontWeight: "700",
    fontSize: "15px",
    flexShrink: 0,
  },
  avatarName: {
    fontSize: "14px",
    fontWeight: "600",
    color: C.gray800,
  },
  avatarSub: {
    fontSize: "11px",
    color: C.gray400,
    marginTop: "1px",
  },
  navList: {
    listStyle: "none",
    margin: "12px 0 0",
    padding: "0 12px",
    flex: 1,
  },
  navItem: (active) => ({
    display: "flex",
    alignItems: "center",
    gap: "10px",
    padding: "10px 12px",
    borderRadius: "8px",
    marginBottom: "2px",
    cursor: "pointer",
    fontSize: "14px",
    fontWeight: active ? "600" : "500",
    color: active ? C.purple : C.gray600,
    background: active ? C.purpleBg : "transparent",
    border: "none",
    width: "100%",
    textAlign: "left",
    transition: "all 0.15s",
  }),
  main: {
    flex: 1,
    padding: "32px",
    overflowY: "auto",
  },
  pageHeader: {
    marginBottom: "28px",
  },
  pageTitle: {
    fontSize: "24px",
    fontWeight: "700",
    color: C.gray800,
    letterSpacing: "-0.02em",
    margin: 0,
  },
  pageSubtitle: {
    fontSize: "14px",
    color: C.gray400,
    marginTop: "4px",
  },
  cardGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
    gap: "16px",
    marginBottom: "24px",
  },
  card: {
    background: C.white,
    borderRadius: "16px",
    padding: "24px",
    boxShadow: "0 1px 3px rgba(0,0,0,0.06), 0 4px 16px rgba(124,58,237,0.05)",
    border: `1px solid ${C.gray100}`,
  },
  heroCard: {
    background: "linear-gradient(135deg, #7C3AED 0%, #5B21B6 100%)",
    borderRadius: "16px",
    padding: "28px",
    boxShadow: "0 8px 32px rgba(124,58,237,0.3)",
    color: C.white,
    gridColumn: "span 2",
  },
  heroLabel: {
    fontSize: "12px",
    fontWeight: "600",
    opacity: 0.75,
    textTransform: "uppercase",
    letterSpacing: "0.08em",
    marginBottom: "6px",
  },
  heroBalance: {
    fontSize: "40px",
    fontWeight: "800",
    letterSpacing: "-0.03em",
    marginBottom: "4px",
  },
  heroAccNum: {
    fontSize: "13px",
    opacity: 0.7,
    letterSpacing: "0.05em",
    marginBottom: "20px",
  },
  heroRow: {
    display: "flex",
    alignItems: "center",
    gap: "12px",
    flexWrap: "wrap",
  },
  statusBadge: {
    display: "inline-flex",
    alignItems: "center",
    gap: "5px",
    padding: "4px 10px",
    borderRadius: "20px",
    background: "rgba(255,255,255,0.2)",
    fontSize: "12px",
    fontWeight: "600",
  },
  addBalBtn: {
    padding: "8px 18px",
    background: "rgba(255,255,255,0.2)",
    border: "1.5px solid rgba(255,255,255,0.4)",
    borderRadius: "8px",
    color: C.white,
    fontSize: "13px",
    fontWeight: "600",
    cursor: "pointer",
    transition: "background 0.15s",
  },
  cardLabel: {
    fontSize: "11px",
    fontWeight: "700",
    color: C.gray400,
    textTransform: "uppercase",
    letterSpacing: "0.08em",
    marginBottom: "8px",
  },
  cardValue: {
    fontSize: "20px",
    fontWeight: "700",
    color: C.gray800,
  },
  cardIcon: {
    width: "40px",
    height: "40px",
    borderRadius: "10px",
    background: C.purpleBg,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontSize: "18px",
    marginBottom: "12px",
  },
  toast: (type) => ({
    display: "flex",
    alignItems: "center",
    gap: "10px",
    padding: "12px 16px",
    borderRadius: "10px",
    marginBottom: "20px",
    fontSize: "13px",
    fontWeight: "500",
    background: type === "success" ? C.greenBg : C.redBg,
    color: type === "success" ? C.green : C.red,
    border: `1px solid ${type === "success" ? "#A7F3D0" : "#FECACA"}`,
  }),
  overlay: {
    position: "fixed",
    inset: 0,
    background: "rgba(0,0,0,0.4)",
    backdropFilter: "blur(4px)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    zIndex: 1000,
    padding: "16px",
    animation: "fadeIn 0.2s ease both",
  },
  modal: {
    background: C.white,
    borderRadius: "16px",
    padding: "32px",
    width: "100%",
    maxWidth: "420px",
    boxShadow: "0 24px 64px rgba(0,0,0,0.2)",
    animation: "scaleIn 0.3s cubic-bezier(0.22,1,0.36,1) both",
  },
  modalTitle: {
    fontSize: "18px",
    fontWeight: "700",
    color: C.gray800,
    marginBottom: "4px",
  },
  modalSub: {
    fontSize: "13px",
    color: C.gray400,
    marginBottom: "24px",
  },
  modalDivider: {
    height: "1px",
    background: C.gray100,
    margin: "20px 0",
  },
  label: {
    display: "block",
    fontSize: "12px",
    fontWeight: "700",
    color: C.gray600,
    textTransform: "uppercase",
    letterSpacing: "0.06em",
    marginBottom: "7px",
  },
  input: {
    width: "100%",
    padding: "11px 14px",
    border: `1.5px solid ${C.gray200}`,
    borderRadius: "8px",
    fontSize: "14px",
    color: C.gray800,
    outline: "none",
    boxSizing: "border-box",
    background: C.gray50,
    marginBottom: "16px",
  },
  inputDisabled: {
    width: "100%",
    padding: "11px 14px",
    border: `1.5px solid ${C.gray100}`,
    borderRadius: "8px",
    fontSize: "14px",
    color: C.gray400,
    background: C.gray100,
    boxSizing: "border-box",
    marginBottom: "16px",
    cursor: "not-allowed",
  },
  modalFooter: {
    display: "flex",
    gap: "10px",
    justifyContent: "flex-end",
  },
  btnSecondary: {
    padding: "10px 20px",
    background: C.gray100,
    border: "none",
    borderRadius: "8px",
    fontSize: "14px",
    fontWeight: "600",
    color: C.gray600,
    cursor: "pointer",
  },
  btnPrimary: {
    padding: "10px 20px",
    background: "linear-gradient(135deg, #7C3AED, #5B21B6)",
    border: "none",
    borderRadius: "8px",
    fontSize: "14px",
    fontWeight: "600",
    color: C.white,
    cursor: "pointer",
  },
  pageEnter: {
    animation: "fadeSlideUp 0.45s cubic-bezier(0.22,1,0.36,1) both",
  },
  cardStagger0: {
    animation: "fadeSlideUp 0.45s cubic-bezier(0.22,1,0.36,1) 0.05s both",
  },
  cardStagger1: {
    animation: "fadeSlideUp 0.45s cubic-bezier(0.22,1,0.36,1) 0.15s both",
  },
  cardStagger2: {
    animation: "fadeSlideUp 0.45s cubic-bezier(0.22,1,0.36,1) 0.25s both",
  },
  transferCard: {
    background: C.white,
    borderRadius: "16px",
    padding: "28px",
    boxShadow: "0 1px 3px rgba(0,0,0,0.06)",
    border: `1px solid ${C.gray100}`,
    maxWidth: "480px",
  },
  balancePill: {
    display: "inline-flex",
    alignItems: "center",
    gap: "6px",
    padding: "6px 14px",
    background: C.purpleBg,
    borderRadius: "20px",
    fontSize: "13px",
    fontWeight: "600",
    color: C.purple,
    marginBottom: "24px",
  },
};

// --- Demat onboarding styles (module-level so they aren't recreated every render) ---
const heroWrap = {
  textAlign: "center",
  padding: "60px 20px",
  animation: "floatIn 0.8s ease-out both",
};

const heroIcon = {
  fontSize: "54px",
  marginBottom: "16px",
  display: "inline-block",
  animation: "bounceIcon 2.4s ease-in-out infinite",
};

const heroTitle = {
  fontFamily: "'Poppins', sans-serif",
  fontSize: "26px",
  fontWeight: 800,
  background: "linear-gradient(135deg, #7C3AED, #4d96ff)",
  WebkitBackgroundClip: "text",
  WebkitTextFillColor: "transparent",
  margin: "0 0 10px 0",
};

const heroSubtitle = {
  fontFamily: "'Poppins', sans-serif",
  color: "#6b7280",
  fontSize: "15px",
  marginBottom: "28px",
};

const dematCardStyle = {
  background: C.white,
  borderRadius: "16px",
  padding: "32px",
  maxWidth: "420px",
  margin: "40px auto",
  textAlign: "center",
  boxShadow: "0 8px 32px rgba(124,58,237,0.12)",
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
};

const cardHeading = {
  fontFamily: "'Poppins', sans-serif",
  fontSize: "18px",
  fontWeight: 700,
  color: C.gray800,
  margin: "0 0 16px 0",
};

const cardSubtext = {
  fontFamily: "'Poppins', sans-serif",
  fontSize: "13px",
  color: C.gray400,
  marginBottom: "4px",
};

const detailRowsWrap = {
  width: "100%",
  display: "flex",
  flexDirection: "column",
  gap: "10px",
  textAlign: "left",
};

const detailRow = {
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  padding: "10px 14px",
  background: C.gray50,
  borderRadius: "10px",
};

const detailLabel = {
  fontSize: "12px",
  fontWeight: 700,
  color: C.gray400,
  textTransform: "uppercase",
  letterSpacing: "0.05em",
};

const detailValue = {
  fontSize: "14px",
  fontWeight: 600,
  color: C.gray800,
};

const otpInputStyle = {
  padding: "11px 14px",
  borderRadius: "8px",
  border: `1.5px solid ${C.gray200}`,
  fontSize: "14px",
  width: "160px",
  textAlign: "center",
  letterSpacing: "0.15em",
  outline: "none",
};

const timerText = {
  fontSize: "13px",
  fontWeight: 700,
  margin: "4px 0 0 0",
};

const primaryBtn = {
  padding: "10px 24px",
  background: "linear-gradient(135deg, #7C3AED, #5B21B6)",
  border: "none",
  borderRadius: "8px",
  color: C.white,
  fontWeight: 600,
  fontSize: "14px",
  cursor: "pointer",
  fontFamily: "'Poppins', sans-serif",
};

const glowButton = {
  padding: "12px 28px",
  background: "linear-gradient(135deg, #7C3AED, #4d96ff)",
  border: "none",
  borderRadius: "10px",
  color: C.white,
  fontWeight: 700,
  fontSize: "15px",
  cursor: "pointer",
  boxShadow: "0 4px 20px rgba(124,58,237,0.4)",
  transition: "transform 0.2s",
  fontFamily: "'Poppins', sans-serif",
};

function LiveMarket(){
    const [MarketData,setMarketData] = useState({})
    const [Pricehistory,setPricehistory] = useState([])
    const [timeHistory,settimeHistory] = useState([])
    const [CompanyList,setCompanyList] = useState([])
    const [company,setcompany] = useState("")
    const [showinvestments,setshowinvestments] = useState(true)
    const socketRef = useRef(null)
    const [message, setmessage] = useState("")
    const [messageType, setMessageType] = useState("error");
    const [stockdata,setstockdata] = useState([])
    const lastest = stockdata[stockdata.length -1];
    
   
    const [dematverified, setdematverified] = useState(false)
    
    const[quantity,setquantity] = useState(0)
    const[current_price,setcurrent_price] = useState(0.00)
    const[sell_quantity,setsell_quantity] = useState(0)
    const[balance,setbalance] = useState(0.00)
    const totalPrice = quantity && lastest ? lastest.close * quantity : 0
    const [timeframe,settimeframe] = useState("")
    const [loadingCompanies, setLoadingCompanies] = useState(true)
    const [chartdata, setchartdata] = useState([])
    const [detailsfetched,setdetailsfetched] = useState(false)
    const [name,setname] = useState("")
    const [account,setaccount] = useState("")
    const [kycstatus,setkycstatus] =useState(false)
    const [otp,setotp] = useState("")
    const [otpForm,setotpForm] = useState(false)

    // --- extra UI-only state: loading flags + OTP countdown timer ---
    const [checkingDetails, setCheckingDetails] = useState(false)
    const [submittingOtp, setSubmittingOtp] = useState(false)
    const [timeLeft, setTimeLeft] = useState(0)

    useEffect(() =>{
        async function Validate_Demat_Exists(){
            try{
                const response = await fetch("http://192.168.1.4:5000/user/check_demat_exists",{
                    method:"GET",
                    credentials:"include"
                })
                if (response.ok){
                    
                    setdematverified(true)
                    setMessageType("success")
                }
                else{
                    setmessage("Please Create Your Demat Account!")
                    setdematverified(false)
                    setMessageType("error")
                }
            }
                catch(error){
                    setmessage("Error",error)
                    setdematverified(false)
                }
        }
        Validate_Demat_Exists();
    })


    useEffect(() =>{
        async function LiveMarketUpdates(){
             try{
              
              const socket = io("http://192.168.1.4:5000",{
                  withCredentials:true
              })
              socketRef.current = socket
                socket.emit("check_market_updates",{stripe:company})
                socket.on("market_update",(data) =>{
                      setPricehistory((prev) =>[...prev, data.price])
                      settimeHistory((prev) =>[...prev, new Date().toLocaleTimeString()]);
                      console.log(Pricehistory,timeHistory)
                      setMarketData(data)
                      console.log(MarketData.volatality)
                      setMessageType("success")
              })
              return () => socket.disconnect()
            }
            catch(error){
                console.log("Error",error)
                setMessageType("error")
            }
        }
        LiveMarketUpdates();
      },[])

      useEffect(() =>{
        if(company && socketRef.current){
          setMarketData(null)
          socketRef.current.emit('check_market_updates',{stripe:company});
        }
      },[company])

      async function CompanyData(company,timeframe){
              try{
                  if (!company || !timeframe){
                      setmessage("Data is emtpy!")
                  }
                  const response = await fetch("http://192.168.1.4:5000/user/select_the_company",{
                      method:"POST",
                      headers:{"Content-Type":"application/json"},
                      credentials:"include",
                      body:JSON.stringify({company,timeframe})
                  })
                  if (response.ok){
                      const result = await response.json()
                      console.log(result.data)
                      setchartdata(result.data.map(datas =>({
                          "date":datas.Date || datas.Datetime,
                          "price":datas.Close
                      })))
                      setstockdata(result.data.map(prices => ({
                          "date":prices.Date || prices.Datetime,
                          "open":prices.Open,
                          "high":prices.High,
                          "low":prices.Low,
                          "close":prices.Close,
                          "volume":prices.Volume
                      })))
                      setbalance(result.updated_balance)
                  }
                  else{
                      setmessage("There is an problem fetching the live price, please try again later!")
                  }
              }
              catch(error){
                  console.log("Error",error)
                  setmessage("There is an server-side error, please cooperate try again later!")
                  alert("There is an server-side error, please cooperate try again later!")
              }
          }

          useEffect(() =>{
              if(lastest){
                  setcurrent_price(lastest.close)
              }
          },[lastest])

          useEffect(() =>{
            if(company){
              settimeframe("1day")// so why to mention this becuase without this the table and chart will perfectly showed to us with only companyData(company,timeframe) but when user will load to that page they will not able to see which days data is being showing so for that this setting timeframe is necessary which will highlight that 1day box so user can see okay it's the data for 1 day and to show that highlighted day or date timeframe an state varaible has to some value while the companyData is an paramter value which state vraible timeframe will not able to take it that why we have to exceptionally set it
              CompanyData(company,"1day")// if we don't do this than why user will click on buy button they will not able to see the close, high and those values as the companydata wala function called onclick of day select so without clicking that the prices and that information will not able to load so that's why we have loaded 1day as default
            }

          },[company])

          async function SubmitStockData(event,type){
              event.preventDefault();
              try{
                  if(type === 'Buy'){
                      const response = await fetch("http://192.168.1.4:5000/user/Buy_Stock",{
                      method:"POST",
                      headers:{"Content-Type":"application/json"},
                      credentials:"include",
                      body:JSON.stringify({quantity,company,current_price,type})
                  })
                      if(response.ok){
                          const result = await response.json()
                          setmessage("the Buy order has been placed successfully!")
                          console.log("Success,The order has been placed successfully!")
                          setbalance(result.updated_balance)
                      }
                      else{
                          setmessage("There is an server-side error, please cooperate try again later!")
                          console.log("The error has been caused!")
                          alert("There is an server-side error, please cooperate try again later!")
                      }
                  }
                  else if(type  === 'Sell'){
                      const response = await fetch("http://192.168.1.4:5000/user/Buy_Stock",{
                          method:"POST",
                          headers:{"Content-Type":"application/json"},
                          credentials:"include",
                          body:JSON.stringify({company,current_price,type,sell_quantity})
                      })
                          if(response.ok){
                              setmessage("the sell order has been placed successfully!")
                              console.log("Success,The order has been placed successfully!")
                          }
                          else{
                              setmessage("There is an problem selling the order, please try again later.")
                              console.log("The error has been caused!")
                          }
                      }
                  }
              catch(error){
                  setmessage("There is an server-side error, please cooperate try again later!")
                  alert("There is an server-side error, please cooperate try again later!")
                  console.log("Error",error)
              }
          }

          useEffect(() =>{
              if(balance){
                  setbalance(balance)
              }
          },[balance])
        

      useEffect(() =>{
          async function List_of_Company(){
            setLoadingCompanies(true)
            try{
                const ListOfCompany = await fetch("http://192.168.1.4:5000/user/fetching_company_list",{
                    method:"GET",
                    credentials:"include"
                })
                if (ListOfCompany.ok){
                  const result = await ListOfCompany.json()
                  setmessage("List of Companies...")
                  console.log(result.list)
                  setCompanyList(result.list)
                  setMessageType("success")
                  setshowinvestments(true)
                }
                else if(ListOfCompany.status === "market_closed"){
                  setmessage("Today market is closed")
                  setMessageType("success")
                  setshowinvestments(false)
                }
                else{
                    setmessage("Failed to fetch...")
                    setMessageType("error")
                    console.log("Likely the stock market is closed, please verify through google or market section for any further details!")
                }
            }
            catch(error){
                setmessage("Internal Server Error")
                console.log("Error",error)
            }
            finally{
                setLoadingCompanies(false)
            }
        }
        List_of_Company();
        },[])

        async function CheckUserCredentials(event){
        event.preventDefault();
        setCheckingDetails(true)
        try{
            const response = await fetch("http://192.168.1.4:5000/user/create_demat_acc",{
                method:"POST",
                credentials:"include"

            })
            if (response.ok){
                const result = await response.json()
                setdetailsfetched(true)
                setaccount(result.account_num)
                setname(result.username)
                setkycstatus(result.kyc_status)

            }
            else{
                setmessage("We Could not able to find your account, please ensure you have login!")

            }
        }
        catch(error){
            setmessage("Error:",error)
        }
        finally{
            setCheckingDetails(false)
        }

    }

      function LiveChart({timeHistory,Pricehistory}){
        const plotRef = useRef(null)
        useEffect(() =>{
          if(plotRef.current){
            Plotly.react(
              plotRef.current,[
                {
                  x:timeHistory,
                  y:Pricehistory,
                  type:"scatter",
                  mode:"lines+markers",
                  marker:{"color":"black"},
                  name:"Live Market Updates"
                }
              ],
              {title:"Live Market Updates", autosize:true}
            )
          }
        },[timeHistory,Pricehistory])
        return <div ref={plotRef} style={{height:"400px",width:"100%"}}/>

      }
      function DataToExcel(sheetdata){
        const worksheet = XLSX.utils.json_to_sheet(sheetdata);//here when to we json_to_sheet it is understood that our data will be in dictionary form now it will be conveted into sheet inserted data with keys as row heraders and values as key headers values which belongs to that key s here the data get converted into excel format and distinguished between rows and columns.
        const workbook = XLSX.utils.book_new();//while this creates new excel sheet only creates nothing has been putten inside it just creates placeholder for the data to put in.
        XLSX.utils.book_append_sheet(workbook,worksheet,`${company}_Stock_Data`);//now this will take the new workbook we created with book_new() there in that sheet put in the worksheet(data) to put in and down that the sheet-1,sheet-2 like that we have options for new tab their the data will put in sheet1 and name that as company stock prices.
        XLSX.writeFile(workbook,`${company}:${timeframe}_history.xlsx`);//while this will trigger the download i mean when user will click on add to excel it will firstly arrange and convert dict into sheet formatted data by distinguishing the rows and columns and than create new workbook where the data we want to ut in and with putting the data into it the rename of that sheet will be done and than after that all the file will be saved as name we will mention like company5years history.xlsx file on user environment.

      }
      async function OTPVerification(event){
            event.preventDefault();
            setSubmittingOtp(true)
            try{
                if (!otp){
                    setmessage("OTP is mandatory!")
                    return
                }
                
                const response = await fetch("http://192.168.1.4:5000/user/new_demat_record",{
                    method:"POST",
                    headers:{"Content-Type":"application/json"},
                    credentials:"include",
                    body:JSON.stringify({otp})


                })
                if(response.ok){
                    setmessage("Demat account created successfully!")
                    setdematverified(true)
                    setMessageType("success")

                }
                else{
                    setmessage("There is an issue creating your account, please try again!")
                    setdematverified(false)
                    setMessageType("error")
                }
            }
            catch(error){
                console.log("Error",error)
                setmessage("There is an server-side error, please cooperate try again later!")
                alert("There is an server-side error, please cooperate try again later!")
            }
            finally{
                setSubmittingOtp(false)
            }

            
        }

    // Start a 2-minute countdown as soon as the OTP form opens
    useEffect(() => {
        if (otpForm){
            setTimeLeft(120)
        }
    }, [otpForm])

    // Tick the countdown down every second while the OTP form is open
    useEffect(() => {
        if (!otpForm || timeLeft <= 0) return;
        const interval = setInterval(() => {
            setTimeLeft((prev) => prev - 1)
        }, 1000)
        return () => clearInterval(interval)
    }, [otpForm, timeLeft])

    return(
      <>
      {!dematverified && (
        <>
          <style>
              {`@import url('https://fonts.googleapis.com/css2?family=Poppins:wght@400;600;700;800&display=swap');`}
          </style>

          {message && (
              <div style={{ ...s.toast(messageType), maxWidth: "420px", margin: "16px auto" }}>
                <span style={{ fontSize: "15px" }}>{messageType === "success" ? "✓" : "✕"}</span>
                <span style={{ flex: 1 }}>{message}</span>
                <button
                  onClick={() => setmessage("")}
                  style={{
                    background: "none",
                    border: "none",
                    cursor: "pointer",
                    color: "inherit",
                    opacity: 0.6,
                    fontSize: "14px",
                    padding: "0 4px",
                  }}
                  aria-label="Dismiss"
                >
                  ✕
                </button>
              </div>
          )}

          {!detailsfetched ? (
            // ---------- STAGE 1: prompt to create a demat account ----------
            <div style={heroWrap}>
              <div style={heroIcon}>📈</div>
              <h2 style={heroTitle}>Open Your Demat Account</h2>
              <p style={heroSubtitle}>
                Fetch your account details in a click and start investing today.
              </p>
              <button
                onClick={(event) => CheckUserCredentials(event)}
                style={{
                  ...glowButton,
                  opacity: checkingDetails ? 0.7 : 1,
                  cursor: checkingDetails ? "not-allowed" : "pointer",
                }}
                disabled={checkingDetails}
                onMouseEnter={(e) => { if(!checkingDetails) e.currentTarget.style.transform = "scale(1.05)" }}
                onMouseLeave={(e) => { e.currentTarget.style.transform = "scale(1)" }}
              >
                {checkingDetails ? "Fetching your details..." : "✨ Create Demat Account"}
              </button>
            </div>
          ) : (
            <div style={dematCardStyle}>
              {!otpForm ? (
                // ---------- STAGE 2: show fetched details, ask to verify ----------
                <div style={{ width: "100%", animation: "slideBounceIn 0.6s cubic-bezier(0.34,1.56,0.64,1) both" }}>
                  <h3 style={cardHeading}>We found your account details</h3>
                  <div style={detailRowsWrap}>
                    <div style={detailRow}>
                      <span style={detailLabel}>Name</span>
                      <span style={detailValue}>{name}</span>
                    </div>
                    <div style={detailRow}>
                      <span style={detailLabel}>Account Number</span>
                      <span style={detailValue}>{account}</span>
                    </div>
                    <div style={detailRow}>
                      <span style={detailLabel}>KYC Status</span>
                      <span style={{
                        ...detailValue,
                        color: kycstatus === "verified" ? C.green : C.red,
                        fontWeight: 700,
                      }}>
                        {String(kycstatus)}
                      </span>
                    </div>
                  </div>
                  <button
                    onClick={() => setotpForm(true)}
                    style={{ ...primaryBtn, marginTop: "20px", width: "100%" }}
                  >
                    Verify Me
                  </button>
                </div>
              ) : (
                // ---------- STAGE 3: OTP entry with countdown timer ----------
                <div style={{ width: "100%", animation: "slideBounceIn 0.6s cubic-bezier(0.34,1.56,0.64,1) both" }}>
                  <div style={{ fontSize: "32px", marginBottom: "8px" }}>🔐</div>
                  <h3 style={cardHeading}>Enter the OTP</h3>
                  <p style={cardSubtext}>We've sent a one-time code to verify your identity.</p>

                  <p style={{ ...timerText, color: timeLeft === 0 ? C.red : C.gray400 }}>
                    {timeLeft > 0
                      ? `Expires in ${Math.floor(timeLeft / 60)}:${String(timeLeft % 60).padStart(2, "0")}`
                      : "OTP expired"}
                  </p>

                  <form
                    onSubmit={(event) => OTPVerification(event)}
                    style={{ display: "flex", gap: "10px", justifyContent: "center", marginTop: "12px" }}
                  >
                    <input
                      type="number"
                      placeholder="Enter OTP"
                      value={otp}
                      onChange={(event) => setotp(event.target.value)}
                      style={otpInputStyle}
                    />
                    <button type="submit" style={primaryBtn} disabled={submittingOtp || timeLeft === 0}>
                      {submittingOtp ? "Verifying..." : "Submit"}
                    </button>
                  </form>

                  {timeLeft === 0 && (
                    <button
                      onClick={() => setTimeLeft(120)}
                      style={{
                        ...primaryBtn,
                        marginTop: "14px",
                        background: C.white,
                        color: C.purple,
                        border: `1.5px solid ${C.purple}`,
                      }}
                    >
                      Resend OTP
                    </button>
                  )}
                </div>
              )}
            </div>
          )}
        </>
        
      )}
       {dematverified && (
        
        <div style={{ padding: "0 32px 32px" }}>
          {message && (
                <div style={{ ...s.toast(messageType), marginBottom: "20px" }}>
                  <span style={{ fontSize: "15px" }}>{messageType === "success" ? "✓" : "✕"}</span>
                  <span style={{ flex: 1 }}>{message}</span>
                  <button
                    onClick={() => setmessage("")}
                    style={{
                      background: "none",
                      border: "none",
                      cursor: "pointer",
                      color: "inherit",
                      opacity: 0.6,
                      fontSize: "14px",
                      padding: "0 4px",
                    }}
                    aria-label="Dismiss"
                  >
                    ✕
                  </button>
                </div>
              )}
          {showinvestments ? (
            company === "" ? (
              // ---------- COMPANY LIST VIEW ----------
              <>
                <h1 style={s.pageTitle}>Select a company</h1>
                <p style={{ ...s.pageSubtitle, marginBottom: "24px" }}>
                  Tap a company to see its live price and chart.
                </p>

                {loadingCompanies ? (
                  <div style={{
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    justifyContent: "center",
                    padding: "60px 32px",
                    animation: "fadeIn 0.3s ease both",
                  }}>
                    <div style={{
                      width: "36px",
                      height: "36px",
                      border: `3px solid ${C.gray200}`,
                      borderTopColor: C.purple,
                      borderRadius: "50%",
                      animation: "spin 0.8s linear infinite",
                      marginBottom: "14px",
                    }} />
                    <p style={{ fontSize: "14px", color: C.gray400, fontWeight: "500" }}>
                      Loading companies, please wait...
                    </p>
                  </div>
                ) : (
                  <div style={{
                    display: "grid",
                    gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))",
                    gap: "12px",
                  }}>
                    {CompanyList.map((symbol, index) => (
                      <button
                        key={index}
                        onClick={() => {
                          console.log("Selected company:", symbol);
                          setcompany(symbol);
                        }}
                        style={{
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "space-between",
                          padding: "16px 18px",
                          background: C.white,
                          border: `1px solid ${C.gray200}`,
                          borderRadius: "12px",
                          cursor: "pointer",
                          boxShadow: "0 1px 3px rgba(0,0,0,0.05)",
                          transition: "all 0.15s",
                          textAlign: "left",
                          animation: `fadeSlideUp 0.35s cubic-bezier(0.22,1,0.36,1) ${index * 0.03}s both`,
                        }}
                        onMouseEnter={(e) => {
                          e.currentTarget.style.borderColor = C.purple;
                          e.currentTarget.style.boxShadow = "0 4px 16px rgba(124,58,237,0.12)";
                        }}
                        onMouseLeave={(e) => {
                          e.currentTarget.style.borderColor = C.gray200;
                          e.currentTarget.style.boxShadow = "0 1px 3px rgba(0,0,0,0.05)";
                        }}
                      >
                        <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                          <div style={{
                            width: "34px",
                            height: "34px",
                            borderRadius: "8px",
                            background: C.purpleBg,
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            fontSize: "14px",
                            fontWeight: "700",
                            color: C.purple,
                            flexShrink: 0,
                          }}>
                            {symbol.slice(0, 2).toUpperCase()}
                          </div>
                          <span style={{ fontSize: "14px", fontWeight: "600", color: C.gray800 }}>
                            {symbol}
                          </span>
                        </div>
                        <span style={{ fontSize: "16px", color: C.gray400 }}>›</span>
                      </button>
                    ))}
                  </div>
                )}
              </>
            ) : (
              // ---------- COMPANY DETAIL VIEW ----------
              <>
                <button
                  onClick={() => setcompany("")}
                  style={{ ...s.btnSecondary, marginBottom: "20px", display: "inline-flex", alignItems: "center", gap: "6px" }}
                >
                  ← Back to companies
                </button>

                {/* Header row: company name on left, Buy/Sell opposite it on right */}
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "12px" }}>
                  <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                    <div style={{
                      width: "40px", height: "40px", borderRadius: "10px",
                      background: C.purpleBg, display: "flex", alignItems: "center",
                      justifyContent: "center", fontWeight: "700", fontSize: "15px", color: C.purple,
                    }}>
                      {company.slice(0, 2).toUpperCase()}
                    </div>
                    <h1 style={{ ...s.pageTitle, margin: 0 }}>{company}</h1>
                  </div>

                  <div style={{ display: "flex", gap: "8px" }}>
                    <button
                      style={{ ...s.btnPrimary, background: "linear-gradient(135deg, #10B981, #059669)" }}
                      type="button" data-bs-toggle="modal" data-bs-target="#staticBackdrop"
                    >
                      📈 Buy
                    </button>
                    <button
                      style={{ ...s.btnPrimary, background: "linear-gradient(135deg, #EF4444, #DC2626)" }}
                      type="button" data-bs-toggle="modal" data-bs-target="#staticBackdrop2"
                    >
                      📉 Sell
                    </button>
                  </div>
                </div>

                {/* Timeframe ticker, lined up under the header */}
                <div style={{ display: "flex", gap: "6px", marginBottom: "20px" }}>
                  {["1day", "5days", "1week", "1month", "3month", "1year"].map((tf, index) => (
                    <button
                      key={index}
                      onClick={() => {
                        settimeframe(tf);
                        CompanyData(company, tf);
                      }}
                      style={{
                        padding: "6px 14px",
                        borderRadius: "20px",
                        fontSize: "13px",
                        fontWeight: "600",
                        border: `1.5px solid ${timeframe === tf ? C.purple : C.gray200}`,
                        background: timeframe === tf ? C.purpleBg : C.white,
                        color: timeframe === tf ? C.purple : C.gray600,
                        cursor: "pointer",
                      }}
                    >
                      {tf}
                    </button>
                  ))}
                </div>

                {/* Live price / volatility cards */}
                <div style={{ ...s.cardGrid, marginTop: "8px" }}>
                  <div style={{ ...s.card, ...s.cardStagger0 }}>
                    <div style={s.cardIcon}>📈</div>
                    <div style={s.cardLabel}>Live Price</div>
                    <div style={s.cardValue}>₹{MarketData ? MarketData.price : "Loading"}</div>
                  </div>
                  <div style={{ ...s.card, ...s.cardStagger1 }}>
                    <div style={s.cardIcon}>📊</div>
                    <div style={s.cardLabel}>Volatility</div>
                    <div style={s.cardValue}>{MarketData ? MarketData.volatality : "Loading..."}</div>
                  </div>
                </div>

                {/* Live socket chart */}
                <div style={{ ...s.card, ...s.cardStagger2, marginTop: "16px" }}>
                  <h1 style={{ ...s.pageTitle, fontSize: "18px", marginBottom: "16px" }}>Live market update</h1>
                  <LiveChart timeHistory={timeHistory} Pricehistory={Pricehistory} />
                </div>

                {/* Historical chart + table, driven by CompanyData(company, timeframe) */}
                {chartdata.length > 0 && (
                  <div style={{ ...s.card, marginTop: "16px" }}>
                    <h1 style={{ ...s.pageTitle, fontSize: "18px", marginBottom: "16px" }}>
                      Historical — {timeframe}
                    </h1>
                    <LineChart width={600} height={300} data={chartdata}>
                      <XAxis dataKey="date" />
                      <YAxis />
                      <Line type="monotone" dataKey="price" stroke={C.purple} strokeWidth={2} />
                    </LineChart>

                    <div style={{
                          ...s.card,
                          marginTop: "16px",
                          padding: 0,
                          overflow: "hidden",
                        }}>
                        <div style={{ padding: "18px 20px 14px" }}>
                          <h1 style={{ ...s.pageTitle, fontSize: "15px" }}>Price History</h1>
                          <p style={{ ...s.pageSubtitle, marginBottom: 0 }}>{timeframe} · {company}</p>
                        </div>
                        <button onClick={() =>{DataToExcel(stockdata)}} className="btn btn-info">Download To Excel</button>
                        <div style={{ overflowX: "auto" }}>
                          <table style={{ width: "100%", borderCollapse: "collapse", fontSize: "13px" }}>
                            <thead>
                              <tr style={{ background: C.gray50 }}>
                                <th style={{
                                  textAlign: "left", padding: "10px 20px", fontSize: "10px",
                                  fontWeight: "700", color: C.gray400, textTransform: "uppercase",
                                  letterSpacing: "0.06em", borderBottom: `1px solid ${C.gray200}`,
                                }}>Date</th>
                                <th style={{
                                  textAlign: "right", padding: "10px 16px", fontSize: "10px",
                                  fontWeight: "700", color: C.gray400, textTransform: "uppercase",
                                  letterSpacing: "0.06em", borderBottom: `1px solid ${C.gray200}`,
                                }}>Open</th>
                                <th style={{
                                  textAlign: "right", padding: "10px 16px", fontSize: "10px",
                                  fontWeight: "700", color: C.gray400, textTransform: "uppercase",
                                  letterSpacing: "0.06em", borderBottom: `1px solid ${C.gray200}`,
                                }}>High</th>
                                <th style={{
                                  textAlign: "right", padding: "10px 16px", fontSize: "10px",
                                  fontWeight: "700", color: C.gray400, textTransform: "uppercase",
                                  letterSpacing: "0.06em", borderBottom: `1px solid ${C.gray200}`,
                                }}>Low</th>
                                <th style={{
                                  textAlign: "right", padding: "10px 20px", fontSize: "10px",
                                  fontWeight: "700", color: C.gray400, textTransform: "uppercase",
                                  letterSpacing: "0.06em", borderBottom: `1px solid ${C.gray200}`,
                                }}>Close</th>
                              </tr>
                            </thead>
                            <tbody>
                              {stockdata.map((data, i) => {
                                const isUp = data.close >= data.open;
                                return (
                                  <tr
                                    key={i}
                                    style={{ borderBottom: `1px solid ${C.gray100}`, transition: "background 0.1s" }}
                                    onMouseEnter={(e) => e.currentTarget.style.background = C.gray50}
                                    onMouseLeave={(e) => e.currentTarget.style.background = "transparent"}
                                  >
                                    <td style={{ padding: "11px 20px", color: C.gray600, fontWeight: "500" }}>
                                      {data.date}
                                    </td>
                                    <td style={{ padding: "11px 16px", textAlign: "right", color: C.gray800, fontVariantNumeric: "tabular-nums" }}>
                                      {Math.round(data.open)}
                                    </td>
                                    <td style={{ padding: "11px 16px", textAlign: "right", color: C.green, fontWeight: "600", fontVariantNumeric: "tabular-nums" }}>
                                      {Math.round(data.high)}
                                    </td>
                                    <td style={{ padding: "11px 16px", textAlign: "right", color: C.red, fontWeight: "600", fontVariantNumeric: "tabular-nums" }}>
                                      {Math.round(data.low)}
                                    </td>
                                    <td style={{
                                      padding: "11px 20px", textAlign: "right", fontWeight: "700",
                                      color: isUp ? C.green : C.red, fontVariantNumeric: "tabular-nums",
                                    }}>
                                      <span style={{
                                        display: "inline-flex", alignItems: "center", gap: "4px",
                                      }}>
                                        {isUp ? "▲" : "▼"} {Math.round(data.close)}
                                      </span>
                                    </td>
                                  </tr>
                                );
                              })}
                            </tbody>
                          </table>
                        </div>
                    </div>
                  </div>
                )}

                {/* --- your existing Buy modal, untouched --- */}
                <div className="modal fade" id="staticBackdrop" data-bs-backdrop="static" data-bs-keyboard="false" tabIndex="-1" aria-labelledby="staticBackdropLabel" aria-hidden="true">
                  <div className="modal-dialog">
                    <div className="modal-content" style={{ borderRadius: "16px", border: "none", boxShadow: "0 24px 64px rgba(0,0,0,0.2)" }}>
                      <div className="modal-header" style={{ border: "none", padding: "24px 24px 0" }}>
                        <div>
                          <h5 style={{ margin: 0, fontSize: "18px", fontWeight: "700", color: C.gray800 }}>Buy {company}</h5>
                          <p style={{ margin: "2px 0 0", fontSize: "13px", color: C.gray400 }}>Confirm your purchase details</p>
                        </div>
                        <button type="button" className="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
                      </div>

                      <form onSubmit={(event) => SubmitStockData(event, 'Buy')}>
                        <div className="modal-body" style={{ padding: "20px 24px" }}>

                          {/* Read-only price info, side by side */}
                          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "10px", marginBottom: "16px" }}>
                            <div style={{ background: C.gray50, borderRadius: "10px", padding: "12px 14px" }}>
                              <div style={s.cardLabel}>Current Price</div>
                              <div style={{ fontSize: "16px", fontWeight: "700", color: C.gray800 }}>
                                ₹{lastest ? Math.round(lastest.close) : 0}{/* for rounding we did from Math.round() method */}
                              </div>
                            </div>
                            <div style={{ background: C.gray50, borderRadius: "10px", padding: "12px 14px" }}>
                              <div style={s.cardLabel}>Account Balance</div>
                              <div style={{ fontSize: "16px", fontWeight: "700", color: C.gray800 }}>
                                ₹{Math.round(balance)}
                              </div>
                            </div>
                            <div style={{ background: C.greenBg, borderRadius: "10px", padding: "12px 14px" }}>
                              <div style={{ ...s.cardLabel, color: C.green }}>Today's High</div>
                              <div style={{ fontSize: "16px", fontWeight: "700", color: C.gray800 }}>
                                ₹{lastest ? Math.round(lastest.high) : 0}
                              </div>
                            </div>
                            <div style={{ background: C.redBg, borderRadius: "10px", padding: "12px 14px" }}>
                              <div style={{ ...s.cardLabel, color: C.red }}>Today's Low</div>
                              <div style={{ fontSize: "16px", fontWeight: "700", color: C.gray800 }}>
                                ₹{lastest ? Math.round(lastest.low) : 0}
                              </div>
                            </div>
                          </div>

                          <div style={s.modalDivider}></div>

                          {/* Editable quantity */}
                          <label style={s.label} htmlFor="buyQuantity">Quantity</label>
                          <input
                            type="number"
                            id="buyQuantity"
                            style={s.input}
                            placeholder="Enter the quantity"
                            value={quantity}
                            onChange={(event) => setquantity(Number(event.target.value))}
                          />

                          {/* Computed total, read-only styled */}
                          <label style={s.label} htmlFor="buyTotal">Total Price / Investment</label>
                          <input
                            type="number"
                            id="buyTotal"
                            style={s.inputDisabled}
                            value={Math.round(totalPrice)}
                            disabled
                          />
                        </div>

                        <div className="modal-footer" style={{ border: "none", padding: "0 24px 24px" }}>
                          <button type="submit" style={{ ...s.btnPrimary, width: "100%", padding: "12px" }}>
                            Confirm Buy
                          </button>
                        </div>
                      </form>
                    </div>
                  </div>
                </div>
                {/* --- your existing Sell modal, untouched --- */}
                <div className="modal fade" id="staticBackdrop2" data-bs-backdrop="static" data-bs-keyboard="false" tabIndex="-1" aria-labelledby="staticBackdropLabel2" aria-hidden="true">
                  <div className="modal-dialog">
                    <div className="modal-content" style={{ borderRadius: "16px", border: "none", boxShadow: "0 24px 64px rgba(0,0,0,0.2)" }}>
                      <div className="modal-header" style={{ border: "none", padding: "24px 24px 0" }}>
                        <div>
                          <h5 style={{ margin: 0, fontSize: "18px", fontWeight: "700", color: C.gray800 }}>Sell {company}</h5>
                          <p style={{ margin: "2px 0 0", fontSize: "13px", color: C.gray400 }}>Confirm your sale details</p>
                        </div>
                        <button type="button" className="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
                      </div>

                      <form onSubmit={(event) => SubmitStockData(event, 'Sell')}>
                        <div className="modal-body" style={{ padding: "20px 24px" }}>

                          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "10px", marginBottom: "16px" }}>
                            <div style={{ background: C.gray50, borderRadius: "10px", padding: "12px 14px" }}>
                              <div style={s.cardLabel}>Current Price</div>
                              <div style={{ fontSize: "16px", fontWeight: "700", color: C.gray800 }}>
                                ₹{lastest ? Math.round(lastest.close) : 0}
                              </div>
                            </div>
                            <div style={{ background: C.gray50, borderRadius: "10px", padding: "12px 14px" }}>
                              <div style={s.cardLabel}>Account Balance</div>
                              <div style={{ fontSize: "16px", fontWeight: "700", color: C.gray800 }}>
                                ₹{Math.round(balance)}
                              </div>
                            </div>
                            <div style={{ background: C.greenBg, borderRadius: "10px", padding: "12px 14px" }}>
                              <div style={{ ...s.cardLabel, color: C.green }}>Today's High</div>
                              <div style={{ fontSize: "16px", fontWeight: "700", color: C.gray800 }}>
                                ₹{lastest ? Math.round(lastest.high) : 0}
                              </div>
                            </div>
                            <div style={{ background: C.redBg, borderRadius: "10px", padding: "12px 14px" }}>
                              <div style={{ ...s.cardLabel, color: C.red }}>Today's Low</div>
                              <div style={{ fontSize: "16px", fontWeight: "700", color: C.gray800 }}>
                                ₹{lastest ? Math.round(lastest.low) : 0}
                              </div>
                            </div>
                          </div>

                          <div style={s.modalDivider}></div>

                          <label style={s.label} htmlFor="sellQuantity">Sell Quantity</label>
                          <input
                            type="number"
                            id="sellQuantity"
                            style={s.input}
                            placeholder="Enter the quantity"
                            value={sell_quantity}
                            onChange={(event) => setsell_quantity(Number(event.target.value))}
                          />

                          <label style={s.label} htmlFor="sellTotal">Total Price / Investment</label>
                          <input
                            type="number"
                            id="sellTotal"
                            style={s.inputDisabled}
                            value={Math.round(totalPrice)}
                            disabled
                          />
                        </div>

                        <div className="modal-footer" style={{ border: "none", padding: "0 24px 24px" }}>
                          <button type="submit" style={{ ...s.btnPrimary, width: "100%", padding: "12px", background: "linear-gradient(135deg, #EF4444, #DC2626)" }}>
                            Confirm Sell
                          </button>
                        </div>
                      </form>
                    </div>
                  </div>
                </div>
              </>
            )
          ) : (
            <div style={{
              textAlign: "center",
              padding: "70px 32px",
              animation: "fadeSlideUp 0.5s cubic-bezier(0.22,1,0.36,1) both"
            }}>
              <div style={{
                fontSize: "50px",
                marginBottom: "16px",
                display: "inline-block",
                animation: "marketPulse 2.2s ease-in-out infinite"
              }}>📉</div>
              <h2 style={{
                fontSize: "22px",
                fontWeight: "800",
                color: C.purpleDark,
                margin: "0 0 8px 0",
              }}>
                {message || "Market data isn't available right now"}
              </h2>
              <p style={{ fontSize: "14px", color: C.gray400 }}>
                Don't worry — you can still set up your demat account from the Buy / Sell tab above.
              </p>
            </div>
          )}
        </div>
        )} 
      </>
    )
}

export default LiveMarket;