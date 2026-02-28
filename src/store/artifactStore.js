import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export const useArtifactStore = create(
  persist(
    (set, get) => ({
      artifacts: {},
      
      addArtifact: (step, artifact) => {
        set((state) => ({
          artifacts: {
            ...state.artifacts,
            [`rb_step_${step}_artifact`]: artifact
          }
        }));
      },
      
      hasArtifact: (step) => {
        const artifacts = get().artifacts;
        return !!artifacts[`rb_step_${step}_artifact`];
      },
      
      getArtifact: (step) => {
        const artifacts = get().artifacts;
        return artifacts[`rb_step_${step}_artifact`];
      },
      
      getAllArtifacts: () => {
        return get().artifacts;
      }
    }),
    {
      name: 'rb-artifacts-storage'
    }
  )
);
