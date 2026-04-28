"use client";

import { useState } from "react";

export default function Contact() {
  const [name, ] = useState("Ela");
  return <div><h1>Contact (Client Component)</h1>Contact {name}</div>;
}