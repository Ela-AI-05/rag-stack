export default function UsersLayout({children}: {children: React.ReactNode}) {

    return( <div className="flex flex-col gap-2">
        <h1>Users Layout</h1>
        {children}
        </div>)
}