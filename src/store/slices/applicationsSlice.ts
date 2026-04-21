'use client';

import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { Application } from '@/types/application';
import { apiRequest } from '@/lib/api/client';

interface ApplicationsState {
  myApplications: Application[];
  loading: boolean;
  error: string | null;
}

const initialState: ApplicationsState = {
  myApplications: [],
  loading: false,
  error: null,
};

export const fetchMyApplications = createAsyncThunk(
  'applications/fetchMine',
  async (_, { getState, rejectWithValue }) => {
    const state = getState() as { auth: { token: string | null } };
    try {
      return await apiRequest<Application[]>('/api/applications', {
        token: state.auth.token ?? undefined,
      });
    } catch (err) {
      return rejectWithValue((err as Error).message);
    }
  }
);

export const submitApplication = createAsyncThunk(
  'applications/submit',
  async (
    payload: { projectId: string; positionId: string },
    { getState, rejectWithValue }
  ) => {
    const state = getState() as { auth: { token: string | null } };
    try {
      return await apiRequest<Application>('/api/applications', {
        method: 'POST',
        body: JSON.stringify(payload),
        token: state.auth.token ?? undefined,
      });
    } catch (err) {
      return rejectWithValue((err as Error).message);
    }
  }
);

const applicationsSlice = createSlice({
  name: 'applications',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchMyApplications.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchMyApplications.fulfilled, (state, action) => {
        state.loading = false;
        state.myApplications = action.payload;
      })
      .addCase(fetchMyApplications.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })
      .addCase(submitApplication.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(submitApplication.fulfilled, (state, action) => {
        state.loading = false;
        state.myApplications = [...state.myApplications, action.payload];
      })
      .addCase(submitApplication.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      });
  },
});

export default applicationsSlice.reducer;

export const selectMyApplications = (state: { applications: ApplicationsState }) =>
  state.applications.myApplications;
export const selectApplicationsLoading = (state: { applications: ApplicationsState }) =>
  state.applications.loading;
export const selectApplicationById = (id: string) => (state: { applications: ApplicationsState }) =>
  state.applications.myApplications.find((a) => a.id === id);
