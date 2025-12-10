// src/utils/helpers.ts
export const cpmToWPM = (cpm: number): number => {
	return Math.floor(cpm / 5);
};

export const calculateCPM = (correctChars: number, timeMS: number): number => {
	if (timeMS === 0) return 0;
	return Math.floor((correctChars / timeMS) * 60000);
};

export const calculateWPM = (correctChars: number, timeMS: number): number => {
	const cpm = calculateCPM(correctChars, timeMS);
	return cpmToWPM(cpm);
};

export const calculateAccuracy = (
	correctChars: number,
	totalChars: number
): number => {
	if (totalChars === 0) return 100;
	return Math.floor((correctChars / totalChars) * 100);
};

export const toHumanReadableTime = (seconds: number): string => {
	const mins = Math.floor(seconds / 60);
	const secs = seconds % 60;
	return `${mins.toString().padStart(2, "0")}:${secs
		.toString()
		.padStart(2, "0")}`;
};

export const formatNumber = (num: number): string => {
	return num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
};

export const cn = (
	...classes: (string | boolean | undefined | null)[]
): string => {
	return classes.filter(Boolean).join(" ");
};
