import { useState } from "react";

function Login() {
  const [Email, setEmail] = useState("");
  const [Pass, setPass] = useState("");
  const [show, setShow] = useState(true); 
  const [loggedIn, setLoggedIn] = useState(false);

  function Hide() {
    setShow(false);
  }

  function Login1() {
    fetch(`${API_BASE}`)
      .then((res) => res.json())
      .then((data) => {
        let obj = data.find((v) => v.Email === Email);
        if (!obj) {
          alert("User not found");
        } else {
          if (obj.Pass === Pass) {
            setLoggedIn(true);
            setShow(false);
            alert("Login successful ✅");
          } else {
            alert("Incorrect Password");
          }
        }
      });
  }

  return (
    <>
      {show && !loggedIn && (
        <div className="Login-1">
          <div className="Login-box">
            <i className="fa-solid fa-xmark p" onClick={Hide}></i>
            <span>Login</span>

            <div className="Login-filed">
              <label>Login Id</label>
              <input
                type="text"
                placeholder="Enter your email"
                value={Email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>

            <div className="Login-filed">
              <label>Password</label>
              <input
                type="password"
                placeholder="Enter your password"
                value={Pass}
                onChange={(e) => setPass(e.target.value)}
              />
            </div>

            <div className="Login-2">
              <div className="Text">
                <span>Show:</span>
                <input
                  type="checkbox"
                  onChange={(e) =>
                    e.target.checked
                      ? document.querySelector(
                          'input[placeholder="Enter your password"]'
                        ).setAttribute("type", "text")
                      : document.querySelector(
                          'input[placeholder="Enter your password"]'
                        ).setAttribute("type", "password")
                  }
                />
              </div>
              <span>Forgot Password</span>
            </div>

            <button className="Btn" onClick={Login1}>
              Login
            </button>
            <div className="Login-3">
              Don't have an account? <span className="Reg">Register</span>
            </div>
          </div>
        </div>
      )}
      {loggedIn && <h2>Welcome, {Email} 🎉</h2>}
    </>
  );
}

export default Login;
