import { useState } from "react";
import "./Task1.css";

type UserData = {
  name: string;
  email: string;
};

type Props = {
  user: UserData;
};

function UserCard({ user }: Props) {
  const hasData = user.name || user.email;

  return (
    <div className="card">
      <div className="avatar-circle">
        {user.name ? user.name.charAt(0).toUpperCase() : "?"}
      </div>
      <div className="card-info">
        <p className="card-label">NAME</p>
        <p className="card-value">{user.name || "—"}</p>
        <p className="card-label">EMAIL</p>
        <p className="card-value">{user.email || "—"}</p>
      </div>
      {hasData && <div className="active-badge">● Live</div>}
    </div>
  );
}

function Task1() {
  const [userData, setUserData] = useState<UserData>({
    name: "",
    email: "",
  });

  const [focused, setFocused] = useState<string>("");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setUserData((prev) => ({ ...prev, [name]: value }));
  };

  const handleReset = () => setUserData({ name: "", email: "" });

  return (
    <div className="page">
      <div className="bg-blob-1" />
      <div className="bg-blob-2" />

      <div className="wrapper">
        <div className="header">
          <span className="chip">Task 1 · TypeScript</span>
          <h1 className="title">User Profile</h1>
          <p className="subtitle">Type below — your card updates in real time.</p>
        </div>

        <div className="form-box">
          {[
            { label: "Full Name", name: "name", type: "text", placeholder: "e.g. Rahul Sharma" },
            { label: "Email Address", name: "email", type: "email", placeholder: "e.g. rahul@email.com" },
          ].map((field) => (
            <div key={field.name} className="field-group">
              <label className="label">{field.label}</label>
              <input
                type={field.type}
                name={field.name}
                placeholder={field.placeholder}
                value={userData[field.name as keyof UserData]}
                onChange={handleChange}
                onFocus={() => setFocused(field.name)}
                onBlur={() => setFocused("")}
                className={`input ${focused === field.name ? "focused" : ""}`}
              />
            </div>
          ))}

          <button onClick={handleReset} className="reset-btn">
            ↺ Reset
          </button>
        </div>

        <div className="divider">
          <span className="divider-text">LIVE PREVIEW</span>
        </div>

        <UserCard user={userData} />
      </div>
    </div>
  );
}

export default Task1;