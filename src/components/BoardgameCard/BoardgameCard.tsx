import { motion, useReducedMotion } from 'framer-motion'
import { decodeHTMLEntities } from '../../utils/decodeHTMLEntities.ts'
import Backward from '../icons/Backward.tsx'
import Forward from '../icons/Forward.tsx'
import BackFace from './BackFace.tsx'
import { cardSize } from './cardStyles.ts'
import FrontFace from './FrontFace.tsx'
import type { Boardgame } from '../../types/boardgame.ts'

interface BoardgameCardProps {
  boardgame: Boardgame
  flippedCard?: string
  onClick: (id: string) => void
}

const BoardgameCard = ({
  boardgame,
  flippedCard,
  onClick,
}: BoardgameCardProps) => {
  const isFlipped = flippedCard === boardgame.id
  const prefersReducedMotion = useReducedMotion()
  const name = decodeHTMLEntities(boardgame.name)

  return (
    // The hover target stays still while the card moves, so it can't flicker at the edges
    <article
      className={`group cursor-pointer ${cardSize}`}
      onClick={() => onClick(boardgame.id)}
    >
      <div className="relative size-full perspective-[1200px] transition-transform group-hover:translate-[5px]">
        <motion.div
          className="absolute inset-0 transform-3d"
          initial={false}
          animate={{ rotateY: isFlipped ? 180 : 0 }}
          transition={{ duration: prefersReducedMotion ? 0 : 0.5 }}
        >
          <FrontFace boardgame={boardgame} name={name} isHidden={isFlipped} />
          <BackFace boardgame={boardgame} name={name} isHidden={!isFlipped} />
        </motion.div>

        {/* Has no handler of its own: its click bubbles up to the card */}
        <button
          type="button"
          className="absolute bottom-4 right-4 md:bottom-5 md:right-5 size-10 p-2 rounded-md border-3 bg-(--color-red) cursor-pointer hover:bg-(--color-lilac) focus-visible:outline-4 outline-offset-2 outline-black"
          aria-label={isFlipped ? `Back to ${name}` : `More about ${name}`}
        >
          {isFlipped ? <Backward /> : <Forward />}
        </button>
      </div>
    </article>
  )
}

export default BoardgameCard
