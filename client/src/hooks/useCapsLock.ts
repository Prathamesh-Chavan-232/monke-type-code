import { useState, useEffect } from "react";

export const useCapsLock = (): boolean => {
	const [capsLockActive, setCapsLockActive] = useState(false);

	useEffect(() => {
		const handleKeyPress = (event: KeyboardEvent) => {
			if (event.getModifierState) {
				setCapsLockActive(event.getModifierState("CapsLock"));
			}
		};

		window.addEventListener("keydown", handleKeyPress);
		window.addEventListener("keyup", handleKeyPress);

		return () => {
			window.removeEventListener("keydown", handleKeyPress);
			window.removeEventListener("keyup", handleKeyPress);
		};
	}, []);

	return capsLockActive;
};
