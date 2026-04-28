import { Metadata } from "next";
import Link from "next/link";

// Metadata sets the <head> tags (title, description, OG tags, etc.) for SEO and social sharing.
// NOTE: Metadata only works in server components. In a "use client" component, it will be ignored.
export const metadata: Metadata = {
    title: "Users",
    description: "Users page",
    keywords: ["users", "list", "directory"],
    authors: [{ name: "John Doe", url: "https://www.google.com" }],
    robots: "index, follow",
    icons: {
        icon: "/favicon.ico",
    },
    openGraph: {
        title: "Users",
        description: "Users page",
        url: "https://www.google.com",
        siteName: "Users",
        images: [{ url: "https://www.google.com/favicon.ico" }],
        locale: "en_US",
        type: "website"
    },
};

export default async function Users() {
    const res = await fetch("https://jsonplaceholder.typicode.com/users")
    const users = await res.json()
    console.log(users)
  return (<div className="flex flex-col gap-2">
    <h1>Users (Server Component)</h1>
    {users.map(user => {
        return <Link key={user.id} href={`/users/${user.id}`} className="text-blue-500 hover:text-blue-600">{user.name}</Link>
    })}
  </div>);
}