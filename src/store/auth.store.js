import { create } from "zustand";

const states = {
	isAuthenticated: false,
};

const actions = (set) => ({
	login: () => set({ isAuthenticated: true }),
	logout: () => set({ isAuthenticated: false})
});

const config = (set) => ({
	...states,
	...actions(set)
});

const callback = (set) => (config(set));

export const useAuthStore = create(callback);