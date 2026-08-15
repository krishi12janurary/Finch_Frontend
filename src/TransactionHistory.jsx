import {useEffect,useState} from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { LineChart,Line,XAxis,YAxis,CartesianGrid,Tooltip,ResponsiveContainer,PieChart, Pie, Cell, Legend } from "recharts";
const COLORS = ["#c9277d", "#4FC3F7", "#34D399", "#5ef0ee", "#F87171", "#a068c8", "#7af8eb"];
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
  pageHeader: { marginBottom: "20px" },
  pageTitle: { fontSize: "18px", fontWeight: "600", color: C.gray800, margin: 0 },
  pageSubtitle: { fontSize: "12px", color: C.gray400, marginTop: "3px" },
  card: {
    background: C.white,
    borderRadius: "16px",
    padding: "24px",
    boxShadow: "0 1px 3px rgba(0,0,0,0.06), 0 4px 16px rgba(124,58,237,0.05)",
    border: `1px solid ${C.gray100}`,
  },
  cardLabel: {
    fontSize: "10px", fontWeight: "700", color: C.gray400,
    textTransform: "uppercase", letterSpacing: "0.06em", marginBottom: "6px",
  },
  pageEnter: { animation: "fadeSlideUp 0.4s ease both" },
  btnPrimary: {
    padding: "10px 18px", background: "linear-gradient(135deg, #7C3AED, #5B21B6)",
    border: "none", borderRadius: "8px", fontSize: "13px", fontWeight: "600",
    color: C.white, cursor: "pointer",
  },
  btnSecondary: {
    padding: "10px 18px", background: C.white, border: `1.5px solid ${C.gray200}`,
    borderRadius: "8px", fontSize: "13px", fontWeight: "600", color: C.gray600, cursor: "pointer",
  },
  input: {
    width: "100%", padding: "10px 14px", border: `1.5px solid ${C.gray200}`,
    borderRadius: "8px", fontSize: "13px", color: C.gray800, outline: "none",
    boxSizing: "border-box", background: C.gray50, marginBottom: "10px",
  },
};

// ── Reusable, read-only transaction row (pure render helper — no state, no fetch) ──
function TxnRow({ type, amount, category, datetime, status, index, stock_name,quantity }) {
  const isCredit = type === "credit";
  const isInvestment = !!stock_name;//if stockname exsits than remember it as investment row is being shecduling
  return (
    <div
      style={{
        display: "flex", alignItems: "center", justifyContent: "space-between",
        padding: "14px 16px", borderRadius: "12px", marginBottom: "8px",
        border: `1px solid ${C.gray100}`, background: C.white, cursor: "default",
        transition: "all 0.15s", animation: `fadeSlideUp 0.3s ease ${index * 0.02}s both`,
      }}
      onMouseEnter={(e) => { e.currentTarget.style.borderColor = C.purple; e.currentTarget.style.boxShadow = "0 4px 14px rgba(124,58,237,0.10)"; }}
      onMouseLeave={(e) => { e.currentTarget.style.borderColor = C.gray100; e.currentTarget.style.boxShadow = "none"; }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
        <div style={{
          width: "36px", height: "36px", borderRadius: "10px",
          background: isInvestment ? C.purpleBg : (isCredit ? C.greenBg : C.redBg),
          display: "flex", alignItems: "center", justifyContent: "center",
          fontSize: "15px", flexShrink: 0,
        }}>
          {isInvestment ? "📈" : (isCredit ? "↓" : "↑")}
        </div>
        <div>
          <div style={{ fontSize: "13px", fontWeight: "600", color: C.gray800 }}>
            {isInvestment ? `Invested in ${stock_name}` : (category || "—")}
          </div>
          <div style={{ fontSize: "11px", color: C.gray400, marginTop: "1px" }}>
            {isInvestment
              ? `${quantity} share${quantity === 1 ? "" : "s"} · ${datetime}`
              : `${datetime} · ${status}`}
          </div>
        </div>
      </div>
      <div style={{
        fontSize: "14px", fontWeight: "700",
        color: isInvestment ? C.red : (isCredit ? C.green : C.red),
        fontVariantNumeric: "tabular-nums",
      }}>
        {isInvestment ? "-" : (isCredit ? "+" : "-")}₹{amount}
      </div>
    </div>
  );
}



function TransactionHistory(){

    const [message, setmessage] = useState("");
    const [credits_records,setcredits_records]  = useState([])
    const [debits_records,setdebits_records] = useState([])
    const [type,setType] = useState("view_transaction")
    const [category_records,setcategory_records] = useState([])
    const [cat_records,setcat_records] = useState(false)
    const [select_cateogry,setselect_category] = useState("")
    const [showtransfer,setshowtransfer] = useState(false)
    const [StartDate,setStartDate] = useState("")
    const [DateRecord,setDateRecord] = useState([])
    const [DateBool,setDateBool] = useState(false)
    const [debittotal,setdebittotal] = useState("")
    
    const [SelectMonth,setSelectMonth] = useState('')
    const [year,month] = SelectMonth.split("-")
    const [months,setmonths] = useState(false)
    const [monthly_record,setmonthly_record] = useState([])
    const [years,setyears] = useState([])
    const [showyearwise,setshowyearwise] = useState(false)
    const [selectyear,setselectyear] = useState("")
    const [showyeardata,setshowyeardata] = useState([])
    const [linechartdata,setlinechartdata] = useState([])
    const [piechartdata,setpiechartdata] = useState([])
    const [monthlycharts,setmonthlycharts] = useState(false)
    const [yearlycharts,setyearlycharts] = useState(false)
    const [yearlypiedata,setyearlypiedata] = useState([])
    const [yearlylinedata,setyearlylinedata] = useState([])
    const [activeFilterPicker, setActiveFilterPicker] = useState(null); // UI-only: which picker is showing under "Filter by"
    const navigate = useNavigate()

    useEffect(() =>{
        async function SettingYearList(){
          try{
            const response = await fetch("http://localhost:5000/user/transaction_datetime",{
              method:"POST",
              headers:{'Content-Type':"application/json"},
              credentials:"include"
            })
            if(response.ok){
              const result = await response.json()
              setmessage("The list has been updated successfully")
              setyears(result.years)
            }
            else{
              const error = response.json()
              setmessage("The problem has been occured for updating that list" + error.message)
            }
          }
          catch(error){
            setmessage("Error" + error.message)
          }
        }
        SettingYearList();
  },[])

    useEffect(() =>{
      async function TransactionHistories(){
        try{
          if (type === 'view_transaction'){
              const response = await fetch("http://localhost:5000/transaction_history",{
              method:"POST",
              credentials:"include",
              headers:{'Content-Type':"application/json"},
              body:JSON.stringify({type})
            })
            if (response.ok){
              const result  = await response.json()
              setmessage("Transaction History.....")
              setcredits_records(result.credit_record)
              setdebits_records(result.debit_record)
              setDateBool(false)
              setshowyearwise(false)
              setcat_records(false)
              setshowtransfer(true)
              setmonths(false)
              setmonthlycharts(false)
              setyearlycharts(false)
            }
            else{
              const error = await response.json()
              alert("Error:",error.message)
            }
          }
          else if(type === 'filter_transaction'){
            if (!select_cateogry){
              setmessage("Please Find cateogry!")
              alert("Please Select Cateogry")
            }
            const response = await fetch("http://localhost:5000/transaction_history",{
            method:"POST",
            credentials:"include",
            headers:{'Content-Type':"application/json"},
            body:JSON.stringify({type,select_cateogry})
          })
          if (response.ok){
            const result  = await response.json()
            setmessage("Transaction History.....")
            setcategory_records(result.category_records)
            setcat_records(true)
            setDateBool(false)
            setshowtransfer(false)
            setmonths(false)
            setshowyearwise(false)
            setmonthlycharts(false)
            setyearlycharts(false)
          }
          else{
            const error = await response.json()
            alert("Error:",error.message)
          }
          }
          else if(type === 'month_wise'){
            if (!SelectMonth){
              setmessage("Please Select the Month!")
              alert("Please Select Month")
            }
            const response = await fetch("http://localhost:5000/transaction_history",{
            method:"POST",
            credentials:"include",
            headers:{'Content-Type':"application/json"},
            body:JSON.stringify({type:type,year:Number(year),month:Number(month)})
          })
          if (response.ok){
            const result  = await response.json()
            setmessage("Transaction History.....")
            setcat_records(false)
            setDateBool(false)
            setshowtransfer(false)
            setmonths(true)
            setmonthly_record(result.month_record)
            setlinechartdata(result.chart_data)
            setpiechartdata(result.pie_data)
            setdebittotal(result.debit_total)
            
            setshowyearwise(false)
            setmonthlycharts(true)
            setyearlycharts(false)
          }
          else{
            const error = await response.json()
            alert("Error:",error.message)
          }
          }
          else if(type === 'date_wise'){
            if (!StartDate){
              setmessage("Please Find cateogry!")
              alert("Please Select Cateogry")
            }
            const response = await fetch("http://localhost:5000/transaction_history",{
            method:"POST",
            credentials:"include",
            headers:{'Content-Type':"application/json"},
            body:JSON.stringify({type,StartDate})
          })
          if (response.ok){
            const result  = await response.json()
            setmessage("Transaction History.....")
            setDateRecord(result.date_wise_records)
            setdebittotal(result.debit_total)
            
            setcat_records(false)
            setDateBool(true)
            setshowtransfer(false)
            setmonths(false)
            setshowyearwise(false)
            setmonthlycharts(false)
            setyearlycharts(false)
          }
          else{
            const error = await response.json()
            alert("Error:",error.message)
            return;
          }
          }
        else if(type === 'year_wise'){
            if (!selectyear){
              setmessage("Please select the year!")
              alert("Please Select the year")
              return;
            }
            const response = await fetch("http://localhost:5000/transaction_history",{
            method:"POST",
            credentials:"include",
            headers:{'Content-Type':"application/json"},
            body:JSON.stringify({type,selectyear})
          })
          if (response.ok){
            const result  = await response.json()
            setmessage("Transaction History.....")
            setshowyeardata(result.year_wise_records)
            setdebittotal(result.debit_total)
            
            setyearlylinedata(result.yearly_data)
            setyearlypiedata(result.pie_datas)
            setcat_records(false)
            setDateBool(false)
            setshowtransfer(false)
            setmonths(false)
            setshowyearwise(true)
            setmonthlycharts(false)
            setyearlycharts(true)
          }
          else{
            const error = await response.json()
            alert("Error:",error.message)
            return;
          }
          }
        }
        catch(error){
          alert("Error message:" + error.message)
        }
      }
      TransactionHistories();
    },[type,select_cateogry,StartDate,SelectMonth,selectyear])

    const CATEGORY_OPTIONS = [
      { key: "Food_Beverages", label: "🍔 Food & Beverages" },
      { key: "Investments",    label: "📈 Investments" },
      { key: "Games",          label: "🎮 Games & Entertainment" },
      { key: "Dairy",          label: "🥛 Dairy Products" },
      { key: "Skincare",       label: "🧴 Skincare Products" },
      { key: "Medical",        label: "💊 Medical & Medicines" },
      { key: "Stationary",     label: "✏️ Stationary & Xerox" },
      
    ];

    return (
        <>
          <div style={{ ...s.pageHeader, ...s.pageEnter }}>
            <h1 style={s.pageTitle}>Transaction Records</h1>
            <p style={s.pageSubtitle}>Your complete transaction history.</p>
          </div>

          {/* ── Top action row: View All + Filter by ── */}
          <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "16px", flexWrap: "wrap" }}>
            <button
              style={{ ...s.btnPrimary, ...(type === "view_transaction" ? {} : { background: C.white, color: C.purple, border: `1.5px solid ${C.purple}` }) }}
              onClick={() => { setType('view_transaction'); setActiveFilterPicker(null); }}
            >
              View All Transactions
            </button>

            <div className="dropdown">
              <button
                type="button"
                style={{ ...s.btnSecondary, display: "inline-flex", alignItems: "center", gap: "6px" }}
                data-bs-toggle="dropdown"
                aria-expanded="false"
              >
                Filter by ▾
              </button>
              <ul className="dropdown-menu" style={{ borderRadius: "10px", padding: "6px", border: `1px solid ${C.gray100}`, boxShadow: "0 8px 24px rgba(0,0,0,0.1)" }}>
                <li><button className="dropdown-item" style={{ borderRadius: "6px", fontSize: "13px" }} onClick={() => setActiveFilterPicker("category")}>Category</button></li>
                <li><button className="dropdown-item" style={{ borderRadius: "6px", fontSize: "13px" }} onClick={() => setActiveFilterPicker("date")}>Date</button></li>
                <li><button className="dropdown-item" style={{ borderRadius: "6px", fontSize: "13px" }} onClick={() => setActiveFilterPicker("month")}>Month</button></li>
                <li><button className="dropdown-item" style={{ borderRadius: "6px", fontSize: "13px" }} onClick={() => setActiveFilterPicker("year")}>Year</button></li>
              </ul>
            </div>

            {activeFilterPicker && (
              <span style={{ fontSize: "12px", color: C.gray400 }}>
                Filtering by: <strong style={{ color: C.purple }}>{activeFilterPicker}</strong>
              </span>
            )}
          </div>

          {/* ── Inline picker panel, shown based on activeFilterPicker ── */}
          {activeFilterPicker && (
            <div style={{ ...s.card, marginBottom: "20px", padding: "18px 20px" }}>

              {activeFilterPicker === "category" && (
                <div style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>
                  {CATEGORY_OPTIONS.map((c) => (
                    c.label === 'Investments'?(
                      <a
                        key={c.key}
                        style={s.btnSecondary}
                        href ="/user_account_dashboard/SectorInvestment">
                        {c.label}
                      </a>
                    ):(
                      <button
                      key={c.key}
                      style={{
                        ...s.btnSecondary,
                        background: select_cateogry === c.key ? C.purpleBg : C.white,
                        color: select_cateogry === c.key ? C.purple : C.gray600,
                        borderColor: select_cateogry === c.key ? C.purple : C.gray200,
                      }}
                      onClick={() => { setselect_category(c.key); setType('filter_transaction'); }}
                    >
                      {c.label}
                    </button>
                    )
                    
                  ))}
                </div>
              )}

              {activeFilterPicker === "date" && (
                <div style={{ display: "flex", gap: "10px", alignItems: "flex-end" }}>
                  <div style={{ flex: 1 }}>
                    <label style={s.cardLabel}>Select the date</label>
                    <input style={{ ...s.input, marginBottom: 0 }} type="date" value={StartDate} onChange={(event) => setStartDate(event.target.value)} />
                  </div>
                  <button style={s.btnPrimary} onClick={() => setType('date_wise')}>Apply</button>
                </div>
              )}

              {activeFilterPicker === "month" && (
                <div style={{ display: "flex", gap: "10px", alignItems: "flex-end" }}>
                  <div style={{ flex: 1 }}>
                    <label style={s.cardLabel}>Select the month</label>
                    <input style={{ ...s.input, marginBottom: 0 }} type="month" value={SelectMonth} onChange={(event) => setSelectMonth(event.target.value)} />
                  </div>
                  <button style={s.btnPrimary} onClick={() => setType('month_wise')}>Apply</button>
                </div>
              )}

              {activeFilterPicker === "year" && (
                <div style={{ maxWidth: "260px" }}>
                  <label style={s.cardLabel}>Select the year</label>
                  <select
                    style={s.input}
                    value={selectyear}
                    onChange={(event) => { setselectyear(event.target.value); setType('year_wise'); }}
                  >
                    <option value="">Select the year</option>
                    {years.map((i,index) => <option key={index} value={i}>{i}</option>)}
                  </select>
                </div>
              )}
            </div>
          )}

          {/* ── Empty state ── */}
          {!showtransfer && !cat_records && !DateBool && !months && !showyearwise && (
            <div style={{ ...s.card, ...s.cardStagger0 }}>
              <p style={{ fontSize: "13px", color: C.gray400, margin: 0 }}>
                No transactions yet. Once you send or receive money it will appear here.
              </p>
            </div>
          )}

          {/* ── View All Transactions ── */}
          {showtransfer && (
            <div style={{ ...s.card, ...s.pageEnter }}>
              {credits_records.map((items,index) => (
                <TxnRow key={`c-${index}`} index={index} type="credit"
                  amount={items.amount} category={items.category}
                  datetime={items.datetime} status={items.status} />
              ))}
              {debits_records.map((item,index) => (
                item.entry_type === 'transactions'?(
                  <TxnRow key={`d-${index}`} index={index} type="debit"
                  amount={item.amount} category={item.category}
                  datetime={item.datetime} status={item.status} />
                ):(
                  <TxnRow key={`d-${index}`} index={index} 
                  stock_name={item.stock_name}
                  amount={item.amount} quantity={item.quantity}
                  datetime={item.timestamp}  />
                )
                
              ))}
            </div>
          )}

          {/* ── Category filter results ── */}
          {cat_records && (
              <div style={{ ...s.card, ...s.pageEnter }}>
                {category_records.length === 0 ? (
                  <p style={{ fontSize: "13px", color: C.gray400, margin: 0, textAlign: "center", padding: "20px 0" }}>
                    No debit transactions have been made in this category.
                  </p>
                ) : (
                  category_records.map((records,index) => (

                    <TxnRow key={index} index={index} type={records.transaction_type}
                      amount={records.amount} category={records.category}
                      datetime={records.date} status={records.status} />
                  ))
                )}
              </div>
          )}
                      

          {/* ── Date-wise results ── */}
          {DateBool && (
                <>
                  <div style={{ display: "flex", gap: "12px", marginBottom: "16px" }}>
                    <div style={{ ...s.card, flex: 1, padding: "16px 20px" }}>
                      <div style={s.cardLabel}>Total Debit</div>
                      <div style={{ fontSize: "18px", fontWeight: "700", color: C.red }}>₹{debittotal}</div>
                    </div>
                  </div>
                  <div style={{ ...s.card, ...s.pageEnter }}>
                    {DateRecord.length === 0 ? (
                      <p style={{ fontSize: "13px", color: C.gray400, margin: 0, textAlign: "center", padding: "20px 0" }}>
                        No debit transactions have been made on this date.
                      </p>
                    ) : (
                      DateRecord.map((x,index) => (
                        x.entry_type === 'transactions'?(
                          <TxnRow key={index} index={index} type={x.transaction_type}
                          amount={x.amount} category={x.category}
                          datetime={x.timestamp} status={x.status} />
                        ):(
                          <TxnRow key={index} index={index}  stock_name={x.stock_name} 
                          amount={x.amount} quantity={x.quantity}
                          datetime={x.timestamp}  />
                        )
                        
                      ))
                    )}
                  </div>
                </>
              )}

          {/* ── Month-wise results + analytics ── */}
          {months && (
  <>
    <div style={{ display: "flex", gap: "12px", marginBottom: "16px" }}>
      <div style={{ ...s.card, flex: 1, padding: "16px 20px" }}>
        <div style={s.cardLabel}>Total Debit</div>
        <div style={{ fontSize: "18px", fontWeight: "700", color: C.red }}>₹{debittotal}</div>
      </div>
    </div>

    <div style={{ ...s.card, ...s.pageEnter, marginBottom: "24px" }}>
      {monthly_record.length === 0 ? (
        <p style={{ fontSize: "13px", color: C.gray400, margin: 0, textAlign: "center", padding: "20px 0" }}>
          No debit transactions have been made this month.
        </p>
      ) : (
        monthly_record.map((i,index) => (
          i.entry_type === 'transactions'?(
            <TxnRow key={index} index={index} type={i.transaction_type}
            amount={i.amount} category={i.category}
            datetime={i.timestamp} status={i.status} />

          ):(
            <TxnRow key={index} index={index} stock_name={i.stock_name}
            amount={i.amount} quantity={i.quantity}
            datetime={i.timestamp}/>
          )
          
        ))
      )}
    </div>

    {monthlycharts && monthly_record.length > 0 && (
      <>
        <h2 style={{ ...s.pageTitle, fontSize: "16px", marginBottom: "16px" }}>View Analytics</h2>
         <div style={{ ...s.card, marginBottom: "20px" }}>
                    <div style={{ ...s.pageTitle, fontSize: "14px", marginBottom: "12px" }}>Monthly Transaction Trend</div>
                    <ResponsiveContainer width="100%" height={300}>
                      <LineChart data={linechartdata}>
                        <CartesianGrid strokeDasharray="3 3"/>
                        <XAxis dataKey="day"/>
                        <YAxis/>
                        <Tooltip/>
                        <Line type="monotone" dataKey="total_amount" stroke={C.purple} strokeWidth={2}/>
                      </LineChart>
                    </ResponsiveContainer>
                  </div>

                  <div style={s.card}>
                    <div style={{ ...s.pageTitle, fontSize: "14px", marginBottom: "12px" }}>Expense Distribution by Category</div>
                    <ResponsiveContainer width="100%" height={420}>
                      <PieChart>
                        <Pie
                          data={piechartdata}
                          dataKey="amount"
                          nameKey="category"
                          cx="50%"
                          cy="50%"
                          outerRadius={120}
                          label={({name,percent}) => `${name}: ${(percent * 100).toFixed(0)}%`}
                        >
                          {piechartdata.map((p,index) => (
                            <Cell key={p.category} fill={COLORS[index % COLORS.length]} />
                          ))}
                        </Pie>
                        <Tooltip/>
                        <Legend/>
                      </PieChart>
                    </ResponsiveContainer>
                  </div>
                </>
              )}
            </>
          )}


          {/* ── Year-wise results + analytics ── */}
          {showyearwise && (
              <>
                <div style={{ display: "flex", gap: "12px", marginBottom: "16px" }}>
                  <div style={{ ...s.card, flex: 1, padding: "16px 20px" }}>
                    <div style={s.cardLabel}>Total Debit</div>
                    <div style={{ fontSize: "18px", fontWeight: "700", color: C.red }}>₹{debittotal}</div>
                  </div>
                </div>

                <div style={{ ...s.card, ...s.pageEnter, marginBottom: "24px" }}>
                  {showyeardata.length === 0 ? (
                    <p style={{ fontSize: "13px", color: C.gray400, margin: 0, textAlign: "center", padding: "20px 0" }}>
                      No debit transactions have been made this year.
                    </p>
                  ) : (
                    showyeardata.map((i,index) => (
                      i.entry_type === 'transactions'?(
                        <TxnRow key={index} index={index} type={i.transaction_type}
                        amount={i.amount} category={i.category}
                        datetime={i.date} status={i.status} />
                      ):(
                        <TxnRow key={index} index={index} stock_name={i.stock_name} 
                        amount={i.amount} quantity={i.quantity}
                        datetime={i.timestamp}  />
                      )
                      
                    ))
                  )}
                </div>

                {yearlycharts && showyeardata.length > 0 && (
                  <>
                    <h2 style={{ ...s.pageTitle, fontSize: "16px", marginBottom: "16px" }}>View Analytics</h2>
                    <div style={{ ...s.card, marginBottom: "20px" }}>
                    <div style={{ ...s.pageTitle, fontSize: "14px", marginBottom: "12px" }}>Yearly Transaction Trend</div>
                    <ResponsiveContainer width="100%" height={300}>
                      <LineChart data={yearlylinedata}>
                        <CartesianGrid strokeDasharray="3 3"/>
                        <XAxis dataKey="month"/>
                        <YAxis/>
                        <Tooltip/>
                        <Line type="monotone" dataKey="amount" stroke={C.purple} strokeWidth={2}/>
                      </LineChart>
                    </ResponsiveContainer>
                  </div>

                  <div style={s.card}>
                    <div style={{ ...s.pageTitle, fontSize: "14px", marginBottom: "12px" }}>Expense Distribution by Category</div>
                    <ResponsiveContainer width="100%" height={420}>
                      <PieChart>
                        <Pie
                          data={yearlypiedata}
                          dataKey="amount"
                          nameKey="category"
                          cx="50%"
                          cy="50%"
                          outerRadius={120}
                          label={({name,percent}) => `${name}: ${(percent * 100).toFixed(0)}%`}
                        >
                          {yearlypiedata.map((p,index) => (
                            <Cell key={p.category} fill={COLORS[index % COLORS.length]} />
                          ))}
                        </Pie>
                        <Tooltip/>
                        <Legend/>
                      </PieChart>
                    </ResponsiveContainer>
                  </div>
               
                  </>
                )}
              </>
            )}
        </>
    )
}
export default TransactionHistory;