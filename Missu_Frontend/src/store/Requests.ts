import {create} from "zustand";
import { User } from "../types";

interface RequestsState {
  pendingRequests: User[];
  setPendingRequest: (updater: User[] | ((prev: User[]) => User[])) => void;
  readCount:number;
  requestmarked:()=>void;
  AddPendingRequest: (updater: User[] | ((prev: User[]) => User[])) => void;
  glowingSender:number;
  setGlowingSender:(userid:number) => void;
  setReadCount:(data:number)=>void;
}
const useStore = create<RequestsState>((set) => ({
  glowingSender:-1,
  pendingRequests: [],
  readCount:0,
  setReadCount:(data)=>{
    set(()=>({
       readCount:data,
    }))
  },
  setGlowingSender: (userid) =>
    set(() => ({
      glowingSender: userid, // Correctly updates the state.
    })),
  AddPendingRequest: (updater) =>
    set((state) => ({
      pendingRequests:
        typeof updater === "function" ? updater(state.pendingRequests) : updater,
        readCount:state.readCount+1
    })),
  requestmarked:()=>{
   set((state)=>({
     readCount:state.readCount-state.readCount,
   }))
  },
  setPendingRequest: (updater) =>
    set((state) => ({
      pendingRequests:
        typeof updater === "function" ? updater(state.pendingRequests) : updater,
       // readCount:state.readCount+1
    })),
}));

export default useStore;
