import { useState } from "react";

const BEHAVIOURS = [
  "Changing and Improving","Communicating and Influencing","Delivering at Pace",
  "Developing Self and Others","Leadership","Making Effective Decisions",
  "Managing a Quality Service","Working Together","Seeing the Big Picture",
  "Communicating and Influencing","Delivering Value for Money"
];

const STRENGTHS = [
  "Adaptable","Analytical","Collaborative","Communicator","Creative",
  "Decisive","Empathetic","Innovative","Organised","Problem Solver",
  "Resilient","Strategic Thinker"
];

const GRADES = ["AA","AO","EO","HEO","SEO","Grade 7","Grade 6","SCS1","SCS2"];

const NAV = [
  { id: "home", label: "Home", icon: "🏠" },
  { id: "cv", label: "CV Builder", icon: "📄" },
  { id: "personal", label: "Personal Statement", icon: "✍️" },
  { id: "star", label: "Behaviour (STAR)", icon: "⭐" },
  { id: "strengths", label: "Strengths", icon: "💪" },
  { id: "checklist", label: "Checklist", icon: "✅" },
];

const inputCls = "w-full border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-700 bg-white";
const labelCls = "block text-sm font-semibold text-gray-700 mb-1";
const sectionCls = "bg-white rounded-xl shadow-sm border border-gray-200 p-5 mb-4";
const btnPrimary = "bg-blue-800 hover:bg-blue-900 text-white text-sm font-semibold px-4 py-2 rounded-md transition";
const btnSecondary = "bg-gray-100 hover:bg-gray-200 text-gray-700 text-sm font-semibold px-4 py-2 rounded-md transition";

// ── HOME ──────────────────────────────────────────────────────────────────────
function Home({ setTab, ctx }) {
  const tools = [
    { id: "cv", icon: "📄", title: "CV Builder", desc: "Build a Civil Service-ready CV with structured sections and evidence-based content." },
    { id: "personal", icon: "✍️", title: "Personal Statement", desc: "Write a compelling personal statement tailored to the job advert and Success Profiles." },
    { id: "star", icon: "⭐", title: "Behaviour (STAR)", desc: "Craft strong STAR-format answers for all 9 Civil Service Behaviours." },
    { id: "strengths", icon: "💪", title: "Strengths", desc: "Identify and articulate your strengths in line with the Civil Service framework." },
    { id: "checklist", icon: "✅", title: "Application Checklist", desc: "Track your progress and make sure nothing is missed before you submit." },
  ];
  return (
    <div>
      <div className="bg-gradient-to-r from-blue-900 to-blue-700 rounded-xl p-6 mb-6 text-white">
        <h1 className="text-2xl font-bold mb-1">UK Civil Service Application Helper</h1>
        <p className="text-blue-100 text-sm">Your all-in-one toolkit for Success Profiles, Behaviours, CVs and more.</p>
        {ctx.role && <p className="mt-2 text-sm bg-blue-800 inline-block px-3 py-1 rounded-full">📌 Role: {ctx.role} {ctx.grade && `· ${ctx.grade}`}</p>}
      </div>
      {!ctx.role && (
        <div className={sectionCls}>
          <p className="text-sm font-semibold text-gray-700 mb-3">Set your target role (optional — carries across all tools)</p>
          <div className="flex gap-2 flex-wrap">
            <input className={inputCls + " flex-1 min-w-40"} placeholder="e.g. Policy Adviser, Data Analyst…" value={ctx.role} onChange={e => ctx.setRole(e.target.value)} />
            <select className={inputCls + " w-32"} value={ctx.grade} onChange={e => ctx.setGrade(e.target.value)}>
              <option value="">Grade</option>
              {GRADES.map(g => <option key={g}>{g}</option>)}
            </select>
          </div>
        </div>
      )}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {tools.map(t => (
          <button key={t.id} onClick={() => setTab(t.id)}
            className="text-left bg-white border border-gray-200 rounded-xl p-5 shadow-sm hover:shadow-md hover:border-blue-400 transition group">
            <div className="text-2xl mb-2">{t.icon}</div>
            <div className="font-semibold text-gray-800 group-hover:text-blue-800 mb-1">{t.title}</div>
            <div className="text-xs text-gray-500">{t.desc}</div>
          </button>
        ))}
      </div>
    </div>
  );
}

// ── CV BUILDER ────────────────────────────────────────────────────────────────
function CVBuilder({ ctx }) {
  const [cv, setCv] = useState({ name:"", email:"", phone:"", location:"", profile:"", experience:[{title:"",org:"",dates:"",bullets:""}], education:[{qual:"",inst:"",year:""}], skills:"" });
  const [preview, setPreview] = useState(false);
  const set = (k, v) => setCv(p => ({ ...p, [k]: v }));
  const setExp = (i, k, v) => setCv(p => { const e=[...p.experience]; e[i]={...e[i],[k]:v}; return {...p,experience:e}; });
  const setEdu = (i, k, v) => setCv(p => { const e=[...p.education]; e[i]={...e[i],[k]:v}; return {...p,education:e}; });

  if (preview) return (
    <div>
      <button onClick={() => setPreview(false)} className={btnSecondary + " mb-4"}>← Back to Edit</button>
      <div className="bg-white border border-gray-200 rounded-xl p-8 font-serif text-sm leading-relaxed">
        <h1 className="text-xl font-bold text-blue-900">{cv.name || "Your Name"}</h1>
        <p className="text-gray-500 text-xs mb-4">{[cv.email, cv.phone, cv.location].filter(Boolean).join(" · ")}</p>
        {cv.profile && <><h2 className="font-bold text-blue-800 uppercase text-xs tracking-widest mb-1">Profile</h2><p className="mb-4 text-gray-700">{cv.profile}</p></>}
        {cv.experience.some(e => e.title) && <>
          <h2 className="font-bold text-blue-800 uppercase text-xs tracking-widest mb-2">Experience</h2>
          {cv.experience.filter(e=>e.title).map((e,i) => (
            <div key={i} className="mb-3">
              <div className="font-semibold">{e.title} <span className="font-normal text-gray-500">— {e.org}</span></div>
              <div className="text-xs text-gray-400 mb-1">{e.dates}</div>
              {e.bullets.split("\n").filter(Boolean).map((b,j) => <p key={j} className="text-gray-700">• {b}</p>)}
            </div>
          ))}
        </>}
        {cv.education.some(e=>e.qual) && <>
          <h2 className="font-bold text-blue-800 uppercase text-xs tracking-widest mt-4 mb-2">Education</h2>
          {cv.education.filter(e=>e.qual).map((e,i) => (
            <div key={i} className="mb-1"><span className="font-semibold">{e.qual}</span> — {e.inst} <span className="text-gray-400 text-xs">{e.year}</span></div>
          ))}
        </>}
        {cv.skills && <><h2 className="font-bold text-blue-800 uppercase text-xs tracking-widest mt-4 mb-1">Skills</h2><p className="text-gray-700">{cv.skills}</p></>}
      </div>
    </div>
  );

  return (
    <div>
      <h2 className="text-lg font-bold text-gray-800 mb-4">📄 CV Builder</h2>
      <div className="bg-blue-50 border border-blue-200 rounded-lg p-3 mb-4 text-xs text-blue-800">
        💡 Civil Service CVs should be evidence-based and concise (max 2 pages). No photo, date of birth, or marital status.
      </div>
      <div className={sectionCls}>
        <p className={labelCls}>Personal Details</p>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {[["name","Full Name"],["email","Email"],["phone","Phone"],["location","Location (City)"]].map(([k,pl]) => (
            <div key={k}><label className={labelCls}>{pl}</label><input className={inputCls} placeholder={pl} value={cv[k]} onChange={e=>set(k,e.target.value)} /></div>
          ))}
        </div>
      </div>
      <div className={sectionCls}>
        <label className={labelCls}>Profile Summary <span className="font-normal text-gray-400">(3–5 sentences)</span></label>
        <textarea className={inputCls} rows={3} placeholder="Briefly summarise your experience, skills, and what you bring to the role…" value={cv.profile} onChange={e=>set("profile",e.target.value)} />
      </div>
      <div className={sectionCls}>
        <div className="flex justify-between items-center mb-3">
          <p className={labelCls + " mb-0"}>Work Experience</p>
          <button className={btnSecondary} onClick={() => setCv(p=>({...p,experience:[...p.experience,{title:"",org:"",dates:"",bullets:""}]}))}>+ Add Role</button>
        </div>
        {cv.experience.map((e,i) => (
          <div key={i} className="border border-gray-100 rounded-lg p-3 mb-3 bg-gray-50">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 mb-2">
              <input className={inputCls} placeholder="Job Title" value={e.title} onChange={ev=>setExp(i,"title",ev.target.value)} />
              <input className={inputCls} placeholder="Organisation" value={e.org} onChange={ev=>setExp(i,"org",ev.target.value)} />
              <input className={inputCls} placeholder="Dates (e.g. Jan 2020–Present)" value={e.dates} onChange={ev=>setExp(i,"dates",ev.target.value)} />
            </div>
            <textarea className={inputCls} rows={3} placeholder={"Add bullet points (one per line):\n• Led a team of 5 to deliver…\n• Reduced processing time by 20%…"} value={e.bullets} onChange={ev=>setExp(i,"bullets",ev.target.value)} />
          </div>
        ))}
      </div>
      <div className={sectionCls}>
        <div className="flex justify-between items-center mb-3">
          <p className={labelCls + " mb-0"}>Education</p>
          <button className={btnSecondary} onClick={() => setCv(p=>({...p,education:[...p.education,{qual:"",inst:"",year:""}]}))}>+ Add</button>
        </div>
        {cv.education.map((e,i) => (
          <div key={i} className="grid grid-cols-1 sm:grid-cols-3 gap-2 mb-2">
            <input className={inputCls} placeholder="Qualification" value={e.qual} onChange={ev=>setEdu(i,"qual",ev.target.value)} />
            <input className={inputCls} placeholder="Institution" value={e.inst} onChange={ev=>setEdu(i,"inst",ev.target.value)} />
            <input className={inputCls} placeholder="Year" value={e.year} onChange={ev=>setEdu(i,"year",ev.target.value)} />
          </div>
        ))}
      </div>
      <div className={sectionCls}>
        <label className={labelCls}>Skills & Qualifications</label>
        <textarea className={inputCls} rows={2} placeholder="e.g. Project management, SQL, PRINCE2, stakeholder engagement…" value={cv.skills} onChange={e=>set("skills",e.target.value)} />
      </div>
      <button className={btnPrimary} onClick={() => setPreview(true)}>Preview CV →</button>
    </div>
  );
}

// ── PERSONAL STATEMENT ────────────────────────────────────────────────────────
function PersonalStatement({ ctx }) {
  const [step, setStep] = useState(0);
  const [data, setData] = useState({ role: ctx.role||"", grade: ctx.grade||"", jd:"", experience:"", motivation:"", behaviours:"", output:"" });
  const set = (k,v) => setData(p=>({...p,[k]:v}));

  const build = () => {
    const ps = `PERSONAL STATEMENT${data.role ? ` — ${data.role}` : ""}${data.grade ? ` (${data.grade})` : ""}\n\n` +
      `WHY I AM APPLYING\n${data.motivation || "[Your motivation here]"}\n\n` +
      `RELEVANT EXPERIENCE\n${data.experience || "[Your experience here]"}\n\n` +
      `KEY BEHAVIOURS & SKILLS\n${data.behaviours || "[Your behaviours and skills here]"}\n\n` +
      `COMMITMENT TO CIVIL SERVICE VALUES\nI am committed to upholding the Civil Service values of integrity, honesty, objectivity and impartiality in all aspects of my work.`;
    set("output", ps);
    setStep(2);
  };

  if (step === 2) return (
    <div>
      <button onClick={() => setStep(1)} className={btnSecondary + " mb-4"}>← Back to Edit</button>
      <h2 className="text-lg font-bold text-gray-800 mb-3">✍️ Your Personal Statement</h2>
      <div className="bg-blue-50 border border-blue-200 rounded-lg p-3 mb-4 text-xs text-blue-800">💡 Review and refine this draft. Aim for 500–750 words in your final version.</div>
      <textarea className={inputCls + " font-mono text-xs"} rows={20} value={data.output} onChange={e=>set("output",e.target.value)} />
    </div>
  );

  return (
    <div>
      <h2 className="text-lg font-bold text-gray-800 mb-4">✍️ Personal Statement Builder</h2>
      <div className="bg-blue-50 border border-blue-200 rounded-lg p-3 mb-4 text-xs text-blue-800">
        💡 A strong Civil Service personal statement demonstrates how your skills and experience match the job requirements and Success Profiles.
      </div>
      {step === 0 && (
        <div>
          <div className={sectionCls}>
            <label className={labelCls}>Target Role</label>
            <input className={inputCls + " mb-3"} placeholder="e.g. Policy Adviser" value={data.role} onChange={e=>set("role",e.target.value)} />
            <label className={labelCls}>Grade</label>
            <select className={inputCls + " mb-3"} value={data.grade} onChange={e=>set("grade",e.target.value)}>
              <option value="">Select grade…</option>
              {GRADES.map(g=><option key={g}>{g}</option>)}
            </select>
            <label className={labelCls}>Paste the Job Description / Essential Criteria</label>
            <textarea className={inputCls} rows={5} placeholder="Paste the key requirements from the job advert here…" value={data.jd} onChange={e=>set("jd",e.target.value)} />
          </div>
          <button className={btnPrimary} onClick={() => setStep(1)}>Next →</button>
        </div>
      )}
      {step === 1 && (
        <div>
          <div className={sectionCls}>
            <label className={labelCls}>Why are you applying for this role?</label>
            <textarea className={inputCls + " mb-4"} rows={3} placeholder="What draws you to this role, team, or department? How does it align with your career goals?" value={data.motivation} onChange={e=>set("motivation",e.target.value)} />
            <label className={labelCls}>Relevant Experience</label>
            <textarea className={inputCls + " mb-4"} rows={4} placeholder="Describe your most relevant experience. Use specific examples — what did you do, how, and what was the impact?" value={data.experience} onChange={e=>set("experience",e.target.value)} />
            <label className={labelCls}>Key Behaviours & Skills (matched to the job)</label>
            <textarea className={inputCls} rows={4} placeholder="Which Civil Service Behaviours do you demonstrate? Give brief examples for each…" value={data.behaviours} onChange={e=>set("behaviours",e.target.value)} />
          </div>
          <div className="flex gap-2">
            <button className={btnSecondary} onClick={() => setStep(0)}>← Back</button>
            <button className={btnPrimary} onClick={build}>Generate Statement →</button>
          </div>
        </div>
      )}
    </div>
  );
}

// ── STAR BUILDER ──────────────────────────────────────────────────────────────
function StarBuilder() {
  const [behaviour, setBehaviour] = useState("");
  const [star, setStar] = useState({ s:"", t:"", a:"", r:"" });
  const [output, setOutput] = useState("");
  const set = (k,v) => setStar(p=>({...p,[k]:v}));

  const build = () => {
    const txt = `BEHAVIOUR: ${behaviour}\n\n` +
      `SITUATION\n${star.s||"[Describe the situation and context]"}\n\n` +
      `TASK\n${star.t||"[What was your specific responsibility?]"}\n\n` +
      `ACTION\n${star.a||"[What did YOU do? Use 'I' not 'we']"}\n\n` +
      `RESULT\n${star.r||"[What was the outcome? Quantify if possible]"}`;
    setOutput(txt);
  };

  return (
    <div>
      <h2 className="text-lg font-bold text-gray-800 mb-4">⭐ Behaviour (STAR) Answer Builder</h2>
      <div className="bg-blue-50 border border-blue-200 rounded-lg p-3 mb-4 text-xs text-blue-800">
        💡 Civil Service Behaviour answers should follow the STAR format. Focus on <strong>your</strong> actions — use "I" not "we". Aim for 250–350 words.
      </div>
      <div className={sectionCls}>
        <label className={labelCls}>Select Behaviour</label>
        <select className={inputCls + " mb-4"} value={behaviour} onChange={e=>setBehaviour(e.target.value)}>
          <option value="">Choose a behaviour…</option>
          {BEHAVIOURS.map(b=><option key={b}>{b}</option>)}
        </select>
        {[["s","Situation","Set the scene. Where were you? What was the context or challenge?"],
          ["t","Task","What was your specific responsibility or goal?"],
          ["a","Action","What did YOU do? List 3–5 specific actions you took."],
          ["r","Result","What was the outcome? What changed? Quantify if you can."]].map(([k,label,hint]) => (
          <div key={k} className="mb-4">
            <label className={labelCls}>{label}</label>
            <p className="text-xs text-gray-400 mb-1">{hint}</p>
            <textarea className={inputCls} rows={3} value={star[k]} onChange={e=>set(k,e.target.value)} />
          </div>
        ))}
        <button className={btnPrimary} onClick={build}>Build Answer →</button>
      </div>
      {output && (
        <div className={sectionCls}>
          <p className={labelCls}>Your STAR Answer</p>
          <textarea className={inputCls + " font-mono text-xs"} rows={14} value={output} onChange={e=>setOutput(e.target.value)} />
        </div>
      )}
    </div>
  );
}

// ── STRENGTHS ─────────────────────────────────────────────────────────────────
function Strengths() {
  const [selected, setSelected] = useState([]);
  const [examples, setExamples] = useState({});
  const toggle = s => setSelected(p => p.includes(s) ? p.filter(x=>x!==s) : [...p, s]);

  return (
    <div>
      <h2 className="text-lg font-bold text-gray-800 mb-4">💪 Strengths Builder</h2>
      <div className="bg-blue-50 border border-blue-200 rounded-lg p-3 mb-4 text-xs text-blue-800">
        💡 Civil Service Strength questions assess what you naturally do well and enjoy. Be genuine — interviewers are trained to spot rehearsed answers.
      </div>
      <div className={sectionCls}>
        <p className={labelCls}>Select your top strengths (choose up to 5)</p>
        <div className="flex flex-wrap gap-2 mb-4">
          {STRENGTHS.map(s => (
            <button key={s} onClick={() => toggle(s)}
              className={`px-3 py-1 rounded-full text-sm border transition ${selected.includes(s) ? "bg-blue-800 text-white border-blue-800" : "bg-white text-gray-600 border-gray-300 hover:border-blue-400"}`}>
              {s}
            </button>
          ))}
        </div>
        <input className={inputCls} placeholder="Or type your own strength…" onKeyDown={e => { if(e.key==="Enter" && e.target.value.trim()) { toggle(e.target.value.trim()); e.target.value=""; }}} />
      </div>
      {selected.length > 0 && (
        <div className={sectionCls}>
          <p className={labelCls}>Add a brief example for each strength</p>
          {selected.map(s => (
            <div key={s} className="mb-4">
              <label className="block text-sm font-semibold text-blue-800 mb-1">🔹 {s}</label>
              <textarea className={inputCls} rows={2}
                placeholder={`When have you demonstrated ${s.toLowerCase()}? What did you do and what happened?`}
                value={examples[s]||""} onChange={e => setExamples(p=>({...p,[s]:e.target.value}))} />
            </div>
          ))}
        </div>
      )}
      {selected.length > 0 && (
        <div className={sectionCls}>
          <p className={labelCls}>Your Strengths Summary</p>
          <div className="text-sm text-gray-700 space-y-3">
            {selected.map(s => (
              <div key={s} className="border-l-4 border-blue-700 pl-3">
                <span className="font-semibold">{s}:</span> {examples[s] || <span className="text-gray-400 italic">No example added yet</span>}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

// ── CHECKLIST ─────────────────────────────────────────────────────────────────
const CHECKS = [
  { cat: "Before You Apply", items: ["Read the full job advert and person specification","Noted all essential and desirable criteria","Researched the department and its objectives","Identified which Behaviours are required and at what level"] },
  { cat: "CV", items: ["CV is no longer than 2 pages","No personal details (photo, DOB, marital status)","Bullet points are evidence-based with measurable impact","Most recent experience listed first","Checked for spelling and grammar errors"] },
  { cat: "Personal Statement", items: ["Directly addresses the job requirements","Demonstrates relevant Civil Service Behaviours","Explains motivation for applying","Within word/character limit","Proofread by a trusted colleague or friend"] },
  { cat: "Behaviour Answers", items: ["Completed a STAR answer for each required Behaviour","Used 'I' not 'we' throughout","Included a clear outcome/result","Answers are within the word limit","Each answer is distinct — no repeated examples"] },
  { cat: "Strengths", items: ["Identified and prepared for Strengths questions","Examples feel natural and genuine","Prepared for 'What do you least enjoy?' type questions"] },
  { cat: "Final Checks", items: ["Reviewed everything against the Success Profiles","Checked the submission deadline","Application submitted with enough time before the deadline","Saved a copy of all your answers"]} ,
];

function Checklist() {
  const [checked, setChecked] = useState({});
  const toggle = k => setChecked(p => ({ ...p, [k]: !p[k] }));
  const total = CHECKS.reduce((a,c) => a + c.items.length, 0);
  const done = Object.values(checked).filter(Boolean).length;
  const pct = Math.round((done/total)*100);

  return (
    <div>
      <h2 className="text-lg font-bold text-gray-800 mb-4">✅ Application Checklist</h2>
      <div className={sectionCls}>
        <div className="flex justify-between items-center mb-2">
          <span className="text-sm font-semibold text-gray-700">Overall Progress</span>
          <span className="text-sm font-bold text-blue-800">{done}/{total} complete</span>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-3">
          <div className="bg-blue-800 h-3 rounded-full transition-all" style={{ width: `${pct}%` }} />
        </div>
        <p className="text-xs text-gray-400 mt-1">{pct}%</p>
      </div>
      {CHECKS.map(cat => {
        const catDone = cat.items.filter((_,i) => checked[`${cat.cat}-${i}`]).length;
        return (
          <div key={cat.cat} className={sectionCls}>
            <div className="flex justify-between items-center mb-3">
              <p className={labelCls + " mb-0"}>{cat.cat}</p>
              <span className="text-xs text-gray-400">{catDone}/{cat.items.length}</span>
            </div>
            {cat.items.map((item, i) => {
              const k = `${cat.cat}-${i}`;
              return (
                <label key={k} className="flex items-start gap-3 mb-2 cursor-pointer group">
                  <input type="checkbox" checked={!!checked[k]} onChange={() => toggle(k)} className="mt-0.5 accent-blue-800 w-4 h-4 flex-shrink-0" />
                  <span className={`text-sm ${checked[k] ? "line-through text-gray-400" : "text-gray-700"} group-hover:text-blue-800 transition`}>{item}</span>
                </label>
              );
            })}
          </div>
        );
      })}
    </div>
  );
}

// ── APP ───────────────────────────────────────────────────────────────────────
export default function App() {
  const [tab, setTab] = useState("home");
  const [role, setRole] = useState("");
  const [grade, setGrade] = useState("");
  const [menuOpen, setMenuOpen] = useState(false);
  const ctx = { role, setRole, grade, setGrade };

  const panels = { home: <Home setTab={setTab} ctx={ctx} />, cv: <CVBuilder ctx={ctx} />, personal: <PersonalStatement ctx={ctx} />, star: <StarBuilder />, strengths: <Strengths />, checklist: <Checklist /> };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col md:flex-row">
      {/* Sidebar */}
      <div className="hidden md:flex flex-col w-52 bg-blue-900 min-h-screen p-4">
        <div className="text-white font-bold text-sm mb-6 mt-2 leading-tight">Civil Service<br/><span className="text-blue-300 font-normal">Application Helper</span></div>
        {NAV.map(n => (
          <button key={n.id} onClick={() => setTab(n.id)}
            className={`flex items-center gap-2 px-3 py-2 rounded-lg text-sm mb-1 transition text-left ${tab===n.id ? "bg-white text-blue-900 font-semibold" : "text-blue-100 hover:bg-blue-800"}`}>
            <span>{n.icon}</span>{n.label}
          </button>
        ))}
      </div>
      {/* Mobile nav */}
      <div className="md:hidden bg-blue-900 p-3 flex justify-between items-center">
        <span className="text-white font-bold text-sm">CS Application Helper</span>
        <button onClick={() => setMenuOpen(p=>!p)} className="text-white text-lg">☰</button>
      </div>
      {menuOpen && (
        <div className="md:hidden bg-blue-800 flex flex-col px-4 py-2">
          {NAV.map(n => (
            <button key={n.id} onClick={() => { setTab(n.id); setMenuOpen(false); }}
              className={`flex items-center gap-2 px-3 py-2 rounded-lg text-sm mb-1 text-left ${tab===n.id ? "bg-white text-blue-900 font-semibold" : "text-blue-100"}`}>
              {n.icon} {n.label}
            </button>
          ))}
        </div>
      )}
      {/* Main content */}
      <div className="flex-1 p-4 md:p-8 max-w-3xl mx-auto w-full">
        {panels[tab]}
      </div>
    </div>
  );
}