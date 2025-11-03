import { createSlice, PayloadAction } from '@reduxjs/toolkit';

interface LocationCoordinates {
  latitude: number;
  longitude: number;
}

interface LocationState {
  currentLocation: LocationCoordinates | null;
  permissionGranted: boolean;
  isTracking: boolean;
  lastUpdate: Date | null;
  error: string | null;
  accuracy: number | null;
  heading: number | null;
  speed: number | null;
}

const initialState: LocationState = {
  currentLocation: null,
  permissionGranted: false,
  isTracking: false,
  lastUpdate: null,
  error: null,
  accuracy: null,
  heading: null,
  speed: null,
};

const locationSlice = createSlice({
  name: 'location',
  initialState,
  reducers: {
    updateLocation: (state, action: PayloadAction<{
      latitude: number;
      longitude: number;
      accuracy?: number;
      heading?: number;
      speed?: number;
    }>) => {
      state.currentLocation = {
        latitude: action.payload.latitude,
        longitude: action.payload.longitude,
      };
      state.accuracy = action.payload.accuracy || null;
      state.heading = action.payload.heading || null;
      state.speed = action.payload.speed || null;
      state.lastUpdate = new Date();
      state.error = null;
    },
    setPermissionGranted: (state, action: PayloadAction<boolean>) => {
      state.permissionGranted = action.payload;
      if (!action.payload) {
        state.currentLocation = null;
        state.isTracking = false;
      }
    },
    startTracking: (state) => {
      state.isTracking = true;
      state.error = null;
    },
    stopTracking: (state) => {
      state.isTracking = false;
    },
    setLocationError: (state, action: PayloadAction<string>) => {
      state.error = action.payload;
      state.isTracking = false;
    },
    clearLocationError: (state) => {
      state.error = null;
    },
    clearLocation: (state) => {
      state.currentLocation = null;
      state.lastUpdate = null;
      state.accuracy = null;
      state.heading = null;
      state.speed = null;
    },
  },
});

export const {
  updateLocation,
  setPermissionGranted,
  startTracking,
  stopTracking,
  setLocationError,
  clearLocationError,
  clearLocation,
} = locationSlice.actions;

export default locationSlice.reducer;
