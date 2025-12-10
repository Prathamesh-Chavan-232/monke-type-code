// src/hooks/useCustomHooks.ts
import { useRef, useCallback } from "react";

export const useFocusRef = <T extends HTMLElement>(): [
	(node: T) => void,
	() => void
] => {
	const ref = useRef<T | null>(null);

	const setRef = useCallback((node: T) => {
		ref.current = node;
	}, []);

	const triggerFocus = useCallback(() => {
		ref.current?.focus();
	}, []);

	return [setRef, triggerFocus];
};
