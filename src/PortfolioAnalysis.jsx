import { useState, useEffect } from "react";
import { PieChart, Pie, Cell, Tooltip, Legend, ResponsiveContainer } from "recharts";

const COLORS = ["#C9A227", "#4FC3F7", "#34D399", "#F0A85E", "#F87171", "#BA68C8", "#4DB6AC"];


function PortfolioAnalysis(){
    const [message,setmessage] = useState("")
    const [piechart,setpiechart] = useState([])
    useEffect(() =>{
        async function CreatingPieChart(){
            try{
            const response = await fetch("http://192.168.1.4:5000/user/get_sector_name",{
                method:"POST",
                credentials:"include"

            })
            if (response.ok){
                const result = await response.json()
                setmessage("The Data has been floaded successfully!")
                setpiechart(result.data)

            }
            else{
                setmessage("The Error has been occured")

            }

        }
        catch(error){
            setmessage("Internal Server has been occured")
            console.log("Error",error)
        }
    
        }
        CreatingPieChart();
        },[])
        

    return(
        <>
        <style>
            {`
                @import url('https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,400;9..144,500;9..144,600&family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500;700&display=swap');

                .pa-root {
                    font-family: 'Inter', system-ui, sans-serif;
                    color: #EDF1F7;
                    background: #0B1220;
                    min-height: 100%;
                    padding: 32px 20px 56px;
                }
                .pa-num { font-family: 'JetBrains Mono', monospace; }

                @keyframes pa-fade-up {
                    from { opacity: 0; transform: translateY(14px); }
                    to { opacity: 1; transform: translateY(0); }
                }

                .pa-wrap {
                    max-width: 760px;
                    margin: 0 auto;
                }
                .pa-eyebrow {
                    font-size: 12px;
                    letter-spacing: 0.14em;
                    text-transform: uppercase;
                    color: #8A96AC;
                    margin-bottom: 6px;
                }
                .pa-title {
                    font-family: 'Fraunces', serif;
                    font-size: 26px;
                    font-weight: 500;
                    color: #F4E7C1;
                    margin: 0 0 24px 0;
                }

                .pa-card {
                    border-radius: 14px;
                    background: linear-gradient(160deg, #131C2E 0%, #16233A 100%);
                    border: 1px solid #24304A;
                    padding: 24px;
                    margin-bottom: 28px;
                    animation: pa-fade-up 0.5s ease-out;
                }
                .pa-card-title {
                    font-family: 'Fraunces', serif;
                    font-size: 18px;
                    font-weight: 500;
                    color: #EDF1F7;
                    margin: 0 0 12px 0;
                }

                .pa-empty {
                    text-align: center;
                    padding: 40px 20px;
                    color: #8A96AC;
                    font-size: 14px;
                }

                .pa-table-card {
                    border-radius: 14px;
                    background: #131C2E;
                    border: 1px solid #212C44;
                    overflow: hidden;
                    animation: pa-fade-up 0.55s ease-out;
                }
                table.pa-table {
                    width: 100%;
                    border-collapse: collapse;
                }
                .pa-table thead th {
                    text-align: left;
                    font-size: 11.5px;
                    letter-spacing: 0.1em;
                    text-transform: uppercase;
                    color: #8A96AC;
                    font-weight: 600;
                    padding: 14px 18px;
                    border-bottom: 1px solid #212C44;
                    background: #0F1729;
                }
                .pa-table tbody td {
                    padding: 14px 18px;
                    font-size: 14.5px;
                    border-bottom: 1px solid #1B2537;
                    color: #DCE4F2;
                }
                .pa-table tbody tr:last-child td {
                    border-bottom: none;
                }
                .pa-table tbody tr {
                    transition: background 0.15s ease;
                }
                .pa-table tbody tr:hover {
                    background: #17213A;
                }
                .pa-sector-cell {
                    display: flex;
                    align-items: center;
                    gap: 10px;
                    font-weight: 600;
                }
                .pa-dot {
                    width: 9px;
                    height: 9px;
                    border-radius: 50%;
                    flex-shrink: 0;
                }
                .pa-high { color: #34D399; }
                .pa-low { color: #F87171; }
            `}
        </style>
        <div className="pa-root">
            <div className="pa-wrap">
                <div className="pa-eyebrow">Portfolio Breakdown</div>
                <h1 className="pa-title">Sector Allocation</h1>

                <div className="pa-card">
                    <h2 className="pa-card-title">Holdings by Sector</h2>
                    {piechart.length === 0 ? (
                        <div className="pa-empty">{message || "Loading sector data..."}</div>
                    ) : (
                        <ResponsiveContainer width="100%" height={350}>
                            <PieChart>
                                <Pie
                                 data={piechart}
                                 dataKey="current_value"
                                 nameKey="sector"
                                 cx="50%"
                                 cy="50%"
                                 outerRadius={120}
                                 label={({ sector, percent }) => `${sector} ${(percent * 100).toFixed(1)}%`}
                                >
                                    {piechart.map((pies,index) => (
                                        <Cell key={pies.sector} fill={COLORS[index % COLORS.length]} />
                                    ))}
                                </Pie>
                                <Tooltip
                                    formatter={(current_value) => `₹${current_value.toFixed(2)}`}
                                    contentStyle={{ background: "#10182A", border: "1px solid #26314A", borderRadius: "8px", color: "#EDF1F7" }}
                                    itemStyle={{ color: "#EDF1F7" }}
                                    labelStyle={{ color: "#8A96AC" }}
                                />
                                <Legend wrapperStyle={{ fontSize: "13px", color: "#B6C0D4" }} />

                            </PieChart>
                        </ResponsiveContainer>
                    )}
                </div>

                {piechart.length > 0 && (
                    <div className="pa-table-card">
                        <table className="pa-table">
                            <thead>
                                <tr><th>Sector</th><th>Holding Value</th><th>Highest</th><th>Lowest</th></tr>
                            </thead>
                            <tbody>
                                {piechart.map((s,index) => (
                                    <tr key={index}>
                                        <td>
                                            <span className="pa-sector-cell">
                                                <span className="pa-dot" style={{ background: COLORS[index % COLORS.length] }}></span>
                                                {s.sector}
                                            </span>
                                        </td>
                                        <td className="pa-num">₹{s.current_value.toFixed(2)}</td>
                                        <td className="pa-num pa-high">₹{s.high.toFixed(2)}</td>
                                        <td className="pa-num pa-low">₹{s.low.toFixed(2)}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                )}
            </div>
        </div>
        </>
    )
}
export default PortfolioAnalysis;