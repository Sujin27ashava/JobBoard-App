import { useState, useEffect } from "react";
import "./App.css";

const initialJobs = [
  {
    title: "Frontend Developer",
    company: "Tech Solutions",
    loc: "Nagercoil",
    cat: "Full-Time",
    salary: "Rs. 25,000 / month",
    desc: "HTML, CSS, JavaScript required. Freshers can apply.",
  },
  {
    title: "UI Designer Intern",
    company: "Design Studio",
    loc: "Chennai",
    cat: "Internship",
    salary: "Rs. 10,000 / month",
    desc: "Figma and Photoshop basics required.",
  },
  {
    title: "Backend Developer",
    company: "CloudWorks",
    loc: "Remote",
    cat: "Remote",
    salary: "Rs. 40,000 / month",
    desc: "Node.js and MongoDB required.",
  },
  {
    title: "Customer Support",
    company: "Call Centre Pro",
    loc: "Bangalore",
    cat: "Part-Time",
    salary: "Rs. 15,000 / month",
    desc: "Tamil and English speaking required.",
  },
];

export default function App() {
  const [jobs, setJobs] = useState(
    () => JSON.parse(localStorage.getItem("jobs")) || initialJobs,
  );
  const [applied, setApplied] = useState(
    () => JSON.parse(localStorage.getItem("applied")) || [],
  );
  const [search, setSearch] = useState("");
  const [loc, setLoc] = useState("");
  const [cat, setCat] = useState("");
  const [tab, setTab] = useState("jobs");
  const [dark, setDark] = useState(false);
  const [form, setForm] = useState({
    title: "",
    company: "",
    loc: "Nagercoil",
    cat: "Full-Time",
    salary: "",
    desc: "",
  });

  useEffect(() => {
    localStorage.setItem("jobs", JSON.stringify(jobs));
  }, [jobs]);
  useEffect(() => {
    localStorage.setItem("applied", JSON.stringify(applied));
  }, [applied]);

  const filtered = jobs.filter(
    (j) =>
      (j.title.toLowerCase().includes(search.toLowerCase()) ||
        j.company.toLowerCase().includes(search.toLowerCase())) &&
      (!loc || j.loc === loc) &&
      (!cat || j.cat === cat),
  );

  const applyJob = (idx) => {
    if (applied.includes(idx)) return alert("Already Applied!");
    setApplied([...applied, idx]);
    alert("Applied Successfully!");
    setTab("my");
  };

  const postJob = () => {
    if (!form.title || !form.company)
      return alert("Please enter Job Title and Company Name!");
    setJobs([form, ...jobs]);
    setForm({
      title: "",
      company: "",
      loc: "Nagercoil",
      cat: "Full-Time",
      salary: "",
      desc: "",
    });
    setTab("jobs");
    alert("Job Posted Successfully!");
  };

  return (
    <div className={dark ? "app dark" : "app"}>
      <header>
        <h1>JobBoard - Sujin</h1>
        <button onClick={() => setDark(!dark)}>Dark / Light Mode</button>
      </header>

      <div className="container">
        <div className="search">
          <input
            placeholder="Search Job Title or Company..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <select value={loc} onChange={(e) => setLoc(e.target.value)}>
            <option value="">All Locations</option>
            <option>Nagercoil</option>
            <option>Chennai</option>
            <option>Bangalore</option>
            <option>Remote</option>
          </select>
          <select value={cat} onChange={(e) => setCat(e.target.value)}>
            <option value="">All Categories</option>
            <option>Full-Time</option>
            <option>Part-Time</option>
            <option>Internship</option>
            <option>Remote</option>
          </select>
        </div>

        <div className="tabs">
          <button
            className={tab === "jobs" ? "active" : ""}
            onClick={() => setTab("jobs")}
          >
            Browse Jobs
          </button>
          <button
            className={tab === "post" ? "active" : ""}
            onClick={() => setTab("post")}
          >
            Post a Job
          </button>
          <button
            className={tab === "my" ? "active" : ""}
            onClick={() => setTab("my")}
          >
            My Applications ({applied.length})
          </button>
        </div>

        {tab === "jobs" && (
          <>
            <p>Found {filtered.length} Jobs</p>
            {filtered.map((j) => {
              const idx = jobs.indexOf(j);
              return (
                <div className="card" key={idx}>
                  <h3>{j.title}</h3>
                  <p>
                    {j.company} | Location: {j.loc} | Salary: {j.salary}
                  </p>
                  <span className="tag">{j.cat}</span>
                  <p>{j.desc}</p>
                  <button className="apply" onClick={() => applyJob(idx)}>
                    {applied.includes(idx) ? "Applied" : "Apply Now"}
                  </button>
                </div>
              );
            })}
          </>
        )}

        {tab === "post" && (
          <div className="box">
            <h2>Post a New Job (Employer)</h2>
            <input
              placeholder="Job Title - Example: Frontend Developer"
              value={form.title}
              onChange={(e) => setForm({ ...form, title: e.target.value })}
            />
            <input
              placeholder="Company Name"
              value={form.company}
              onChange={(e) => setForm({ ...form, company: e.target.value })}
            />
            <input
              placeholder="Location - Example: Nagercoil"
              value={form.loc}
              onChange={(e) => setForm({ ...form, loc: e.target.value })}
            />
            <select
              value={form.cat}
              onChange={(e) => setForm({ ...form, cat: e.target.value })}
            >
              <option>Full-Time</option>
              <option>Part-Time</option>
              <option>Internship</option>
              <option>Remote</option>
            </select>
            <input
              placeholder="Salary - Example: Rs. 25,000"
              value={form.salary}
              onChange={(e) => setForm({ ...form, salary: e.target.value })}
            />
            <textarea
              placeholder="Job Description..."
              value={form.desc}
              onChange={(e) => setForm({ ...form, desc: e.target.value })}
            />
            <button onClick={postJob}>Post Job</button>
          </div>
        )}

        {tab === "my" && (
          <div>
            <h2>My Applications</h2>
            {applied.length === 0 ? (
              <p>You have not applied to any job yet.</p>
            ) : (
              applied.map((idx) => (
                <div className="card" key={idx}>
                  <h3>{jobs[idx]?.title}</h3>
                  <p>
                    {jobs[idx]?.company} - {jobs[idx]?.loc}
                  </p>
                  <p>
                    Status: <b>Under Review</b>
                  </p>
                </div>
              ))
            )}
          </div>
        )}
      </div>
    </div>
  );
}
