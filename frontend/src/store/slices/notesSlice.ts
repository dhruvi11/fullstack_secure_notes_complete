import { createSlice, PayloadAction } from '@reduxjs/toolkit';

type Note = { id?: number; title: string; content: string; synced?: boolean; updatedAt?: string };

const slice = createSlice({
  name: 'notes',
  initialState: [] as Note[],
  reducers: {
    setNotes(_, action: PayloadAction<Note[]>) { return action.payload; },
    addNote(state, action: PayloadAction<Note>) { state.push(action.payload); },
    updateNote(state, action: PayloadAction<Note>) {
      const idx = state.findIndex(n => n.id === action.payload.id);
      if (idx >= 0) state[idx] = action.payload;
    },
    removeNote(state, action: PayloadAction<number>) {
      return state.filter(n => n.id !== action.payload);
    }
  }
});

export const { setNotes, addNote, updateNote, removeNote } = slice.actions;
export default slice.reducer;
