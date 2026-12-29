import { decodeHTMLEntities } from '../../utils/decodeHTMLEntities.ts'
import ExternalLink from '../icons/ExternalLink.tsx'
import { cardFace } from './cardStyles.ts'
import type { Boardgame } from '../../types/boardgame.ts'

const formatList = (items?: Array<string>) =>
  items?.slice(0, 3).map(decodeHTMLEntities).join(', ')

interface BackFaceProps {
  boardgame: Boardgame
  name: string
  isHidden: boolean
}

//TODO: add if the game is cooperative or not
const BackFace = ({ boardgame, name, isHidden }: BackFaceProps) => {
  const categories = formatList(boardgame.categories)
  const mechanics = formatList(boardgame.mechanics)

  return (
    <div
      className={`${cardFace} flex-col backface-hidden rotate-y-180 shadow-(--shadow-black) transition-shadow group-hover:shadow-none`}
      inert={isHidden}
    >
      <div className="border-b-3 px-3 py-2 md:p-4 bg-(--color-pink)">
        <h2 className="font-bold text-lg md:text-xl leading-tight text-balance line-clamp-1 md:line-clamp-2">
          {name}
        </h2>
      </div>

      <div className="flex flex-1 min-h-0 flex-col justify-between p-3 md:p-4">
        <div className="flex flex-col gap-y-3 text-sm md:text-base leading-snug">
          <p className="line-clamp-3 md:line-clamp-5">
            {boardgame.description || 'No description for this one yet.'}
          </p>
          {categories && (
            <p className="hidden md:line-clamp-2">
              <b>Type:</b> {categories}
            </p>
          )}
          {mechanics && (
            <p className="hidden md:line-clamp-3">
              <b>Mechanics:</b> {mechanics}
            </p>
          )}
        </div>

        <a
          className="flex h-10 w-fit items-center gap-x-1 text-xs min-[360px]:text-sm font-bold underline underline-offset-4 focus-visible:outline-4 outline-(--color-blue)"
          href={`https://boardgamegeek.com/boardgame/${boardgame.id}`}
          target="_blank"
          rel="noopener noreferrer"
          onClick={(e) => e.stopPropagation()}
        >
          View on BoardGameGeek
          <span className="size-4" aria-hidden="true">
            <ExternalLink />
          </span>
        </a>
      </div>
    </div>
  )
}

export default BackFace
