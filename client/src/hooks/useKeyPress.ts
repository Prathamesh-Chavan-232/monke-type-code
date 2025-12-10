import { useEffect } from "react";

export const useKeyPress = (
	targetKey: string,
	onKeyPress: () => void,
	enabled = true
): void => {
	useEffect(() => {
		if (!enabled) return;

		const handleKeyPress = (event: KeyboardEvent) => {
			if (event.key === targetKey) {
				event.preventDefault();
				onKeyPress();
			}
		};

		window.addEventListener("keydown", handleKeyPress);
		return () => {
			window.removeEventListener("keydown", handleKeyPress);
		};
	}, [targetKey, onKeyPress, enabled]);
};
