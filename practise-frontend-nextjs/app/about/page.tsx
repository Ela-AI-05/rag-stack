import { Metadata } from "next";
import Image from "next/image";
import ButtonComponent from "./button";

// Metadata sets the <head> tags (title, description, OG tags, etc.) for SEO and social sharing.
// NOTE: Metadata only works in server components. In a "use client" component, it will be ignored.
export const metadata: Metadata = {
    title: "About",
    description: "About page",
    keywords: ["about", "information"],
    authors: [{ name: "John Doe", url: "https://www.google.com" }],
    robots: "index, follow",
    icons: {
        icon: "/favicon.ico",
    },
    openGraph: {
        title: "About",
        description: "About page",
        url: "https://www.google.com",
        siteName: "About",
        images: [{ url: "https://www.google.com/favicon.ico" }],
        locale: "en_US",
        type: "website"
    },
};

export default async function About() {
  const res = await fetch("https://jsonplaceholder.typicode.com/users")
  const todos = await res.json()
  console.log(todos)
  return (
  <div>
    <h1>About (Server Component) {todos.title}</h1>
    <p>This is the about page</p>
    <Image
      src="https://picsum.photos/200"
      alt="Next.js logo"
      width={100}
      height={20}
    />
    <ButtonComponent />
  </div>
  );
}