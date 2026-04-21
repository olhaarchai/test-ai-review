'use client';

import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';
import { Project, ProjectFilters } from '@/types/project';
import { apiRequest } from '@/lib/api/client';

interface ProjectsState {
  list: Project[];
  currentProject: Project | null;
  filters: ProjectFilters;
  loading: boolean;
  error: string | null;
}

const initialState: ProjectsState = {
  list: [],
  currentProject: null,
  filters: { skills: [], keyword: '', availability: 'all' },
  loading: false,
  error: null,
};

export const fetchProjects = createAsyncThunk(
  'projects/fetchAll',
  async (_, { rejectWithValue }) => {
    try {
      return await apiRequest<Project[]>('/api/projects');
    } catch (err) {
      return rejectWithValue((err as Error).message);
    }
  }
);

export const fetchProjectById = createAsyncThunk(
  'projects/fetchById',
  async (id: string, { rejectWithValue }) => {
    try {
      return await apiRequest<Project>(`/api/projects/${id}`);
    } catch (err) {
      return rejectWithValue((err as Error).message);
    }
  }
);

const projectsSlice = createSlice({
  name: 'projects',
  initialState,
  reducers: {
    setFilters(state, action: PayloadAction<Partial<ProjectFilters>>) {
      state.filters = { ...state.filters, ...action.payload };
    },
    clearFilters(state) {
      state.filters = { skills: [], keyword: '', availability: 'all' };
    },
    clearCurrentProject(state) {
      state.currentProject = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchProjects.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchProjects.fulfilled, (state, action) => {
        state.loading = false;
        state.list = action.payload;
      })
      .addCase(fetchProjects.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })
      .addCase(fetchProjectById.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchProjectById.fulfilled, (state, action) => {
        state.loading = false;
        state.currentProject = action.payload;
      })
      .addCase(fetchProjectById.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      });
  },
});

export const { setFilters, clearFilters, clearCurrentProject } = projectsSlice.actions;
export default projectsSlice.reducer;

export const selectProjects = (state: { projects: ProjectsState }) => state.projects.list;
export const selectCurrentProject = (state: { projects: ProjectsState }) =>
  state.projects.currentProject;
export const selectProjectFilters = (state: { projects: ProjectsState }) => state.projects.filters;
export const selectProjectsLoading = (state: { projects: ProjectsState }) =>
  state.projects.loading;

export const selectFilteredProjects = (state: { projects: ProjectsState }) => {
  const { list, filters } = state.projects;
  return list.filter((p) => {
    const keywordMatch =
      !filters.keyword ||
      p.title.toLowerCase().includes(filters.keyword.toLowerCase()) ||
      p.description.toLowerCase().includes(filters.keyword.toLowerCase()) ||
      p.startupName.toLowerCase().includes(filters.keyword.toLowerCase());

    const skillMatch =
      filters.skills.length === 0 ||
      filters.skills.every((s) =>
        p.requiredSkills.map((rs) => rs.toLowerCase()).includes(s.toLowerCase())
      );

    const availabilityMatch =
      filters.availability === 'all' || p.status === filters.availability;

    return keywordMatch && skillMatch && availabilityMatch;
  });
};
