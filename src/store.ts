import { create } from 'zustand';

export type Voxel = {
  id: string;
  position: [number, number, number];
  color: string;
};

export type ViewType = 'iso' | 'top' | 'front' | 'right';
export type ToolType = 'add' | 'remove';

interface AppState {
  voxels: Record<string, Voxel>;
  tool: ToolType;
  color: string;
  view: ViewType;
  gridSize: number;
  addVoxel: (position: [number, number, number]) => void;
  removeVoxel: (id: string) => void;
  setTool: (tool: ToolType) => void;
  setColor: (color: string) => void;
  setView: (view: ViewType) => void;
  setGridSize: (size: number) => void;
  clearVoxels: () => void;
}

const DEFAULT_COLOR = '#4ade80';

export const useAppStore = create<AppState>((set, get) => ({
  voxels: {},
  tool: 'add',
  color: DEFAULT_COLOR,
  view: 'iso',
  gridSize: 20,
  
  addVoxel: (position) => {
    const { tool, color, voxels } = get();
    if (tool !== 'add') return;
    
    const id = position.join(',');
    // Don't add if already exists
    if (voxels[id]) return;
    
    set((state) => ({
      voxels: {
        ...state.voxels,
        [id]: { id, position, color },
      },
    }));
  },
  
  removeVoxel: (id) => {
    const { tool } = get();
    if (tool !== 'remove') return;
    
    set((state) => {
      const newVoxels = { ...state.voxels };
      delete newVoxels[id];
      return { voxels: newVoxels };
    });
  },
  
  setTool: (tool) => set({ tool }),
  setColor: (color) => set({ color }),
  setView: (view) => set({ view }),
  setGridSize: (gridSize) => set({ gridSize }),
  clearVoxels: () => set({ voxels: {} }),
}));
