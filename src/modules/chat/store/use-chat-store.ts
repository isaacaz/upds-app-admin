//import { persist, createJSONStorage } from "zustand/middleware";
import { StateCreator, create } from "zustand";
import { ChatUserType } from "../data/schema";

type State = {
  selectedUser?: ChatUserType;
};

type Actions = {
  changeSelectedUser: (user: ChatUserType) => void;
};

const initialStore = {
  selectedUser: undefined,
};

const storeData: StateCreator<State & Actions> = (set) => ({
  ...initialStore,
  changeSelectedUser: (selectedUser) => set({ selectedUser }),
});

export const useChatStore = create(storeData);
