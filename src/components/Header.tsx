import { Link } from '@tanstack/react-router'
import D20Dice from './icons/D20Dice.tsx'

export default function Header() {
  return (
    <header className="flex border-b-3 bg-(--color-pink) font-bold text-lg h-18">
      <div className="flex tracking-widest border-r-3 border-black p-2 px-4 text-3xl">
        <span className="inline sm:hidden w-12">
          <D20Dice />
        </span>
        <span className="hidden sm:block content-center text-shadow-(--text-shadow-black) text-(--color-yellow)">
          DICE & DEALS
        </span>
      </div>
      <nav className="flex flex-1 gap-1 sm:gap-2 p-2 sm:px-4 items-center">
        <Link
          className="rounded-md px-1.5 min-[360px]:px-3 text-base min-[360px]:text-lg pt-1.5 pb-1 focus-visible:outline-4 outline-offset-2 outline-black"
          activeProps={{ className: 'bg-black text-white' }}
          inactiveProps={{ className: 'hover:bg-white' }}
          to="/"
        >
          <span>TRENDING</span>
        </Link>

        <Link
          className="rounded-md px-1.5 min-[360px]:px-3 text-base min-[360px]:text-lg pt-1.5 pb-1 focus-visible:outline-4 outline-offset-2 outline-black"
          activeProps={{ className: 'bg-black text-white' }}
          inactiveProps={{ className: 'hover:bg-white' }}
          to="/best"
        >
          <span>CLASSICS</span>
        </Link>
      </nav>
    </header>
  )
}
