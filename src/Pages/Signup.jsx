import React from "react";
import "../Styles/signup.css";
import { useNavigate } from "react-router-dom";

function Signup() {
  const navigate = useNavigate();
  
  return (
    <div className="signup-container">
      <div className="signup-card">
        <h2>Create your <br/>PopX account</h2>
        <form>
          <div className="input-group">
            <label>Full Name <span className="required">*</span></label>
            <input type="text" placeholder="Marry Doe" />
          </div>
          <div className="input-group">
            <label>Phone number <span className="required">*</span></label>
            <input type="text" placeholder="Marry Doe" />
          </div>
          <div className="input-group">
            <label>Email address <span className="required">*</span></label>
            <input type="email" placeholder="Marry Doe" />
          </div>
          <div className="input-group">
            <label>Password <span className="required">*</span></label>
            <input type="password" placeholder="Marry Doe" />
          </div>
          <div className="input-group">
            <label>Company name</label>
            <input type="text" placeholder="Marry Doe" />
          </div>
          <div className="agency">
            <p>Are you an Agency? <span className="required">*</span></p>
            <label><input type="radio" name="agency"/> Yes</label>
            <label><input type="radio" name="agency"/> No</label>
          </div>
        </form>
        <button onClick={() => navigate("/account")} className="signup-btn">Create Account</button>
      </div>
    </div>
  );
}

export default Signup;