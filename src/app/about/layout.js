import Link from "next/link";

export default function Layout({ children }) {
    return (
        <div>
                <h1 className="text-2xl font-bold">About Layout Page</h1>

            <div className="p-4 border-2 border-gray-300        m-4">
                <Link href="/about">About Page</Link>
            <br/>
            <Link href="/about/aboutstudent">About Student Page</Link>
            {children}
            </div>
        </div>
    )
}
    