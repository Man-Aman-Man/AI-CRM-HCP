import { createSlice } from "@reduxjs/toolkit";
import type { PayloadAction } from "@reduxjs/toolkit";
import type { InteractionForm } from "../types/interaction";

interface InteractionState {
  history: InteractionForm[];
  hcpName: string;
  interactionType: string;
  date: string;
  time: string;
  attendees: string;
  topicsDiscussed: string;
  materialsShared: string;
  samplesDistributed: string;
  sentiment: string;
  outcomes: string;
  followUpActions: string;
  followUpDate: string;
  aiSummary: string;
  suggestedAction: string;
}

const initialState: InteractionState = {
  history: [],

  hcpName: "",
  interactionType: "",
  date: "",
  time: "",
  attendees: "",
  topicsDiscussed: "",
  materialsShared: "",
  samplesDistributed: "",
  sentiment: "",
  outcomes: "",
  followUpActions: "",
  followUpDate: "",
  aiSummary: "",
  suggestedAction: "",
};

const interactionSlice = createSlice({
  name: "interaction",
  initialState,

  reducers: {
    updateForm(
      state,
      action: PayloadAction<
        Partial<InteractionForm>
      >
    ) {
      const currentState = {
        hcpName: state.hcpName,
        interactionType: state.interactionType,
        date: state.date,
        time: state.time,
        attendees: state.attendees,
        topicsDiscussed:
          state.topicsDiscussed,
        materialsShared:
          state.materialsShared,
        samplesDistributed:
          state.samplesDistributed,
        sentiment: state.sentiment,
        outcomes: state.outcomes,
        followUpActions:
          state.followUpActions,
        followUpDate:
          state.followUpDate,
        aiSummary: state.aiSummary,
        suggestedAction:
          state.suggestedAction,
      };

      state.history.push(currentState);

      Object.assign(
        state,
        action.payload
      );
    },

    undoLastChange(state) {
      const previous =
        state.history.pop();

      if (previous) {
        Object.assign(
          state,
          previous
        );
      }
    },

    clearForm() {
      return initialState;
    },
  },
});

export const {
  updateForm,
  undoLastChange,
  clearForm,
} = interactionSlice.actions;

export default interactionSlice.reducer;