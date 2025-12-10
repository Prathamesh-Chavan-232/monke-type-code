import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { UserPreferences } from "../types/game";

interface SettingsState extends UserPreferences {
	setSmoothCaret: (smooth: boolean) => void;
	setSyntaxHighlighting: (enabled: boolean) => void;
	setTheme: (theme: "dark" | "light") => void;
	toggleSmoothCaret: () => void;
	toggleSyntaxHighlighting: () => void;
	toggleTheme: () => void;
}

const defaultSettings: UserPreferences = {
	smoothCaret: false,
	syntaxHighlighting: true,
	theme: "dark",
};

export const useSettingsStore = create<SettingsState>()(
	persist(
		(set) => ({
			...defaultSettings,

			setSmoothCaret: (smooth: boolean) => {
				set({ smoothCaret: smooth });
			},

			setSyntaxHighlighting: (enabled: boolean) => {
				set({ syntaxHighlighting: enabled });
			},

			setTheme: (theme: "dark" | "light") => {
				set({ theme });
				if (typeof document !== "undefined") {
					document.documentElement.classList.toggle("dark", theme === "dark");
				}
			},

			toggleSmoothCaret: () => {
				set((state) => ({ smoothCaret: !state.smoothCaret }));
			},

			toggleSyntaxHighlighting: () => {
				set((state) => ({ syntaxHighlighting: !state.syntaxHighlighting }));
			},

			toggleTheme: () => {
				set((state) => {
					const newTheme = state.theme === "dark" ? "light" : "dark";
					if (typeof document !== "undefined") {
						document.documentElement.classList.toggle(
							"dark",
							newTheme === "dark"
						);
					}
					return { theme: newTheme };
				});
			},
		}),
		{
			name: "settings",
		}
	)
);
