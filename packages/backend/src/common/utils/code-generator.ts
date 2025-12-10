import { randomInt } from 'crypto';

export function generateFourDigitCode(): number {
	// Generate a random number from 0 to 9999
	const code = randomInt(0, 10000);
	// Pad with leading zeros to ensure 4 digits
	return Number(code.toString().padStart(4, '0'));
}
