export interface KeyStroke {
	key: string;
	timestamp: number;
	index: number;
	correct: boolean;
}

export interface GameResult {
	id: string;
	timeMS: number;
	cpm: number;
	wpm: number;
	mistakes: number;
	accuracy: number;
	createdAt: Date;
}

export interface CodeChallenge {
	id: string;
	content: string;
	language: string;
	path: string;
	projectName?: string;
	projectUrl?: string;
}

export type GameStatus = "idle" | "playing" | "completed";

export interface UserPreferences {
	smoothCaret: boolean;
	syntaxHighlighting: boolean;
	theme: "dark" | "light";
}
