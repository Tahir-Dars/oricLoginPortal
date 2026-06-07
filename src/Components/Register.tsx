import { useState } from "react";
import { Link } from "react-router-dom";
import { IUserModel, addUser, isUsernameExists } from "../LocalStorage";

const ALLOWED_DOMAINS = [
  "@students.muet.edu.pk",
  "@admin.muet.edu.pk",
  "@faculty.muet.edu.pk",
];

const isAllowedEmail = (email: string): boolean => {
  return ALLOWED_DOMAINS.some((domain) => email.toLowerCase().endsWith(domain));
};

const Register = () => {
  const [data, setData] = useState<IUserModel>({
    name: "",
    username: "",
    password: "",
  });

  const [message, setMessage] = useState<string>("");
  const [emailError, setEmailError] = useState<string>("");

  const handleInputChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const id = event.target.id;
    const value = event.target.value;
    setData({ ...data, [id]: value });
    setMessage("");
    if (id === "username") setEmailError("");
  };

  const resetData = () => {
    setData({ name: "", username: "", password: "" });
  };

  const handleFormSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (data.name === "" || data.username === "" || data.password === "") {
      setMessage("Please fill all the fields");
      return;
    }

    if (!isAllowedEmail(data.username)) {
      setEmailError(
        "❌ Only a person from MUET can register here."
      );
      return;
    }

    if (isUsernameExists(data.username)) {
      setMessage("Can't register. User already exists.");
      return;
    }

    addUser(data);
    resetData();
    setMessage("✅ User registered successfully! You can now log in.");
  };

  return (
    <>
      <div className="background"></div>

      <div className="page-wrapper">
        {/* Logos above the card */}
        <div className="logos-row">
          <img src="/images/oriclogo.webp" alt="ORIC Logo" className="top-logo" />
          <img src="/images/muetlogo.png" alt="MUET Logo" className="top-logo" />
        </div>

        {/* Register Card */}
        <form onSubmit={handleFormSubmit}>
          <h3>Register Here</h3>

          <label>Full Name</label>
          <input
            type="text"
            placeholder="Your full name"
            id="name"
            value={data.name}
            onChange={handleInputChange}
          />

          <label>University Email</label>
          <input
            type="text"
            placeholder="e.g. name@students.muet.edu.pk"
            id="username"
            value={data.username}
            onChange={handleInputChange}
          />
          {emailError && <p className="email-error">{emailError}</p>}

          <label>Password</label>
          <input
            type="password"
            placeholder="Password"
            id="password"
            value={data.password}
            onChange={handleInputChange}
          />

          <button>Register</button>
          <div className="social">
            {message && (
              <p className={message.startsWith("✅") ? "success-msg" : "email-error"}>
                {message}
              </p>
            )}
            <br />
            <h4>
              <Link to="/login">Already have an account? Login</Link>
            </h4>
          </div>
        </form>
      </div>
    </>
  );
};

export default Register;