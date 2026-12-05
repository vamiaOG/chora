import { useState, useRef, useEffect } from 'react';
import { RotateCcw, Shuffle, CheckCircle2 } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { createShuffledBoard, canMoveTile, moveTile, isSolved } from '../utils/puzzleUtils';

const HOLD_DURATION_MS = 1500;
const SOLVED_REDIRECT_DELAY_MS = 650;

export default function SlidingPuzzle({ onCompletePuzzle }) {
  const { t } = useLanguage();
  const [initialBoard, setInitialBoard] = useState(() => createShuffledBoard());
  const [board, setBoard] = useState(() => initialBoard);
  const [moves, setMoves] = useState(0);
  const [lastMovedTile, setLastMovedTile] = useState(null);
  const holdTimerRef = useRef(null);

  const solved = isSolved(board);

  useEffect(() => {
    if (!solved) return undefined;
    const timer = setTimeout(() => {
      onCompletePuzzle();
    }, SOLVED_REDIRECT_DELAY_MS);
    return () => clearTimeout(timer);
  }, [solved, onCompletePuzzle]);

  useEffect(() => {
    return () => {
      if (holdTimerRef.current) {
        clearTimeout(holdTimerRef.current);
      }
    };
  }, []);

  const clearHoldTimer = () => {
    if (holdTimerRef.current) {
      clearTimeout(holdTimerRef.current);
      holdTimerRef.current = null;
    }
  };

  const startHoldTimer = () => {
    clearHoldTimer();
    holdTimerRef.current = setTimeout(() => {
      holdTimerRef.current = null;
      onCompletePuzzle();
    }, HOLD_DURATION_MS);
  };

  const handleTileClick = (index) => {
    if (solved || !canMoveTile(board, index)) return;
    const tileValue = board[index];
    setBoard((prev) => moveTile(prev, index));
    setMoves((m) => m + 1);
    setLastMovedTile(tileValue);
  };

  const handleNewGame = () => {
    const next = createShuffledBoard();
    setInitialBoard(next);
    setBoard(next);
    setMoves(0);
    setLastMovedTile(null);
  };

  const handleRestart = () => {
    setBoard(initialBoard);
    setMoves(0);
    setLastMovedTile(null);
  };

  const handleBoardKeyDown = (e) => {
    if (solved) return;
    const emptyIdx = board.indexOf(0);
    const row = Math.floor(emptyIdx / 4);
    const col = emptyIdx % 4;
    let targetIdx = -1;

    if (e.key === 'ArrowUp' && row < 3) targetIdx = emptyIdx + 4;
    else if (e.key === 'ArrowDown' && row > 0) targetIdx = emptyIdx - 4;
    else if (e.key === 'ArrowLeft' && col < 3) targetIdx = emptyIdx + 1;
    else if (e.key === 'ArrowRight' && col > 0) targetIdx = emptyIdx - 1;

    if (targetIdx !== -1) {
      e.preventDefault();
      handleTileClick(targetIdx);
    }
  };

  return (
    <div className="min-h-screen bg-[#FAF8F5] text-[#1F2937] flex flex-col items-center justify-center px-4 py-8">
      <main className="w-full max-w-[420px] bg-white border border-[#E5E0D5] rounded-2xl shadow-sm p-6">
        <header className="text-center mb-6">
          <h1
            onPointerDown={startHoldTimer}
            onPointerUp={clearHoldTimer}
            onPointerCancel={clearHoldTimer}
            onPointerLeave={clearHoldTimer}
            onContextMenu={(e) => e.preventDefault()}
            className="text-2xl font-bold text-[#1B4332] select-none cursor-default tracking-tight py-1"
          >
            {t('puzzle.title')}
          </h1>
          <p className="text-sm text-[#4B5563] mt-1">{t('puzzle.subtitle')}</p>
        </header>

        <div className="flex items-center justify-between mb-4 px-1">
          <div className="inline-flex items-center gap-2 bg-[#F3EFE8] px-3.5 py-2 rounded-xl text-sm font-semibold text-[#1F2937]">
            <span>{t('puzzle.moves')}:</span>
            <span className="text-[#1B4332] tabular-nums">{moves}</span>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleRestart}
              className="min-h-12 px-3.5 rounded-xl border border-[#D1C9BA] bg-white hover:bg-[#F3EFE8] text-sm font-medium text-[#1F2937] inline-flex items-center gap-1.5 transition-colors cursor-pointer"
            >
              <RotateCcw className="w-4 h-4" aria-hidden="true" />
              <span>{t('puzzle.restart')}</span>
            </button>
            <button
              type="button"
              onClick={handleNewGame}
              className="min-h-12 px-3.5 rounded-xl bg-[#1B4332] hover:bg-[#2D6A4F] text-sm font-medium text-[#FAF8F5] inline-flex items-center gap-1.5 transition-colors cursor-pointer"
            >
              <Shuffle className="w-4 h-4" aria-hidden="true" />
              <span>{t('puzzle.newGame')}</span>
            </button>
          </div>
        </div>

        {solved && (
          <div
            role="status"
            className="mb-4 p-4 rounded-xl bg-[#E8F0EC] border border-[#2D6A4F]/30 text-[#1B4332] flex items-start gap-3"
          >
            <CheckCircle2 className="w-5 h-5 shrink-0 mt-0.5" aria-hidden="true" />
            <div>
              <p className="font-semibold text-sm">{t('puzzle.solvedTitle')}</p>
              <p className="text-sm mt-0.5">{t('puzzle.solvedMessage', { moves })}</p>
            </div>
          </div>
        )}

        <div
          role="grid"
          aria-label={t('puzzle.title')}
          tabIndex={0}
          onKeyDown={handleBoardKeyDown}
          className="grid grid-cols-4 gap-2.5 bg-[#E5E0D5] p-3 rounded-2xl aspect-square w-full"
        >
          {board.map((value, index) => {
            if (value === 0) {
              return (
                <div
                  key="empty"
                  role="gridcell"
                  aria-label={t('puzzle.emptyTile')}
                  className="rounded-xl bg-[#F3EFE8]/80"
                />
              );
            }

            const movable = !solved && canMoveTile(board, index);
            const isCorrectPos = value === index + 1;
            const justMoved = lastMovedTile === value;

            return (
              <button
                key={value}
                type="button"
                role="gridcell"
                aria-label={t('puzzle.tileLabel', { number: value })}
                onClick={() => handleTileClick(index)}
                disabled={!movable}
                className={`rounded-xl font-bold text-xl sm:text-2xl flex items-center justify-center transition-all duration-150 select-none min-h-12 ${
                  movable
                    ? 'cursor-pointer active:scale-95 shadow-sm'
                    : 'cursor-default'
                } ${
                  isCorrectPos
                    ? 'bg-[#1B4332] text-[#FAF8F5]'
                    : 'bg-[#FAF8F5] text-[#1F2937] border border-[#D1C9BA]'
                } ${justMoved ? 'ring-2 ring-[#D97706]/50' : ''}`}
              >
                {value}
              </button>
            );
          })}
        </div>
      </main>
    </div>
  );
}
