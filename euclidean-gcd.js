function gcd(a, b) {
	a = Math.abs(a);
	b = Math.abs(b);

	while (b !== 0) {
		const remainder = a % b;
		a = b;
		b = remainder;
	}

	return a;
}

// Demo
console.log("gcd(48, 18) =", gcd(48, 18));
console.log("gcd(56, 98) =", gcd(56, 98));
console.log("gcd(-270, 192) =", gcd(-270, 192));
