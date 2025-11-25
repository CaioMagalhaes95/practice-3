import Link from "next/link";

export default function Header() {
  return (
    <header className="w-full border-b border-gray-200 bg-white px-4 py-2 shadow-sm">
      <ul>
        
        <li className="inline-block mr-4"><Link href='/about'>About</Link></li>
        <li className="inline-block mr-4"><Link href='/'>Home</Link></li>
        <li className="inline-block mr-4"><Link href='/users'>Users</Link></li>
      </ul>
    </header>
  );
}