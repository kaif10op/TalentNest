import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { Job } from '@/lib/supabase';

interface SavedJobsState {
  savedJobs: Job[];
  addJob: (job: Job) => void;
  removeJob: (jobId: string) => void;
  isSaved: (jobId: string) => boolean;
}

export const useSavedJobs = create<SavedJobsState>()(
  persist(
    (set, get) => ({
      savedJobs: [],
      addJob: (job) => {
        const current = get().savedJobs;
        if (!current.find((j) => j.id === job.id)) {
          set({ savedJobs: [...current, job] });
        }
      },
      removeJob: (jobId) => {
        set({ savedJobs: get().savedJobs.filter((j) => j.id !== jobId) });
      },
      isSaved: (jobId) => {
        return get().savedJobs.some((j) => j.id === jobId);
      },
    }),
    {
      name: 'talentnest-saved-jobs',
    }
  )
);
