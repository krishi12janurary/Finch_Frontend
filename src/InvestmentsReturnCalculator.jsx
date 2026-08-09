import { useEffect, useState } from "react";

function InvestmentsReturnCalculator() {
    const [message, setmessage] = useState("")
    const [dematverified, setdematverified] = useState(false)
    const [investmentsrecords, setinvestmentsrecords] = useState([])
    const [portfolio, setportfolio] = useState(0)
    const [stockdata, setstockdata] = useState([])
    const livestockdata = stockdata[stockdata.length - 1]
    const [balance, setbalance] = useState(0)
    const [company, setcompany] = useState("")
    const [timeframe, settimeframe] = useState("1day")

    useEffect(() => {
        async function Validate_Demat_Exists() {
            try {
                const response = await fetch("http://192.168.1.4:5000/user/check_demat_exists", {
                    method: "GET",
                    credentials: "include"
                })
                if (response.ok) {
                    setmessage("Demat Account Founded")
                    setdematverified(true)
                } else {
                    setmessage("The account not found!")
                    setdematverified(false)
                }
            } catch (error) {
                setmessage("Error", error)
                setdematverified(false)
            }
        }
        Validate_Demat_Exists();
    }, [])

    useEffect(() => {
        async function View_Investments() {
            try {
                const response = await fetch("http://192.168.1.4:5000/user/investment_portfolio", {
                    method: "GET",
                    credentials: "include"
                })
                if (response.ok) {
                    const result = await response.json()
                    console.log(result.investments)
                    setportfolio(result.portfolio_value)
                    setinvestmentsrecords(result.investments)
                    setmessage("Investment Records Fetched Successfully")
                } else {
                    setmessage("Error Fetching Investment Records")
                    console.log("Error Fetching Investment records")
                }
            } catch (error) {
                setmessage("Error", error)
                console.log("Error fetching investment records:", error)
            }
        }
        View_Investments();
    }, [])

    async function CompanyData(company, timeframe) {
        try {
            if (!company || !timeframe) {
                setmessage("Data is emtpy!")
                return;
            }
            const response = await fetch("http://192.168.1.4:5000/user/select_the_company", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                credentials: "include",
                body: JSON.stringify({ company, timeframe })
            })
            if (response.ok) {
                const result = await response.json()
                console.log(result.data)
                setstockdata(result.data.map(prices => ({
                    "date": prices.Date,
                    "open": prices.Open,
                    "high": prices.High,
                    "low": prices.Low,
                    "close": prices.Close,
                    "volume": prices.Volume,
                })))
                setbalance(result.updated_balance)
            } else {
                setmessage("Error causing")
            }
        } catch (error) {
            console.log("Error", error)
            setmessage("Error", error)
        }
    }

    useEffect(() => {
        if (!company || !timeframe) {
            setmessage("Company or timeframe is empty!")
            return;
        }
        const interval_check = setInterval(() => {
            CompanyData(company, timeframe)
        }, 3000)
        return () => {
            clearInterval(interval_check)
        }
    }, [company, timeframe])

    return (
        <>
            <style>{`
                @import url('https://fonts.googleapis.com/css2?family=Poppins:wght@400;500;600;700;800&display=swap');

                .inv-root {
                    font-family: 'Poppins', sans-serif;
                    background: #f8f7ff;
                    min-height: 100vh;
                    padding: 36px 20px 64px;
                }

                @keyframes inv-fade-up {
                    from { opacity: 0; transform: translateY(16px); }
                    to   { opacity: 1; transform: translateY(0); }
                }
                @keyframes inv-float {
                    0%,100% { transform: translateY(0); }
                    50%     { transform: translateY(-10px); }
                }
                @keyframes inv-pulse {
                    0%,100% { box-shadow: 0 0 0 0 rgba(124,58,237,0.25); }
                    50%     { box-shadow: 0 0 0 10px rgba(124,58,237,0); }
                }
                @keyframes inv-shimmer {
                    0%   { background-position: -300px 0; }
                    100% { background-position: 300px 0; }
                }

                /* ── Portfolio hero banner ── */
                .inv-hero {
                    max-width: 680px;
                    margin: 0 auto 36px;
                    padding: 30px 32px;
                    border-radius: 18px;
                    background: linear-gradient(135deg, #7C3AED 0%, #4d96ff 100%);
                    box-shadow: 0 16px 48px rgba(124,58,237,0.28);
                    animation: inv-fade-up 0.5s ease-out both;
                    position: relative;
                    overflow: hidden;
                }
                .inv-hero::after {
                    content: '';
                    position: absolute;
                    top: -40px; right: -40px;
                    width: 160px; height: 160px;
                    border-radius: 50%;
                    background: rgba(255,255,255,0.07);
                    pointer-events: none;
                }
                .inv-hero-label {
                    font-size: 12px;
                    letter-spacing: 0.12em;
                    text-transform: uppercase;
                    color: rgba(255,255,255,0.65);
                    margin-bottom: 8px;
                    display: flex;
                    align-items: center;
                    gap: 7px;
                }
                .inv-live-dot {
                    width: 7px; height: 7px;
                    border-radius: 50%;
                    background: #fff;
                    opacity: 0.8;
                    animation: inv-pulse 2.2s ease-in-out infinite;
                }
                .inv-hero-value {
                    font-size: 42px;
                    font-weight: 800;
                    color: #fff;
                    margin: 0 0 6px;
                    letter-spacing: -0.02em;
                    line-height: 1;
                }
                .inv-hero-sub {
                    font-size: 13px;
                    color: rgba(255,255,255,0.6);
                    margin: 0 0 22px;
                }
                .inv-hero-cta {
                    display: inline-flex;
                    align-items: center;
                    gap: 8px;
                    padding: 10px 22px;
                    border-radius: 30px;
                    background: rgba(255,255,255,0.18);
                    border: 1.5px solid rgba(255,255,255,0.35);
                    color: #fff;
                    font-size: 13px;
                    font-weight: 600;
                    font-family: 'Poppins', sans-serif;
                    text-decoration: none;
                    transition: background 0.2s, border-color 0.2s;
                    cursor: pointer;
                }
                .inv-hero-cta:hover {
                    background: rgba(255,255,255,0.28);
                    border-color: rgba(255,255,255,0.6);
                    color: #fff;
                }

                /* ── Section title ── */
                .inv-section-head {
                    max-width: 680px;
                    margin: 0 auto 18px;
                    display: flex;
                    align-items: center;
                    gap: 10px;
                }
                .inv-section-title {
                    font-size: 20px;
                    font-weight: 700;
                    color: #2d1b69;
                    margin: 0;
                }
                .inv-section-count {
                    font-size: 12px;
                    font-weight: 600;
                    color: #a78bfa;
                    background: #f1edfb;
                    border-radius: 20px;
                    padding: 2px 10px;
                }

                /* ── Cards ── */
                .inv-grid {
                    max-width: 680px;
                    margin: 0 auto;
                    display: grid;
                    gap: 14px;
                }
                .inv-card {
                    background: #fff;
                    border-radius: 16px;
                    box-shadow: 0 2px 12px rgba(45,27,105,0.07);
                    border: 1px solid #ede9fb;
                    overflow: hidden;
                    animation: inv-fade-up 0.5s ease-out both;
                    transition: transform 0.25s ease, box-shadow 0.25s ease, border-color 0.25s ease;
                }
                .inv-card:hover {
                    transform: translateY(-3px);
                    box-shadow: 0 10px 30px rgba(124,58,237,0.12);
                    border-color: #c4b5fd;
                }

                .inv-card-top {
                    display: flex;
                    align-items: center;
                    gap: 14px;
                    padding: 18px 20px 14px;
                }
                .inv-badge {
                    width: 44px; height: 44px;
                    border-radius: 12px;
                    background: linear-gradient(135deg, #7C3AED, #4d96ff);
                    display: flex; align-items: center; justify-content: center;
                    font-size: 18px; font-weight: 700;
                    color: #fff;
                    flex-shrink: 0;
                    box-shadow: 0 4px 12px rgba(124,58,237,0.3);
                }
                .inv-card-title {
                    font-size: 16px;
                    font-weight: 700;
                    color: #2d1b69;
                    margin: 0;
                    flex: 1;
                }
                .inv-date-pill {
                    font-size: 11px;
                    font-weight: 600;
                    color: #a78bfa;
                    background: #f5f3ff;
                    border: 1px solid #ede9fb;
                    border-radius: 20px;
                    padding: 3px 10px;
                    white-space: nowrap;
                }

                .inv-divider {
                    height: 1px;
                    background: #f1edfb;
                    margin: 0 20px;
                }

                .inv-metrics {
                    display: grid;
                    grid-template-columns: 1fr 1fr;
                    padding: 14px 20px;
                    gap: 8px;
                }
                .inv-metric-label {
                    font-size: 11px;
                    font-weight: 600;
                    letter-spacing: 0.06em;
                    text-transform: uppercase;
                    color: #a78bfa;
                    margin-bottom: 4px;
                }
                .inv-metric-value {
                    font-size: 15px;
                    font-weight: 700;
                    color: #2d1b69;
                }

                .inv-card-footer {
                    padding: 0 20px 18px;
                }
                .inv-analytics-btn {
                    width: 100%;
                    padding: 11px 20px;
                    border-radius: 30px;
                    background: linear-gradient(135deg, #7C3AED, #4d96ff);
                    border: none;
                    color: #fff;
                    font-size: 13.5px;
                    font-weight: 700;
                    font-family: 'Poppins', sans-serif;
                    display: flex; align-items: center; justify-content: center;
                    gap: 8px;
                    cursor: pointer;
                    box-shadow: 0 6px 18px rgba(124,58,237,0.28);
                    transition: transform 0.2s ease, box-shadow 0.2s ease;
                    letter-spacing: 0.01em;
                }
                .inv-analytics-btn:hover {
                    transform: translateY(-2px);
                    box-shadow: 0 10px 24px rgba(124,58,237,0.38);
                }
                .inv-analytics-btn svg { transition: transform 0.2s; }
                .inv-analytics-btn:hover svg { transform: translateX(4px); }

                /* ── Modal overrides — FIXED LAYERING ── */
                .modal-backdrop { background-color: #2d1b69 !important; z-index: 1050 !important; }
                .modal-backdrop.show { opacity: 0.4 !important; }
                .modal { z-index: 1060 !important; }

                .inv-dialog.modal-dialog {
                    max-width: 480px;
                    margin: auto;
                    min-height: calc(100% - 3.5rem);
                    display: flex;
                    align-items: center;
                }
                .inv-modal-shell.modal-content {
                    background: #fff;
                    border: none;
                    border-radius: 20px;
                    box-shadow: 0 24px 64px rgba(45,27,105,0.22);
                    overflow: hidden;
                    font-family: 'Poppins', sans-serif;
                }

                .inv-mhdr.modal-header {
                    background: linear-gradient(135deg, #7C3AED, #4d96ff);
                    border-bottom: none;
                    padding: 22px 24px;
                    display: flex; align-items: center; gap: 14px;
                }
                .inv-mhdr-badge {
                    width: 40px; height: 40px;
                    border-radius: 10px;
                    background: rgba(255,255,255,0.2);
                    border: 1.5px solid rgba(255,255,255,0.35);
                    display: flex; align-items: center; justify-content: center;
                    font-size: 16px; font-weight: 700;
                    color: #fff;
                    flex-shrink: 0;
                }
                .inv-mhdr-text { flex: 1; }
                .inv-mhdr-eyebrow {
                    font-size: 10px;
                    letter-spacing: 0.14em;
                    text-transform: uppercase;
                    color: rgba(255,255,255,0.6);
                    margin-bottom: 2px;
                }
                .inv-modal-title.modal-title {
                    font-size: 17px;
                    font-weight: 700;
                    color: #fff;
                    margin: 0;
                    font-family: 'Poppins', sans-serif;
                }
                .inv-mhdr .btn-close {
                    filter: brightness(0) invert(1);
                    opacity: 0.6;
                    transition: opacity 0.2s;
                    flex-shrink: 0;
                }
                .inv-mhdr .btn-close:hover { opacity: 1; }

                .inv-mbdy.modal-body {
                    padding: 24px;
                    background: #fff;
                    display: flex;
                    flex-direction: column;
                    gap: 14px;
                }

                /* Live price tile */
                .inv-price-tile {
                    padding: 20px 22px;
                    border-radius: 14px;
                    background: #f8f7ff;
                    border: 1.5px solid #ede9fb;
                    display: flex;
                    align-items: center;
                    justify-content: space-between;
                }
                .inv-price-label {
                    font-size: 11px;
                    font-weight: 600;
                    letter-spacing: 0.08em;
                    text-transform: uppercase;
                    color: #a78bfa;
                    margin-bottom: 6px;
                }
                .inv-price-value {
                    font-size: 30px;
                    font-weight: 800;
                    color: #2d1b69;
                    line-height: 1;
                }
                .inv-live-badge {
                    display: flex; align-items: center; gap: 6px;
                    padding: 6px 12px;
                    border-radius: 20px;
                    background: #f1edfb;
                    border: 1px solid #c4b5fd;
                    font-size: 11px;
                    font-weight: 700;
                    color: #7C3AED;
                    letter-spacing: 0.06em;
                }

                /* Return tiles */
                .inv-return-grid {
                    display: grid;
                    grid-template-columns: 1fr 1fr;
                    gap: 12px;
                }
                .inv-return-tile {
                    padding: 18px 16px;
                    border-radius: 14px;
                    border: 1.5px solid #ede9fb;
                    background: #faf9ff;
                    position: relative;
                    overflow: hidden;
                }
                .inv-return-tile.up {
                    border-color: #bbf7d0;
                    background: #f0fdf4;
                }
                .inv-return-tile.down {
                    border-color: #fecdd3;
                    background: #fff1f2;
                }
                .inv-return-label {
                    font-size: 10px;
                    font-weight: 700;
                    letter-spacing: 0.1em;
                    text-transform: uppercase;
                    color: #a78bfa;
                    margin-bottom: 8px;
                }
                .inv-return-tile.up .inv-return-label   { color: #16a34a; }
                .inv-return-tile.down .inv-return-label { color: #e11d48; }
                .inv-return-value {
                    font-size: 20px;
                    font-weight: 800;
                    color: #2d1b69;
                }
                .inv-return-value.irc-up   { color: #16a34a; }
                .inv-return-value.irc-down { color: #e11d48; }
                .inv-return-value.irc-neutral { color: #6b7280; }

                /* shimmer loading */
                .inv-shimmer {
                    display: inline-block;
                    width: 80px; height: 20px;
                    border-radius: 6px;
                    background: linear-gradient(90deg, #ede9fb 25%, #f5f3ff 50%, #ede9fb 75%);
                    background-size: 300px 100%;
                    animation: inv-shimmer 1.4s ease-in-out infinite;
                    vertical-align: middle;
                }

                .inv-mftr.modal-footer {
                    border-top: 1px solid #f1edfb;
                    background: #faf9ff;
                    padding: 14px 24px;
                    display: flex;
                    justify-content: flex-end;
                }
                .inv-close-btn {
                    padding: 9px 24px;
                    border-radius: 30px;
                    background: #fff;
                    border: 1.5px solid #c4b5fd;
                    color: #7C3AED;
                    font-size: 13px;
                    font-weight: 700;
                    font-family: 'Poppins', sans-serif;
                    cursor: pointer;
                    transition: background 0.2s, box-shadow 0.2s;
                }
                .inv-close-btn:hover {
                    background: #f5f3ff;
                    box-shadow: 0 4px 12px rgba(124,58,237,0.15);
                }

                /* ── Locked state ── */
                .inv-locked-wrap {
                    display: flex; flex-direction: column;
                    align-items: center; text-align: center;
                    padding: 70px 32px;
                    margin: 40px auto;
                    max-width: 440px;
                    border-radius: 20px;
                    background: #fff;
                    border: 1px solid #ede9fb;
                    box-shadow: 0 4px 20px rgba(45,27,105,0.08);
                    animation: inv-fade-up 0.6s ease-out;
                }
                .inv-locked-icon {
                    width: 88px; height: 88px;
                    border-radius: 50%;
                    background: linear-gradient(135deg, #f1edfb, #ede9fb);
                    display: flex; align-items: center; justify-content: center;
                    font-size: 38px;
                    margin-bottom: 24px;
                    animation: inv-float 3s ease-in-out infinite, inv-pulse 2.5s ease-out infinite;
                }
                .inv-locked-title {
                    font-size: 22px; font-weight: 800;
                    background: linear-gradient(135deg, #7C3AED, #4d96ff);
                    -webkit-background-clip: text;
                    -webkit-text-fill-color: transparent;
                    margin: 0 0 10px;
                }
                .inv-locked-copy {
                    font-size: 14px; color: #6b7280; line-height: 1.7; margin: 0 0 24px;
                }
                .inv-locked-pill {
                    display: inline-flex; align-items: center; gap: 8px;
                    padding: 11px 24px;
                    border-radius: 30px;
                    background: linear-gradient(135deg, #7C3AED, #4d96ff);
                    color: #fff;
                    font-size: 13px; font-weight: 700;
                    border: none;
                    box-shadow: 0 6px 18px rgba(124,58,237,0.3);
                    cursor: pointer;
                    font-family: 'Poppins', sans-serif;
                }
            `}</style>

            <div className="inv-root">
                {dematverified && (
                    <>
                        {/* ── Portfolio hero ── */}
                        <div className="inv-hero">
                            <div className="inv-hero-label">
                                <span className="inv-live-dot"></span>
                                Portfolio Value
                            </div>
                            <p className="inv-hero-value">₹{portfolio.toFixed(2)}</p>
                            <p className="inv-hero-sub">Across all your active positions</p>
                            <a href="/portfolio_analytics" className="inv-hero-cta">
                                See Portfolio Breakdown
                            </a>
                        </div>

                        {/* ── Section title ── */}
                        <div className="inv-section-head">
                            <h2 className="inv-section-title">Your Investments</h2>
                            <span className="inv-section-count">
                                {investmentsrecords.length} position{investmentsrecords.length !== 1 ? "s" : ""}
                            </span>
                        </div>

                        {/* ── Cards ── */}
                        <div className="inv-grid">
                            {investmentsrecords.map((record, index) => (
                                <div className="inv-card" key={record.id ?? index}>
                                    <div className="inv-card-top">
                                        <div className="inv-badge">{record.company_name.charAt(0)}</div>
                                        <h3 className="inv-card-title">{record.company_name}</h3>
                                        <span className="inv-date-pill">{record.date}</span>
                                    </div>

                                    <div className="inv-divider"></div>

                                    <div className="inv-metrics">
                                        <div>
                                            <div className="inv-metric-label">Shares held</div>
                                            <div className="inv-metric-value">{record.quantity}</div>
                                        </div>
                                        <div>
                                            <div className="inv-metric-label">Invested</div>
                                            <div className="inv-metric-value">₹{record.buy_price.toFixed(2)}</div>
                                        </div>
                                    </div>

                                    <div className="inv-card-footer">
                                        <button
                                            className="inv-analytics-btn"
                                            type="button"
                                            data-bs-toggle="modal"
                                            data-bs-target={`#inv-analytics-${record.id ?? index}`}
                                            onClick={() => {
                                                setcompany(record.company_name)
                                                settimeframe("1day")
                                            }}
                                        >
                                            View Live Analytics
                                        </button>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </>
                )}

                {!dematverified && (
                    <div className="inv-locked-wrap">
                        <div className="inv-locked-icon">🔒</div>
                        <h2 className="inv-locked-title">No Demat Account Found</h2>
                        <p className="inv-locked-copy">
                            Your investment analytics unlock once your demat account is set up and verified.
                        </p>
                        <a className="inv-locked-pill" href="/user_account_dashboard/livemarketupdates">
                            Head to Buy / Sell to get started →
                        </a>
                    </div>
                )}
            </div>

            {/* ── Analytics modals live OUTSIDE .inv-root / .inv-card so nothing clips them ── */}
            {dematverified && investmentsrecords.map((record, index) => {
                const avgstockprice = record.buy_price / record.quantity;
                const pct = livestockdata ? ((livestockdata.close - avgstockprice) / avgstockprice * 100) : null;
                const ret = livestockdata ? ((livestockdata.close - avgstockprice) * record.quantity) : null;
                const pctDir = pct === null ? "" : pct >= 0 ? "up" : "down";
                const pctCls = pct === null ? "irc-neutral" : pct >= 0 ? "irc-up" : "irc-down";
                const retDir = ret === null ? "" : ret >= 0 ? "up" : "down";
                const retCls = ret === null ? "irc-neutral" : ret >= 0 ? "irc-up" : "irc-down";

                return (
                    <div
                        className="modal fade"
                        id={`inv-analytics-${record.id ?? index}`}
                        tabIndex="-1"
                        aria-hidden="true"
                        key={`modal-${record.id ?? index}`}
                    >
                        <div className="modal-dialog inv-dialog">
                            <div className="modal-content inv-modal-shell">
                                <div className="modal-header inv-mhdr">
                                    <div className="inv-mhdr-badge">{record.company_name.charAt(0)}</div>
                                    <div className="inv-mhdr-text">
                                        <div className="inv-mhdr-eyebrow">Live Analytics</div>
                                        <h5 className="modal-title inv-modal-title">{record.company_name}</h5>
                                    </div>
                                    <button type="button" className="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
                                </div>

                                <div className="modal-body inv-mbdy">
                                    {/* Live price */}
                                    <div className="inv-price-tile">
                                        <div>
                                            <div className="inv-price-label">Current Price</div>
                                            <div className="inv-price-value">
                                                {livestockdata
                                                    ? `₹${livestockdata.close}`
                                                    : <span className="inv-shimmer"></span>}
                                            </div>
                                        </div>
                                        <div className="inv-live-badge">
                                            <span className="inv-live-dot" style={{ background: "#7C3AED" }}></span>
                                            LIVE
                                        </div>
                                    </div>

                                    {/* Return tiles */}
                                    <div className="inv-return-grid">
                                        <div className={`inv-return-tile ${pctDir}`}>
                                            <div className="inv-return-label">Return %</div>
                                            <div className={`inv-return-value ${pctCls}`}>
                                                {pct === null
                                                    ? <span className="inv-shimmer"></span>
                                                    : <>{pct >= 0 ? "▲" : "▼"} {Math.abs(pct).toFixed(2)}%</>}
                                            </div>
                                        </div>
                                        <div className={`inv-return-tile ${retDir}`}>
                                            <div className="inv-return-label">P&amp;L (₹)</div>
                                            <div className={`inv-return-value ${retCls}`}>
                                                {ret === null
                                                    ? <span className="inv-shimmer"></span>
                                                    : <>{ret >= 0 ? "▲" : "▼"} ₹{Math.abs(ret).toFixed(2)}</>}
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                <div className="modal-footer inv-mftr">
                                    <button type="button" className="inv-close-btn" data-bs-dismiss="modal">Close</button>
                                </div>
                            </div>
                        </div>
                    </div>
                )
            })}
        </>
    )
}

export default InvestmentsReturnCalculator;
