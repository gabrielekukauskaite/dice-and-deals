import { useState } from 'react'
import type { Boardgame } from '../types/boardgame.ts'
import BoardgameCard from './BoardgameCard/BoardgameCard.tsx'
import SkeletonBoardgameCard from './SkeletonBoardgameCard.tsx'
import useGetAutoInfiniteBoardgames from '../hooks/useGetAutoInifiniteBoardgames.ts'

interface BoardgamesGridProps {
  type: 'hot' | 'top'
}

const BoardgamesGrid = ({ type }: BoardgamesGridProps) => {
  const {
    data: boardgames,
    isLoading: isBoardgamesLoading,
    isError: isBoardgamesError,
    isFetchingNextPage: isBoardgamesFetchingNextPage,
    isFetchNextPageError: isBoardgamesNextPageError,
    fetchNextPage: fetchNextBoardgames,
  } = useGetAutoInfiniteBoardgames(`${type}-boardgames`)

  const [flippedCard, setFlippedCard] = useState<string>()

  if (isBoardgamesError && !boardgames) {
    return (
      <div className="m-auto">
        <span>Error loading data.</span>
      </div>
    )
  }

  if (!isBoardgamesLoading && !boardgames) {
    return <div>No data available.</div>
  }

  const handleCardClick = (id: string) => {
    setFlippedCard((prev) => (prev === id ? undefined : id))
  }

  const skeletonCards = Array.from({ length: 10 }).map((_, index) => (
    <SkeletonBoardgameCard key={index} />
  ))

  const boardgameCards = boardgames?.pages.flatMap((page) =>
    page.boardgames.map((boardgame: Boardgame) => (
      <BoardgameCard
        key={boardgame.id}
        boardgame={boardgame}
        flippedCard={flippedCard}
        onClick={handleCardClick}
      />
    )),
  )

  const title = type === 'hot' ? 'HOT RIGHT NOW' : 'HALL OF FAME'

  return (
    <div className="flex flex-col h-full w-full bg-(--color-yellow) overflow-auto p-4 md:p-8 md:pt-4 gap-4">
      <h1 className="md:text-7xl text-4xl tracking-widest font-bold self-center text-white text-stroke font-[Rubik] text-shadow-(--text-shadow-black)">
        {title}
      </h1>
      <div className="flex flex-wrap gap-8 justify-center">
        {isBoardgamesLoading ? skeletonCards : boardgameCards}
      </div>
      <div className="self-center mt-8">
        {isBoardgamesFetchingNextPage && '...LOADING MORE...'}
        {isBoardgamesNextPageError && !isBoardgamesFetchingNextPage && (
          <div className="flex flex-wrap items-center justify-center gap-4 font-bold">
            <span>Couldn't load more games.</span>
            <button
              type="button"
              className="rounded-md border-3 px-3 pt-1.5 pb-1 bg-(--color-lilac) shadow-[3px_3px_0_black] transition cursor-pointer hover:translate-[3px] hover:shadow-none focus-visible:outline-4 outline-offset-2 outline-black"
              onClick={() => fetchNextBoardgames()}
            >
              Try again
            </button>
          </div>
        )}
      </div>
    </div>
  )
}

export default BoardgamesGrid
