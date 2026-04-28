import { createSlice } from "@reduxjs/toolkit";
import {
  _CREATE_FARMEELY_GROUP,
  _GET_FARMEELY_GROUP_DETAILS,
  _GET_FARMEELY_GROUPS,
  _GET_FARMEELY_GROUPS_ENUM,
  _UPDATE_FARMEELY_GROUP_STATUS,
} from "./groupAction";

const initialState = {
  groupData: null,
  allGroups: null,
  createProductData: null,
  singleGroup: null,
  updateGroup: null,
  updateGroupLoading: null,
  createGroupLoading: null,
  farmeelyEnum: null,
  groupId: null,
  singleGroupLoading: null,
  loading: null,
  error: null,
};

const farmeelyGroupSlice = createSlice({
  name: "group",
  initialState,
  reducers: {
    setGroupId: (state, { payload }) => {
      state.groupId = payload;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(_GET_FARMEELY_GROUPS.fulfilled, (state, { payload }) => {
        state.allGroups = payload;
        state.loading = false;
        state.error = null;
      })
      .addCase(_GET_FARMEELY_GROUPS.pending, (state) => {
        state.loading = true;
      })
      .addCase(_GET_FARMEELY_GROUPS.rejected, (state, { payload }) => {
        state.loading = false;
        state.error = payload;
      })
      .addCase(_GET_FARMEELY_GROUP_DETAILS.fulfilled, (state, { payload }) => {
        state.singleGroup = payload;
        state.singleGroupLoading = false;
        state.error = null;
      })
      .addCase(_GET_FARMEELY_GROUP_DETAILS.pending, (state) => {
        state.singleGroupLoading = true;
      })
      .addCase(_GET_FARMEELY_GROUP_DETAILS.rejected, (state, { payload }) => {
        state.singleGroupLoading = false;
        state.error = payload;
      })
      .addCase(_GET_FARMEELY_GROUPS_ENUM.fulfilled, (state, { payload }) => {
        state.farmeelyEnum = payload;
        state.loading = false;
        state.error = null;
      })
      .addCase(_GET_FARMEELY_GROUPS_ENUM.pending, (state) => {
        state.loading = true;
      })
      .addCase(_GET_FARMEELY_GROUPS_ENUM.rejected, (state, { payload }) => {
        state.loading = false;
        state.error = payload;
      })
      .addCase(
        _UPDATE_FARMEELY_GROUP_STATUS.fulfilled,
        (state, { payload }) => {
          state.updateGroup = payload;
          state.updateGroupLoading = false;
          state.error = null;
        },
      )
      .addCase(_UPDATE_FARMEELY_GROUP_STATUS.pending, (state) => {
        state.updateGroupLoading = true;
      })
      .addCase(_UPDATE_FARMEELY_GROUP_STATUS.rejected, (state, { payload }) => {
        state.updateGroupLoading = false;
        state.error = payload;
      })
      .addCase(_CREATE_FARMEELY_GROUP.fulfilled, (state, { payload }) => {
        state.createProductData = payload;
        state.createGroupLoading = false;
        state.error = null;
      })
      .addCase(_CREATE_FARMEELY_GROUP.pending, (state) => {
        state.createGroupLoading = true;
      })
      .addCase(_CREATE_FARMEELY_GROUP.rejected, (state, { payload }) => {
        state.createGroupLoading = false;
        state.error = payload;
      });
  },
});

const { actions, reducer } = farmeelyGroupSlice;

export const { setGroupId } = actions;
export default reducer;
