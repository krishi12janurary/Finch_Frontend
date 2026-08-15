import { useState, useEffect } from "react";
import { getNames } from "country-list";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import {Country,State,City} from "country-state-city";

function FinchStyle() {
  return (
    <style>{`
      @keyframes gradientDrift {
        0%, 100% { background-position: 0% 50%; }
        50% { background-position: 100% 50%; }
      }
      @keyframes blobFloat {
        0%, 100% { transform: translate(0,0) scale(1); }
        33% { transform: translate(40px,-30px) scale(1.1); }
        66% { transform: translate(-30px,30px) scale(0.95); }
      }
      @keyframes fadeUp {
        from { opacity: 0; transform: translateY(24px); }
        to   { opacity: 1; transform: translateY(0); }
      }
      @keyframes pulseDot {
        0%, 100% { transform: scale(1); opacity: 1; }
        50% { transform: scale(1.15); opacity: 0.85; }
      }
      .finch-input:focus {
        outline: none !important;
        border-color: #8b5cf6 !important;
        box-shadow: 0 0 0 3px rgba(139,92,246,0.15) !important;
      }
      .finch-cta:hover { transform: translateY(-1px); box-shadow: 0 14px 30px -8px rgba(99,102,241,0.6) !important; }
      .finch-cta { transition: all .2s ease; }
      .finch-ghost:hover { background: rgba(255,255,255,0.9) !important; }
      .finch-radio-pill {
        transition: all .18s ease;
        cursor: pointer;
      }
      .finch-radio-pill:hover {
        border-color: #8b5cf6 !important;
        background: rgba(139,92,246,0.08) !important;
      }
    `}</style>
  );
}

function Account() {
  const [message, setmessage] = useState("");
  
  const [email, setemail] = useState("");
  const [account_type, setaccount_type] = useState("");
  const [balance, setbalance] = useState(0.0);

  const [addmoney, setaddmoney] = useState(0.0);
  const [name, setname] = useState("");
  const [phone_num, setphone_num] = useState(0);
  const [verified, setverified] = useState(false);
  const [date_of_birth, setdate_of_birth] = useState("");
  const [cc, setcc] = useState("United States");
  const [adharfile, setadharfile] = useState(null);
  const [panfile, setpanfile] = useState(null);
  const [faceimg, setfaceimg] = useState(null);
  const [userinfo,setuserinfo] = useState(false)
  const [maritialstatus,setmaritialstatus] = useState("")
  const [income,setincome] = useState(0)
  const [address,setaddress] = useState("")
  
  const [showKyc, setShowKyc] = useState(false);
  const [selectedstate,setselectedstate] = useState("")
  const [selectedcity,setselectedcity] = useState("")
  const [selectedcountry,setselectedcountry] = useState("")
  const [nominee,setnominee] = useState("")
  const [occupation,setoccupation] = useState("")
  const [earning_members,setearning_members] = useState(0)
  const [family_type,setfamily_type] = useState("")
  const [total_family_members,settotal_family_members] = useState(0)
  const [age,setage] = useState(0)
  const [gender,setgender] = useState("")
  const [blood_relation,setblood_relation] = useState("")
  const [pincode,setpincode] = useState(0)
  const [no_of_children,setno_of_children] = useState(0)
  const [relation_occupation,setrelation_occupation] = useState("")
  const [relation_income,setrelation_income] = useState(0)
  

  const navigate = useNavigate();
  const countries_names = getNames().sort();

  const countries = Country.getAllCountries();
  const state = selectedcountry ? State.getStatesOfCountry(selectedcountry) : []
  const city = selectedstate ? City.getCitiesOfState(selectedcountry,selectedstate) : []//const city = selectedstate ? City.getCitiesOfState(selectedcountry, selectedstate) : []? so basically what's this line is doing as per country and state codes so buy or through selectstate we will get the state code than we will check the citiies with the statecodes and statecodes with their country codes due to which no wrong country name will appear here and that's why we don't want two variable to stre country and city it's just checked inlinked

  useEffect(() =>{
      async function  VerifyUserBasicCredentials(){
        try{
          const response = await fetch("http://localhost:5000/user/useradditional/info",{
            method:"GET",
            credentials:"include"
          })
          if(response.ok){
            setmessage("User Form has been submitted successfully!")
            setuserinfo(true)
            setShowKyc(true)
          }
          else{
            setmessage("Please Fill the User Credentials Form")
            setuserinfo(false)
          }

        }
        catch(error){
          console.log(error)
            setmessage(error)
          }
        }
        VerifyUserBasicCredentials();
    },[]);
  


  useEffect(() => {
    const fetchAccountData = async () => {
      try {
        const response_back = await fetch("http://localhost:5000/user/account_holder", {
          method: "GET",
          credentials: "include"
        });

        if (response_back.status === 200) {
          
          setmessage("Account Founded!");
          navigate("/AccessDashboard")

        } else if (response_back.status === 202) {
          
          setmessage("KYC submitted successfully!")
          navigate("/OTPVerification");
          
        } else if (response_back.status === 401) {
          
          setmessage("You don't hold Account!");
          
        } else if (response_back.status === 404) {
          const status_code = await response_back.json();
          setuserinfo(false)
          console.log("Response:", status_code.message);

          
        } else if (response_back.status === 422) {
          setmessage("Your Token is missing");
          console.log("Response:", response_back.message);
          
        } else {
          setmessage("Unexpected error occurred");
          
        }
      } catch (error) {
        console.log("Error:", error);
        setmessage("Server connection fails");
      }
    };

    fetchAccountData();
  }, []);
    

    async function UserBasicCredentials(event){
      event.preventDefault();
      
      try{
        const response = await fetch("http://localhost:5000/user/useradditional/info",{
          method:"POST",
          credentials:"include",
          headers:{"Content-Type":"application/json"},
          body:JSON.stringify({income,address,selectedcity,selectedstate,nominee,occupation,earning_members,family_type,total_family_members,maritialstatus,age,gender,blood_relation,pincode,no_of_children,relation_occupation,relation_income})


        })
        if(response.ok){
          const result = await response.json()
          console.log(result.message)
          setmessage("Form Saved Successfully!")
          setuserinfo(true)

        }
        else{
          const error_status = await response.json()
          alert("Error",error_status.message)
          console.log(error_status.message)
          setuserinfo(false)
        }

      }
      
    catch(error){
      alert("Error",error)
      console.log(error)
      


    }
    
    }
    
  
  async function kyc_form(event) {
    event.preventDefault();

    const form_data = new FormData();
    form_data.append("name", name);
    form_data.append("phone_num", phone_num);
    form_data.append("cc", cc);
    form_data.append("dob", date_of_birth);
    form_data.append("pan_file", panfile);
    form_data.append("adhar_file", adharfile);
    form_data.append("face_path", faceimg);

    try {
      if (!panfile && !adharfile) {
        setmessage("Document are essential to attach");
      }
      const response = await axios.post(
        "http://localhost:5000/user/kyc_submit",
        form_data,
        { withCredentials: true }
      );

      const result = response.data;
      setverified(true);
      setmessage(result.message);
      navigate("/OTPVerification")

    } catch (error) {
      setmessage(error.response?.data?.message || "SERVER GOES DOWN");
    }
  }

  const steps = [
    { n: 1, title: "KYC Verification", desc: "Verify Aadhar, PAN & selfie" },
    { n: 2, title: "Create Account Password", desc: "Secure your account" },
    { n: 3, title: "Account Created Successfully", desc: "Welcome to Finch!" },
  ];

  return (
    <>
      <FinchStyle />
      <div style={pageBg}>
        <div style={{ ...blob, ...blobA }} />
        <div style={{ ...blob, ...blobB }} />
        <div style={{ ...blob, ...blobC }} />

        <div style={pageWrap}>
          {/* Brand */}
          <div style={brandRow}>
            <div style={logoBox}>F</div>
            <div style={logoText}>Finch</div>
          </div>
          {!userinfo &&(
            <div style={{ ...glassCard, maxWidth: 760, margin: "0 auto", animation: "fadeUp .6s ease both" }}>
              <div style={pillSoft}>Step 1 of 2</div>
              <h1 style={heroH1}>Tell us about yourself</h1>
              <p style={heroLede}>
                This helps us personalize your Finch account and keep it secure.
              </p>

              <form onSubmit={UserBasicCredentials}>
                <div style={formGrid}>
                  <div>
                    <label style={lbl}>Full Name</label>
                    <input type='text' placeholder="Enter your FullName" style={inp} className="finch-input" required/>

                  </div>

                  <div>
                    <label style={lbl}>Income</label>
                    <input type="number" placeholder="Enter your Income" onChange={(event) => setincome(Number(event.target.value))} value={income} style={inp} className="finch-input" required/>
                  </div>

                  <div>
                    <label style={lbl}>Occupation</label>
                    <input type="text" placeholder="Enter your Occupation" onChange={(event) => setoccupation(event.target.value)} value={occupation} style={inp} className="finch-input" required/>
                  </div>

                  <div>
                    <label style={lbl}>Select Country</label>
                    <select
                    onChange={(event) => {
                      setselectedcountry(event.target.value)
                      setselectedstate("")
                      setselectedcity("")//here we are speically writing these becuase or so that previosuly selected state name or city name doesn't mess with or provide unrelated details

                    }}
                    value={selectedcountry}
                    style={inp}
                    className="finch-input"
                    >
                      <option value="">Select Country</option>
                      {countries.map((countrys) =>(
                        <option key={countrys.isoCode} value={countrys.isoCode}>{countrys.name}</option>


                      ))}
                    </select>
                  </div>


                  <div>
                    <label style={lbl}>Select State</label>
                    <select
                    onChange={(event) => {
                      setselectedstate(event.target.value)
                      setselectedcity("")//here we are speically writing these becuase or so that previosuly selected state name or city name doesn't mess with or provide unrelated details

                    }}
                    value={selectedstate}
                    style={inp}
                    className="finch-input"
                    >
                      <option value="">Select State</option>
                      {state.map((states) =>(
                        <option key={states.isoCode} value={states.isoCode}>{states.name}</option>
                        

                      ))}
                    </select>
                  </div>

                  <div>
                    <label style={lbl}>Select City</label>
                    <select
                    onChange={(event) => {
                      
                      setselectedcity(event.target.value)//here we are speically writing these becuase or so that previosuly selected state name or city name doesn't mess with or provide unrelated details

                    }}
                    value={selectedcity}
                    style={inp}
                    className="finch-input"
                    >
                      <option value="">Select City</option>
                      {city.map((cities) =>(
                        <option key={cities.name} value={cities.name}>{cities.name}</option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label style={lbl}>Age</label>
                    <input type="number" placeholder="Enter an Age" onChange={(event) => setage(Number(event.target.value))} value={age} style={inp} className="finch-input" required/>
                  </div>

                  <div style={{ gridColumn: "1 / -1" }}>
                    <label style={lbl}> Current Address</label>
                    <textarea placeholder="Enter your Address" onChange={(event) => setaddress(event.target.value)} value={address} style={{ ...inp, minHeight: 80, resize: "vertical" }} className="finch-input" required></textarea>
                  </div>

                  <div>
                    <label style={lbl}>Pincode</label>
                    <input type="number" placeholder="Enter your Pincode" onChange={(event) => setpincode(Number(event.target.value))} value={pincode} style={inp} className="finch-input" required/>
                  </div>

                  <div>
                    <label style={lbl}>Gender</label>
                    <div style={radioRow}>
                      <label style={{ ...radioPill, ...(gender === "Male" ? radioPillActive : {}) }} className="finch-radio-pill">
                        <input className="form-check-input" type="radio" name="radioDefault" id="radioDefault1" value={gender} onChange={() => setgender("Male")} style={radioInput} />
                        Male
                      </label>
                      <label style={{ ...radioPill, ...(gender === "Female" ? radioPillActive : {}) }} className="finch-radio-pill">
                        <input className="form-check-input" type="radio" name="radioDefault" id="radioDefault2" value={gender} onChange={() => setgender("Female")} style={radioInput} />
                        Female
                      </label>
                    </div>
                  </div>

                  <div>
                    <label style={lbl}>Maritial Status</label>
                    <select value={maritialstatus} onChange={(event) => setmaritialstatus(event.target.value)} style={inp} className="finch-input">
                      <option value="">Select Maritial Status</option>
                      <option value="unmarried">Single</option>
                      <option value="married">Married</option>
                      
                    </select>
                  </div>
                </div>

                {maritialstatus === "married" && (
                  <div style={subCard}>
                    <div style={subCardTitle}>Family Details</div>
                    <div style={formGrid}>
                      <div>
                        <label style={lbl}>Family Type</label>
                        <select value={family_type} onChange={(event) => setfamily_type(event.target.value)} style={inp} className="finch-input">
                          <option value="">Select Family Type</option>
                          <option value="joint">Joint Family</option>
                          <option value="nuclear">Nuclear Family</option>
                        </select>
                      </div>

                      <div>
                        <label style={lbl}>Total Family Members</label>
                        <input type="number" placeholder="Enter Total Family Members" onChange={(event) => settotal_family_members(Number(event.target.value))} value={total_family_members} style={inp} className="finch-input" required/>
                      </div>

                      <div>
                        <label style={lbl}>Earning Members</label>
                        <input type="number" placeholder="Enter Number of Earning Members" onChange={(event) => setearning_members(Number(event.target.value))} value={earning_members} style={inp} className="finch-input" required/>
                      </div>

                      {earning_members > 1 && (
                        <div style={{ gridColumn: "1 / -1" }}>
                          <div style={subCard}>
                            <label style={lbl}> Blood Relation</label>
                            <select value={blood_relation} onChange={(event) => setblood_relation(event.target.value)} style={inp} className="finch-input">
                              <option value="">Select Blood Relation</option>
                              <option value="father">Father</option>
                              <option value="mother">Mother</option>
                              <option value="wife">Wife</option>
                              <option value="husband">Husband</option>
                            </select>
                            <label style={lbl}>{blood_relation} Occupation</label>
                            <input type="text" placeholder={`Enter ${blood_relation} Occupation`} onChange={(event) => setrelation_occupation(event.target.value)} value={relation_occupation} style={inp} className="finch-input"/>

                            <label style={lbl}>{blood_relation} Income</label>
                            <input type="number" placeholder={`Enter ${blood_relation} Income`} onChange={(event) => setrelation_income(Number(event.target.value))} value={relation_income} style={inp} className="finch-input"/>
                          </div>
                        </div>
                      )}

                      <div>
                        <label style={lbl}>Nominee</label>
                        <select value={nominee} onChange={(event) => setnominee(event.target.value)} style={inp} className="finch-input">
                          <option value="">Select Nominee</option>
                          <option value="father">Father</option>
                          <option value="mother">Mother</option>
                          <option value="wife">Wife</option>
                          <option value="husband">Husband</option>
                        </select>
                      </div>

                      <div>
                        <label style={lbl}>No of Children</label>
                        <input type="number" placeholder="Enter Number of Children" onChange={(event) => setno_of_children(Number(event.target.value))} value={no_of_children} style={inp} className="finch-input"/>
                      </div>
                    </div>
                  </div>
                )}
                {maritialstatus === "unmarried" && (
                  <div style={subCard}>
                    <div style={subCardTitle}>Family Details</div>
                    <div style={formGrid}>
                      <div>
                        <label style={lbl}>Family Type</label>
                        <select value={family_type} onChange={(event) => setfamily_type(event.target.value)} style={inp} className="finch-input">
                          <option value="">Select Family Type</option>
                          <option value="joint">Joint Family</option>
                          <option value="nuclear">Nuclear Family</option>
                        </select>
                      </div>

                      <div>
                        <label style={lbl}>Total Family Members</label>
                        <input type="number" placeholder="Enter Total Family Members" onChange={(event) => settotal_family_members(Number(event.target.value))} value={total_family_members} style={inp} className="finch-input"/>
                      </div>

                      <div>
                        <label style={lbl}>Earning Members</label>
                        <input type="number" placeholder="Enter Number of Earning Members" onChange={(event) => setearning_members(Number(event.target.value))} value={earning_members} style={inp} className="finch-input"/>
                      </div>

                      {earning_members > 1 && (
                        <div style={{ gridColumn: "1 / -1" }}>
                          <div style={subCard}>
                            <label style={lbl}> Blood Relation</label>
                            <select value={blood_relation} onChange={(event) => setblood_relation(event.target.value)} style={inp} className="finch-input">
                              <option value="">Select Blood Relation</option>
                              <option value="father">Father</option>
                              <option value="mother">Mother</option>
                              
                            </select>
                            <label style={lbl}>{blood_relation} Occupation</label>
                            <input type="text" placeholder={`Enter ${blood_relation} Occupation`} onChange={(event) => setrelation_occupation(event.target.value)} value={relation_occupation} style={inp} className="finch-input"/>

                            <label style={lbl}>{blood_relation} Income</label>
                            <input type="number" placeholder={`Enter ${blood_relation} Income`} onChange={(event) => setrelation_income(Number(event.target.value))} value={relation_income} style={inp} className="finch-input"/>

                            
                        
                          </div>
                        </div>
                        
                      )}

                      <div>
                        <label style={lbl}>Nominee</label>
                        <select value={nominee} onChange={(event) => setnominee(event.target.value)} style={inp} className="finch-input">
                          <option value="">Select Nominee</option>
                          <option value="father">Father</option>
                          <option value="mother">Mother</option>
                        </select>
                      </div>
                    </div>
                  </div>
                  
                )}
                <br/><br/>
                
                <button type="submit" style={submitBtn} className="finch-cta">
                  SUBMIT & NEXT →
                </button>
              </form>
            </div>
          )}
          
          {userinfo && (
            <div>

              {!showKyc && (
                <>
                <div style={twoCol}>
                  {/* LEFT — message + steps */}
                  <div style={{ ...glassCard, animation: "fadeUp .6s ease both" }}>
                    <div style={pillSoft}>Account Status</div>
                    <h1 style={heroH1}>You Don't hold an account</h1>
                    <p style={heroLede}>
                      Open your free Finch account in just a few minutes. Follow
                      these simple steps to get started with instant transfers,
                      smart insights, and a beautiful dashboard.
                    </p><br/><br/>
                    <h5 style={heroLede}>Note: This is an Just dummy fintech app stimulator and the details and document are being used is fake and dummy documents 
                      please, do not attach the real documents at all, use canva to create fake adhar and pan documents and no need to submitt face selfie
                    </h5>
                    <h6 style={heroLede}>Than you</h6>


                    

                    <div style={{ marginTop: 24 }}>
                      <div style={stepsTitle}>Steps to open your account</div>
                      {steps.map((s) => (
                        <div key={s.n} style={stepRow}>
                          <div style={stepNum}>{s.n}</div>
                          <div>
                            <div style={stepTitle}>{s.title}</div>
                            <div style={stepDesc}>{s.desc}</div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* RIGHT — CTA */}
                  <div style={{ ...glassCard, animation: "fadeUp .8s ease both", display: "flex", flexDirection: "column", justifyContent: "center", textAlign: "center" }}>
                    <div style={{ ...iconCircle, margin: "0 auto 20px" }}>🛡️</div>
                    <h2 style={ctaH2}>Ready to begin?</h2>
                    <p style={{ ...heroLede, margin: "0 auto 24px" }}>
                      Start with a quick KYC verification. It takes less than
                      3 minutes.
                    </p>
                    <button onClick={() => setShowKyc(true)} style={submitBtn} className="finch-cta">
                      Start with KYC Verification →
                    </button>
                    
                  </div>
                </div>
                </>
              )}
              

              {/* KYC Form Panel — replaces the Bootstrap modal */}
              {showKyc && (
                <div style={{ ...glassCard, maxWidth: 640, margin: "0 auto", animation: "fadeUp .5s ease both" }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 8 }}>
                    <h2 style={{ fontSize: 24, fontWeight: 700, color: "#1f1d3a", margin: 0 }}>
                      Verify yourself
                    </h2>
                    <button
                      onClick={() => setShowKyc(false)}
                      style={closeBtn}
                      className="finch-ghost"
                      aria-label="Close"
                    >
                      ✕
                    </button>
                  </div>
                  <p style={{ color: "#5b577a", fontSize: 14, marginBottom: 16 }}>
                    Please attach <b>clear and original copies</b> of your Aadhar
                    and PAN card. Blurry or edited documents will be rejected.
                  </p>


                  


                  <form onSubmit={kyc_form}>
                    <label style={lbl}>Username</label>
                    <input
                      type="text"
                      value={name}
                      onChange={(event) => setname(event.target.value)}
                      placeholder="Enter your full name"
                      style={inp}
                      className="finch-input"
                    />

                    <label style={lbl}>Birthdate</label>
                    <input
                      type="date"
                      value={date_of_birth}
                      onChange={(event) => setdate_of_birth(event.target.value)}
                      style={inp}
                      className="finch-input"
                    />

                    <label style={lbl}>Phone Number</label>
                    <input
                      type="tel"
                      value={phone_num}
                      onChange={(event) => setphone_num(event.target.value)}
                      placeholder="Enter your phone number"
                      style={inp}
                      className="finch-input"
                    />

                    <label style={lbl}>Country</label>
                    <select value={cc} onChange={(event) => setcc(event.target.value)} style={inp} className="finch-input">
                      <option>Select Country</option>
                      {countries_names.map((country) => (
                        <option key={country} value={country}>{country}</option>
                      ))}
                    </select>

                    <label style={lbl}>Aadhar Card</label>
                    <input
                      type="file"
                      onChange={(event) => setadharfile(event.target.files[0])}
                      style={inp}
                      className="finch-input"
                    />

                    <label style={lbl}>PAN Card</label>
                    <input
                      type="file"
                      onChange={(event) => setpanfile(event.target.files[0])}
                      style={inp}
                      className="finch-input"
                    />

                    <label style={lbl}>Selfie Image</label>
                    <input
                      type="file"
                      onChange={(event) => setfaceimg(event.target.files[0])}
                      style={inp}
                      className="finch-input"
                    />

                    <div style={{ display: "flex", gap: 12, marginTop: 22 }}>
                      <button
                        type="button"
                        onClick={() => setShowKyc(false)}
                        style={ghostBtn}
                        className="finch-ghost"
                      >
                        Close
                      </button>
                      <button type="submit" style={{ ...submitBtn, flex: 1 }} className="finch-cta">
                        Verify
                      </button>
                    </div>
                  </form>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </>
  );
}

const pageBg = {
  minHeight: "100vh", width: "100%", position: "relative", overflow: "hidden",
  background: "linear-gradient(135deg, #e3f1ff 0%, #efe7ff 35%, #e0f6ef 65%, #ffe9dc 100%)",
  backgroundSize: "300% 300%",
  animation: "gradientDrift 22s ease infinite",
  padding: "40px 20px", boxSizing: "border-box",
};
const blob = { position: "absolute", borderRadius: "50%", filter: "blur(80px)", opacity: 0.5, zIndex: 0, animation: "blobFloat 18s ease-in-out infinite" };
const blobA = { width: 380, height: 380, top: -100, right: -80, background: "#c4b5fd" };
const blobB = { width: 420, height: 420, top: "40%", left: -120, background: "#a5f3d6", animationDelay: "-6s" };
const blobC = { width: 360, height: 360, bottom: -120, right: "20%", background: "#fdd8b5", animationDelay: "-12s" };

const pageWrap = { position: "relative", zIndex: 1, maxWidth: 1100, margin: "0 auto" };
const brandRow = { display: "flex", alignItems: "center", gap: 12, marginBottom: 28 };
const logoBox = { width: 44, height: 44, borderRadius: 12, background: "linear-gradient(135deg, #8b5cf6, #6366f1)", color: "#fff", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 700, fontSize: 20, boxShadow: "0 8px 20px -6px rgba(99,102,241,0.6)" };
const logoText = { fontSize: 22, fontWeight: 700, color: "#2a2750", letterSpacing: -0.5 };

const twoCol = { display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))", gap: 24, alignItems: "stretch" };

const glassCard = {
  background: "rgba(255,255,255,0.65)",
  backdropFilter: "blur(18px)",
  WebkitBackdropFilter: "blur(18px)",
  border: "1px solid rgba(255,255,255,0.7)",
  boxShadow: "0 20px 60px -20px rgba(120, 90, 200, 0.25)",
  borderRadius: 24,
  padding: 32,
};

const pillSoft = { display: "inline-block", padding: "6px 12px", borderRadius: 999, background: "rgba(139,92,246,0.12)", color: "#6d28d9", fontSize: 12, fontWeight: 600, marginBottom: 14 };
const heroH1 = { fontSize: 30, fontWeight: 700, color: "#1f1d3a", letterSpacing: -0.5, marginBottom: 12, lineHeight: 1.2 };
const heroLede = { fontSize: 15, color: "#5b577a", lineHeight: 1.6, marginBottom: 12 };
const ctaH2 = { fontSize: 26, fontWeight: 700, color: "#1f1d3a", marginBottom: 10 };

const iconCircle = { width: 64, height: 64, borderRadius: "50%", background: "linear-gradient(135deg, #ede9fe, #dbeafe)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 28 };

const stepsTitle = { fontSize: 13, fontWeight: 600, color: "#3d3a5a", textTransform: "uppercase", letterSpacing: 1, marginBottom: 14 };
const stepRow = { display: "flex", gap: 14, alignItems: "flex-start", padding: "12px 0", borderTop: "1px solid rgba(180,180,210,0.3)" };
const stepNum = { minWidth: 32, height: 32, borderRadius: "50%", background: "linear-gradient(135deg, #8b5cf6, #6366f1)", color: "#fff", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 700, fontSize: 14, boxShadow: "0 6px 14px -4px rgba(99,102,241,0.5)" };
const stepTitle = { fontSize: 15, fontWeight: 600, color: "#1f1d3a" };
const stepDesc = { fontSize: 13, color: "#7a7596", marginTop: 2 };

const infoBox = { padding: "10px 14px", borderRadius: 12, marginBottom: 14, background: "rgba(139,92,246,0.1)", color: "#5b21b6", fontSize: 13 };

const lbl = { display: "block", fontSize: 13, fontWeight: 500, color: "#3d3a5a", marginBottom: 6, marginTop: 12 };
const inp = { width: "100%", boxSizing: "border-box", borderRadius: 12, border: "1px solid rgba(180,180,210,0.5)", padding: "10px 14px", background: "rgba(255,255,255,0.8)", fontSize: 14, color: "#1f1d3a", transition: "all .2s ease" };

const submitBtn = { background: "linear-gradient(135deg, #8b5cf6, #6366f1)", border: "none", color: "#fff", borderRadius: 999, padding: "12px 28px", fontWeight: 600, fontSize: 15, cursor: "pointer", boxShadow: "0 10px 24px -8px rgba(99,102,241,0.5)" };
const ghostBtn = { background: "rgba(255,255,255,0.7)", border: "1px solid rgba(180,180,210,0.5)", color: "#3d3a5a", borderRadius: 999, padding: "12px 24px", fontWeight: 600, fontSize: 14, cursor: "pointer" };
const closeBtn = { width: 36, height: 36, borderRadius: "50%", border: "1px solid rgba(180,180,210,0.5)", background: "rgba(255,255,255,0.7)", color: "#3d3a5a", cursor: "pointer", fontSize: 14 };

/* ---- New style-only additions for the userinfo form ---- */
const formGrid = { display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: "4px 20px" };
const subCard = {
  marginTop: 20,
  padding: 20,
  borderRadius: 16,
  background: "rgba(139,92,246,0.06)",
  border: "1px dashed rgba(139,92,246,0.35)",
};
const subCardTitle = { fontSize: 13, fontWeight: 700, color: "#6d28d9", textTransform: "uppercase", letterSpacing: 1, marginBottom: 10 };
const radioRow = { display: "flex", gap: 10, marginTop: 2 };
const radioPill = {
  display: "flex", alignItems: "center", gap: 8,
  padding: "9px 16px", borderRadius: 999,
  border: "1px solid rgba(180,180,210,0.5)",
  background: "rgba(255,255,255,0.8)",
  fontSize: 14, color: "#3d3a5a", fontWeight: 500,
};
const radioPillActive = {
  borderColor: "#8b5cf6",
  background: "rgba(139,92,246,0.12)",
  color: "#6d28d9",
  fontWeight: 600,
};
const radioInput = { accentColor: "#8b5cf6", width: 15, height: 15 };

export default Account;