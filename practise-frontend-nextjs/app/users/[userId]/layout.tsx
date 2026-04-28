export default function UserLayout({children}: {children: React.ReactNode}) {

    return( <div className="flex flex-col gap-2">
        <h1>Individual User Layout</h1>
        {children}
        </div>)
}