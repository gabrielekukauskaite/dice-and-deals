import { cardFace, cardImage, cardSize } from './BoardgameCard/cardStyles.ts'
import Brains from './icons/Brains.tsx'
import Clock from './icons/Clock.tsx'
import Player from './icons/Player.tsx'
import Star from './icons/Star.tsx'
import type { JSX } from 'react'

const placeholder = 'bg-black/15 animate-pulse'

interface PropertyFieldProps {
  icon: JSX.Element
}

const PropertyField = ({ icon }: PropertyFieldProps) => {
  return (
    <div className="flex items-center gap-x-1.5">
      <span className="size-4 md:size-5 shrink-0">{icon}</span>
      <div className={`h-4 w-9 md:w-18 rounded-full ${placeholder}`} />
    </div>
  )
}

const SkeletonBoardgameCard = () => {
  return (
    <div className={`relative ${cardSize}`} aria-hidden="true">
      <div className={`${cardFace} md:flex-col shadow-(--shadow-black)`}>
        <div className={`${cardImage} bg-(--color-lilac)`} />
        <div className="flex flex-1 min-w-0 flex-col justify-between p-3 md:p-4">
          <div className={`h-6 w-4/5 rounded-full ${placeholder}`} />
          <div className="grid grid-cols-[2fr_3fr] md:grid-cols-2 gap-x-2 gap-y-1.5">
            <PropertyField icon={<Star />} />
            <PropertyField icon={<Brains />} />
            <PropertyField icon={<Player />} />
            <PropertyField icon={<Clock />} />
          </div>
          <div className={`h-10 w-28 rounded-md ${placeholder}`} />
        </div>
      </div>
    </div>
  )
}

export default SkeletonBoardgameCard
