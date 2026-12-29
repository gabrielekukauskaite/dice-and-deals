import Brains from '../icons/Brains.tsx'
import Clock from '../icons/Clock.tsx'
import Player from '../icons/Player.tsx'
import Star from '../icons/Star.tsx'
import Bookmark from './Bookmark.tsx'
import { cardFace, cardImage } from './cardStyles.ts'
import type { JSX } from 'react'
import type { Boardgame } from '../../types/boardgame.ts'

const missingInformationText = '--'

interface PropertyFieldProps {
  icon: JSX.Element
  label: string
  title: string
}

const PropertyField = ({ icon, label, title }: PropertyFieldProps) => {
  return (
    <div className="flex items-center gap-x-1.5 text-sm md:text-base">
      <span className="size-4 md:size-5 shrink-0" aria-hidden="true">
        {icon}
      </span>
      <span className="sr-only">{label}: </span>
      <span className="h-4 md:h-5 whitespace-nowrap">{title}</span>
    </div>
  )
}

const formatRange = (min: number, max: number) =>
  min === max ? `${min}` : `${min}-${max}`

interface FrontFaceProps {
  boardgame: Boardgame
  name: string
  isHidden: boolean
}

const FrontFace = ({ boardgame, name, isHidden }: FrontFaceProps) => {
  const playtime =
    boardgame.minPlaytime && boardgame.maxPlaytime
      ? `${formatRange(boardgame.minPlaytime, boardgame.maxPlaytime)}m`
      : missingInformationText

  const players =
    boardgame.minPlayers && boardgame.maxPlayers
      ? formatRange(boardgame.minPlayers, boardgame.maxPlayers)
      : missingInformationText

  const difficulty = (() => {
    const weight = boardgame.weight
    if (!weight) return missingInformationText
    if (weight < 1.5) return 'Very Easy'
    if (weight < 2.5) return 'Easy'
    if (weight < 3.5) return 'Medium'
    if (weight < 4.5) return 'Hard'
    return 'Very Hard'
  })()

  return (
    <div
      className={`${cardFace} md:flex-col backface-hidden shadow-(--shadow-black) transition-shadow group-hover:shadow-none`}
      inert={isHidden}
    >
      <img
        className={`${cardImage} object-cover`}
        alt={`${name} box art`}
        src={boardgame.image}
        loading="lazy"
      />

      <Bookmark
        rank={boardgame.rankings.popularity || boardgame.rankings.overall}
      />

      <div className="flex flex-1 min-w-0 flex-col justify-between p-3 md:p-4">
        <h2 className="font-bold text-lg md:text-xl leading-tight text-balance line-clamp-2">
          {name}
        </h2>

        <div className="grid grid-cols-[2fr_3fr] md:grid-cols-2 gap-x-2 gap-y-1.5">
          <PropertyField
            icon={<Star />}
            label="Score"
            title={
              boardgame.score
                ? boardgame.score.toFixed(1)
                : missingInformationText
            }
          />
          <PropertyField
            icon={<Brains />}
            label="Difficulty"
            title={difficulty}
          />
          <PropertyField icon={<Player />} label="Players" title={players} />
          <PropertyField icon={<Clock />} label="Playtime" title={playtime} />
        </div>

        {/* Right margin leaves room for the flip button */}
        <div className="flex h-10 items-center mr-12">
          {boardgame.price != null && boardgame.priceLink ? (
            <a
              className="flex h-full items-center rounded-md border-3 px-1.5 min-[360px]:px-3 pt-0.5 text-sm min-[360px]:text-base font-bold whitespace-nowrap bg-(--color-yellow) shadow-[3px_3px_0_black] transition hover:translate-[3px] hover:shadow-none focus-visible:outline-4 outline-offset-2 outline-(--color-blue)"
              href={boardgame.priceLink}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Buy ${name} from £${boardgame.price.toFixed(2)}`}
              onClick={(e) => e.stopPropagation()}
            >
              Buy £{boardgame.price.toFixed(2)}
            </a>
          ) : (
            <span className="text-sm">No UK price found</span>
          )}
        </div>
      </div>
    </div>
  )
}

export default FrontFace
