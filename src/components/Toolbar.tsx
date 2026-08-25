import { useAppStore, ViewType, ToolType } from '../store';
import { BoxSelect, Eraser, Cuboid, PanelRight, Grid3x3, Rotate3D, Trash2 } from 'lucide-react';

const COLORS = [
  '#4ade80', // Green
  '#60a5fa', // Blue
  '#f87171', // Red
  '#facc15', // Yellow
  '#a78bfa', // Purple
  '#fb923c', // Orange
  '#a3e635', // Lime
  '#2dd4bf', // Teal
  '#94a3b8', // Slate
  '#f472b6', // Pink
  '#ffffff', // White
  '#1e293b', // Dark
];

export default function Toolbar() {
  const { tool, setTool, color, setColor, view, setView, clearVoxels, gridSize, setGridSize } = useAppStore();

  return (
    <div className="absolute top-4 left-1/2 -translate-x-1/2 bg-white/90 dark:bg-slate-800/90 backdrop-blur-md p-2 rounded-2xl shadow-xl flex gap-6 items-center border border-slate-200 dark:border-slate-700">
      
      {/* Tools */}
      <div className="flex gap-1 items-center bg-slate-100 dark:bg-slate-900 p-1 rounded-xl">
        <button
          onClick={() => setTool('add')}
          className={`p-2 rounded-lg transition-all ${tool === 'add' ? 'bg-white dark:bg-slate-700 shadow-sm text-indigo-600 dark:text-indigo-400' : 'text-slate-500 hover:text-slate-800 dark:hover:text-slate-300'}`}
          title="Afegir Cub"
        >
          <BoxSelect size={20} />
        </button>
        <button
          onClick={() => setTool('remove')}
          className={`p-2 rounded-lg transition-all ${tool === 'remove' ? 'bg-white dark:bg-slate-700 shadow-sm text-red-500' : 'text-slate-500 hover:text-slate-800 dark:hover:text-slate-300'}`}
          title="Esborrar Cub"
        >
          <Eraser size={20} />
        </button>
      </div>

      <div className="w-px h-8 bg-slate-200 dark:bg-slate-700" />

      {/* Colors */}
      <div className="flex gap-1.5 items-center">
        {COLORS.map((c) => (
          <button
            key={c}
            onClick={() => setColor(c)}
            className={`w-6 h-6 rounded-full transition-all border-2 ${color === c ? 'border-indigo-500 scale-110 shadow-md' : 'border-transparent hover:scale-105'}`}
            style={{ backgroundColor: c, boxShadow: c === '#ffffff' ? 'inset 0 0 0 1px #e2e8f0' : '' }}
            title={c}
          />
        ))}
      </div>

      <div className="w-px h-8 bg-slate-200 dark:bg-slate-700" />

      {/* Views */}
      <div className="flex gap-1 items-center bg-slate-100 dark:bg-slate-900 p-1 rounded-xl">
        <button
          onClick={() => setView('iso')}
          className={`p-2 rounded-lg transition-all text-xs font-semibold flex flex-col items-center gap-1 ${view === 'iso' ? 'bg-white dark:bg-slate-700 shadow-sm text-indigo-600 dark:text-indigo-400' : 'text-slate-500 hover:text-slate-800 dark:hover:text-slate-300'}`}
          title="Perspectiva Isomètrica"
        >
          <Rotate3D size={16} />
          <span>Iso</span>
        </button>
        <button
          onClick={() => setView('top')}
          className={`p-2 rounded-lg transition-all text-xs font-semibold flex flex-col items-center gap-1 ${view === 'top' ? 'bg-white dark:bg-slate-700 shadow-sm text-indigo-600 dark:text-indigo-400' : 'text-slate-500 hover:text-slate-800 dark:hover:text-slate-300'}`}
          title="Planta (Top)"
        >
          <Grid3x3 size={16} />
          <span>Plan</span>
        </button>
        <button
          onClick={() => setView('front')}
          className={`p-2 rounded-lg transition-all text-xs font-semibold flex flex-col items-center gap-1 ${view === 'front' ? 'bg-white dark:bg-slate-700 shadow-sm text-indigo-600 dark:text-indigo-400' : 'text-slate-500 hover:text-slate-800 dark:hover:text-slate-300'}`}
          title="Alçat (Front)"
        >
          <Cuboid size={16} />
          <span>Alçat</span>
        </button>
        <button
          onClick={() => setView('right')}
          className={`p-2 rounded-lg transition-all text-xs font-semibold flex flex-col items-center gap-1 ${view === 'right' ? 'bg-white dark:bg-slate-700 shadow-sm text-indigo-600 dark:text-indigo-400' : 'text-slate-500 hover:text-slate-800 dark:hover:text-slate-300'}`}
          title="Perfil (Right)"
        >
          <PanelRight size={16} />
          <span>Perfil</span>
        </button>
      </div>

      <div className="w-px h-8 bg-slate-200 dark:bg-slate-700" />

      {/* Grid Size & Clear */}
      <div className="flex gap-2 items-center">
         <select
          value={gridSize}
          onChange={(e) => setGridSize(Number(e.target.value))}
          className="text-sm bg-slate-100 dark:bg-slate-900 border-none rounded-lg p-2 outline-none text-slate-700 dark:text-slate-300 font-medium"
          title="Mida de la Retícula"
        >
          <option value={10}>10x10</option>
          <option value={20}>20x20</option>
          <option value={30}>30x30</option>
          <option value={50}>50x50</option>
        </select>
        
        <button
          onClick={clearVoxels}
          className="p-2 text-slate-400 hover:text-red-500 transition-colors rounded-lg hover:bg-red-50 dark:hover:bg-red-950/30"
          title="Esborrar tot"
        >
          <Trash2 size={20} />
        </button>
      </div>

    </div>
  );
}
