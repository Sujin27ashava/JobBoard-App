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

const ADMIN_EMAIL = "admin@jobboard.com";
const ADMIN_PASSWORD = "admin123";

export default function App() {
  const [jobs, setJobs] = useState(
    () => JSON.parse(localStorage.getItem("jobs")) || initialJobs,
  );
  const [applied, setApplied] = useState(
    () => JSON.parse(localStorage.getItem("applied")) || [],
  );
  const [allUsers, setAllUsers] = useState(
    () => JSON.parse(localStorage.getItem("users")) || [],
  );
  const [search, setSearch] = useState("");
  const [loc, setLoc] = useState("");
  const [cat, setCat] = useState("");
  const [tab, setTab] = useState("jobs");
  const [dark, setDark] = useState(false);

  const [currentUser, setCurrentUser] = useState(
    () => JSON.parse(localStorage.getItem("currentUser")) || null,
  );
  const [authMode, setAuthMode] = useState("login");
  const [authForm, setAuthForm] = useState({
    name: "",
    email: "",
    password: "",
    role: "Job Seeker",
  });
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
  useEffect(() => {
    localStorage.setItem("currentUser", JSON.stringify(currentUser));
  }, [currentUser]);
  useEffect(() => {
    localStorage.setItem("users", JSON.stringify(allUsers));
  }, [allUsers]);

  const isAdmin = currentUser && currentUser.email === ADMIN_EMAIL;

  const handleRegister = () => {
    if (!authForm.name || !authForm.email || !authForm.password)
      return alert("Please fill all fields!");
    if (allUsers.find((u) => u.email === authForm.email))
      return alert("Email already registered! Please Login.");
    const newUser = {
      name: authForm.name,
      email: authForm.email,
      password: authForm.password,
      role: authForm.role,
    };
    setAllUsers([...allUsers, newUser]);
    setCurrentUser(newUser);
    alert("Registration Successful! Welcome " + newUser.name);
    setTab("jobs");
  };

  const handleLogin = () => {
    if (!authForm.email || !authForm.password)
      return alert("Please enter Email and Password!");
    // ADMIN LOGIN CHECK
    if (
      authForm.email === ADMIN_EMAIL &&
      authForm.password === ADMIN_PASSWORD
    ) {
      const adminUser = {
        name: "Admin",
        email: ADMIN_EMAIL,
        password: ADMIN_PASSWORD,
        role: "Admin",
      };
      setCurrentUser(adminUser);
      alert("Admin Login Successful! Welcome Admin");
      setTab("admin");
      return;
    }
    const user = allUsers.find(
      (u) => u.email === authForm.email && u.password === authForm.password,
    );
    if (!user)
      return alert("Invalid Email or Password! Please Register first.");
    setCurrentUser(user);
    alert("Login Successful! Welcome " + user.name);
    setTab("jobs");
  };

  const handleLogout = () => {
    setCurrentUser(null);
    localStorage.removeItem("currentUser");
    alert("Logged Out Successfully!");
    setTab("jobs");
  };

  const deleteJob = (idx) => {
    if (!window.confirm("Are you sure you want to delete this job?")) return;
    const newJobs = jobs.filter((_, i) => i !== idx);
    setJobs(newJobs);
    alert("Job Deleted Successfully!");
  };

  const deleteUser = (email) => {
    if (email === ADMIN_EMAIL) return alert("Cannot delete Admin!");
    if (!window.confirm("Are you sure you want to delete this user?")) return;
    setAllUsers(allUsers.filter((u) => u.email !== email));
    alert("User Deleted Successfully!");
  };

  const filtered = jobs.filter(
    (j) =>
      (j.title.toLowerCase().includes(search.toLowerCase()) ||
        j.company.toLowerCase().includes(search.toLowerCase())) &&
      (!loc || j.loc === loc) &&
      (!cat || j.cat === cat),
  );

  const applyJob = (idx) => {
    if (!currentUser) return alert("Please Login to Apply!");
    if (applied.includes(idx)) return alert("Already Applied!");
    setApplied([...applied, idx]);
    alert("Applied Successfully!");
    setTab("my");
  };

  const postJob = () => {
    if (!currentUser) return alert("Please Login to Post a Job!");
    if (!form.title || !form.company)
      return alert("Please enter Job Title and Company Name!");
    setJobs([{ ...form, postedBy: currentUser.name }, ...jobs]);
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

  // AUTH SCREEN
  if (tab === "auth") {
    return (
      <div className={dark ? "app dark" : "app"}>
        <header>
          <h1>JobBoard - Sujin</h1>
          <button onClick={() => setDark(!dark)}>Dark / Light Mode</button>
        </header>
        <div className="container">
          <div className="auth-box">
            <h2>
              {authMode === "login"
                ? "Login to Your Account"
                : "Create New Account"}
            </h2>
            <p>Welcome to JobBoard - Find Your Dream Job</p>
            {authMode === "register" && (
              <input
                placeholder="Full Name - Example: Raja Sujin"
                value={authForm.name}
                onChange={(e) =>
                  setAuthForm({ ...authForm, name: e.target.value })
                }
              />
            )}
            <input
              placeholder="Email Address - Example: sujin@gmail.com"
              value={authForm.email}
              onChange={(e) =>
                setAuthForm({ ...authForm, email: e.target.value })
              }
            />
            <input
              type="password"
              placeholder="Password"
              value={authForm.password}
              onChange={(e) =>
                setAuthForm({ ...authForm, password: e.target.value })
              }
            />
            {authMode === "register" && (
              <select
                value={authForm.role}
                onChange={(e) =>
                  setAuthForm({ ...authForm, role: e.target.value })
                }
              >
                <option>Job Seeker</option>
                <option>Employer</option>
              </select>
            )}
            {authMode === "login" ? (
              <>
                <button className="full-btn" onClick={handleLogin}>
                  Login
                </button>
                <p>
                  Do not have an account?{" "}
                  <span
                    className="link"
                    onClick={() => setAuthMode("register")}
                  >
                    Register Here
                  </span>
                </p>
              </>
            ) : (
              <>
                <button className="full-btn" onClick={handleRegister}>
                  Register
                </button>
                <p>
                  Already have an account?{" "}
                  <span className="link" onClick={() => setAuthMode("login")}>
                    Login Here
                  </span>
                </p>
              </>
            )}
            <button className="back-btn" onClick={() => setTab("jobs")}>
              Back to Browse Jobs
            </button>
            <div className="demo-box">
              <p>
                <b>Demo Admin Login:</b>
              </p>
              <p>Email: admin@jobboard.com</p>
              <p>Password: admin123</p>
              <p>Demo User: Register with any Email and Password</p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // ADMIN DASHBOARD
  if (tab === "admin") {
    if (!isAdmin)
      return (
        <div className="app">
          <header>
            <h1>JobBoard - Sujin</h1>
          </header>
          <div className="container">
            <h2>Access Denied. Only Admin can view this page.</h2>
            <button onClick={() => setTab("jobs")}>Back to Jobs</button>
          </div>
        </div>
      );
    return (
      <div className={dark ? "app dark" : "app"}>
        <header>
          <h1>Admin Dashboard - JobBoard</h1>
          <div>
            <span style={{ marginRight: "10px" }}>Hello, Admin</span>
            <button onClick={handleLogout}>Logout</button>
            <button
              style={{ marginLeft: "8px" }}
              onClick={() => setDark(!dark)}
            >
              Dark / Light
            </button>
          </div>
        </header>
        <div className="container">
          <div className="stats">
            <div className="stat-card">
              <h2>{allUsers.length + 1}</h2>
              <p>Total Users</p>
            </div>
            <div className="stat-card">
              <h2>{jobs.length}</h2>
              <p>Total Jobs</p>
            </div>
            <div className="stat-card">
              <h2>{applied.length}</h2>
              <p>Total Applications</p>
            </div>
          </div>
          <div className="tabs">
            <button onClick={() => setTab("jobs")}>Browse Jobs</button>
            <button className="active" onClick={() => setTab("admin")}>
              Admin Dashboard
            </button>
          </div>
          <h2>All Users</h2>
          {allUsers.length === 0 ? (
            <p>No users registered yet.</p>
          ) : (
            allUsers.map((u, i) => (
              <div className="card" key={i}>
                <h3>{u.name}</h3>
                <p>
                  Email: {u.email} | Role: {u.role}
                </p>
                <button
                  className="delete-btn"
                  onClick={() => deleteUser(u.email)}
                >
                  Delete User
                </button>
              </div>
            ))
          )}
          <h2>All Job Listings - Manage Jobs</h2>
          {jobs.map((j, idx) => (
            <div className="card" key={idx}>
              <h3>{j.title}</h3>
              <p>
                {j.company} | {j.loc} | {j.salary}
              </p>
              <p>{j.desc}</p>
              <button className="delete-btn" onClick={() => deleteJob(idx)}>
                Delete Job
              </button>
            </div>
          ))}
          <h2>All Applications</h2>
          {applied.length === 0 ? (
            <p>No applications yet.</p>
          ) : (
            applied.map((idx) => (
              <div className="card" key={idx}>
                <h3>{jobs[idx]?.title}</h3>
                <p>Company: {jobs[idx]?.company}</p>
                <p>Status: Under Review</p>
              </div>
            ))
          )}
        </div>
      </div>
    );
  }

  return (
    <div className={dark ? "app dark" : "app"}>
      <header>
        <h1>JobBoard - Sujin</h1>
        <div>
          {currentUser ? (
            <>
              <span style={{ marginRight: "10px" }}>
                Hello, {currentUser.name} ({currentUser.role})
              </span>
              {isAdmin && (
                <button onClick={() => setTab("admin")}>Admin Dashboard</button>
              )}
              <button style={{ marginLeft: "8px" }} onClick={handleLogout}>
                Logout
              </button>
            </>
          ) : (
            <button onClick={() => setTab("auth")}>Login / Register</button>
          )}
          <button style={{ marginLeft: "8px" }} onClick={() => setDark(!dark)}>
            Dark / Light
          </button>
        </div>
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
          {isAdmin && (
            <button onClick={() => setTab("admin")}>Admin Dashboard</button>
          )}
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
                  {j.postedBy && <p>Posted By: {j.postedBy}</p>}
                  <button className="apply" onClick={() => applyJob(idx)}>
                    {applied.includes(idx) ? "Applied" : "Apply Now"}
                  </button>
                  {isAdmin && (
                    <button
                      className="delete-btn"
                      onClick={() => deleteJob(idx)}
                    >
                      Delete
                    </button>
                  )}
                </div>
              );
            })}
          </>
        )}

        {tab === "post" && (
          <div className="box">
            <h2>Post a New Job (Employer)</h2>
            {!currentUser && (
              <p style={{ color: "red" }}>Please Login to Post a Job.</p>
            )}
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
            {!currentUser && <p>Please Login to view your applications.</p>}
            {currentUser && applied.length === 0 && (
              <p>You have not applied to any job yet.</p>
            )}
            {currentUser &&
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
              ))}
          </div>
        )}
      </div>
    </div>
  );
}
