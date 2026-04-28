import { Metadata } from "next";
import { notFound } from "next/navigation";

// Metadata sets the <head> tags (title, description, OG tags, etc.) for SEO and social sharing.
// NOTE: Metadata only works in server components. In a "use client" component, it will be ignored.
export const metadata: Metadata = {
    title: "User",
    description: "User details page",
    keywords: ["user", "profile", "details"],
    authors: [{ name: "John Doe", url: "https://www.google.com" }],
    robots: "index, follow",
    icons: {
        icon: "/favicon.ico",
    },
    openGraph: {
        title: "User",
        description: "User details page",
        url: "https://www.google.com",
        siteName: "User",
        images: [{ url: "https://www.google.com/favicon.ico" }],
        locale: "en_US",
        type: "website"
    },
};

export default async function User({params}: {params: Promise<{userId: string}>}) {
    const {userId} = await params;
    const res = await fetch(`https://jsonplaceholder.typicode.com/users/${userId}`)
    const user = await res.json()
    console.log("User:",user, "\n!user:", user)
    if(!user || Object.keys(user).length === 0) {
        return notFound();
    }
    return (<div>
        <h1>User (Server Component)</h1>
        <div>{user.name}</div>
        <div>{user.email}</div>
        <div>{user.phone}</div>
        <div>{user.website}</div>
        <div>{user.company.name}</div>
        <div>{user.company.catchPhrase}</div>
        <div>{user.company.bs}</div>
        </div>)
}