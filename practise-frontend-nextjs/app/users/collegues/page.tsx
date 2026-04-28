"use client";

import { useState } from "react";


export default function Collegues() {
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setName(e.target.value);
  };
  const handleClick = async (name: string) => {
    console.log("Button clicked");
    const res = await fetch(`${process.env.NEXT_PUBLIC_DOMAIN}/api/hello`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ name: name }),
    });
    const data = await res.json();
    console.log(data);
    setMessage(data.message);
  };
  return (
    <div>
      <h1>Collegues (Client Component) - Hello {name || "Guest"}</h1>
      <input type="text" placeholder="Enter your name" onChange={handleChange} />
      <button onClick={() => handleClick(name)}>Click me</button>
      <p>{message}</p>
    </div>
  );
}
