import React, { useState } from "react";

const Form = () => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [email, setEmail] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    let validName = /^[A-Za-z]+$/
    if (!validName.test(username)) {
      alert("Username should contain only alphabets!");
      return;
    }

    if (password.length < 8) {
      alert("Password must be at least 8 characters!");
      return;
    }

    let validMail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!validMail.test(email)) {
      alert("Please enter a valid email!");
      return;
    }

    alert("Form submitted successfully ✅");
  };

  return (
    <center>
      <form onSubmit={handleSubmit}>
        <h1>Registration</h1>

        <label>Username</label>
        <input  type="text"  value={username}  onChange={(e) => setUsername(e.target.value)}/>
        <br />

        <label>Password</label>
        <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} />
        <br />

        <label>Email</label>
        <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} />
        <br />

        <button type="submit">Register</button>
        <button type="reset">Cancel</button>
      </form>
    </center>
  );
};

export default Form;
