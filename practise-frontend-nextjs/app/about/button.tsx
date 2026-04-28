"use client"
export default function ButtonComponent() {
  return <button className="bg-blue-500 text-white p-2 rounded-md mt-10" onClick={()=> {alert("Hello")}}>Click me</button>;
}