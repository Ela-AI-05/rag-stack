import { Metadata } from "next";

// Metadata sets the <head> tags (title, description, OG tags, etc.) for SEO and social sharing.
// NOTE: Metadata only works in server components. In a "use client" component, it will be ignored.
export const metadata: Metadata = {
    title: "Friends",
    description: "Friends page",
    keywords: ["friends", "users", "connections"],
    authors: [{ name: "John Doe", url: "https://www.google.com" }],
    robots: "index, follow",
    icons: {
        icon: "/favicon.ico",
    },
    openGraph: {
        title: "Friends",
        description: "Friends page",
        url: "https://www.google.com",
        siteName: "Friends",
        images: [{ url: "https://www.google.com/favicon.ico" }],
        locale: "en_US",
        type: "website"
    },
};

export default async function Friends() {
    // Only when we call the api from server component we need full url, hence {process.env.NEXT_DOMAIN} is used
    // When you call from client component, you shouldn't use full url {process.env.NEXT_DOMAIN}
    const res = await fetch(`${process.env.NEXT_PUBLIC_DOMAIN}/api/hello`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({name: "John"})
    })
    const data = await res.json()
    console.log(data)
    return <div><h1>Friends (Server Component)</h1>Friends - {data.message}</div>
}