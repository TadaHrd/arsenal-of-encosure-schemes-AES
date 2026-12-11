# Utility scripts

## Test scheme
```js
for (let i = 0; i <= 255; i++) {
  try {
		let encoded = SCHEME_encode([i]);
		let decoded = SCHEME_decode(encoded);
    if (decoded != i) {
			console.warn(`MISTAKE at ${i}, got ${JSON.stringify(decoded)} (encoded is \`${encoded}\`)`);
    } else {
			console.info(`SUCCESS at ${i} (encoded is \`${encoded}\`)`)
    }
  } catch (e) {
    console.warn(`ERROR at ${i}: ${e}`)
  }
}
```

## Doc table gen for EES
```js
s = "";
for (let i = 0; i <= 127; i += 1) {
	let is_ascii = (n) => (n >= 32 && n <= 126);
	s += "| ";
	s += i.toString().padEnd(4);
	s += " | ";
	s += "0x" + CP437Lookup[i].toString(16).padEnd(5).toUpperCase();
	s += " | ";
	s += (chr(CP437Lookup[i]) + (is_ascii(i) ? " (ASCII)" : "")).padEnd(9);
	s += " | ";
	s += (i + 128).toString().padEnd(4);
	s += " | ";
	s += "0x" + CP437Lookup[i + 128].toString(16).padEnd(5).toUpperCase();
	s += " | ";
	s += chr(CP437Lookup[i + 128]).padEnd(9);
	s += " |\n";
}
```
