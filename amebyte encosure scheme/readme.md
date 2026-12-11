# Amebyte Encosure Scheme (EAS)

This encosure scheme swaps the nibbles in each byte and encodes non-printable characters with characters from CP437 in Unicode fashion.

This is to poke fun at americans writing dates as MM/DD/YYYY, which is absolute bullshit. DD/MM/YYYY is much better.
To give them credit though, I (with help on discord) wouldn't've come up with this encosure scheme if it wasn't for MM/DD/YYYY.

Bits in bytes are talked about as LSb to MSb.
This means that the 1's place bit is bit 0 and the 128's place bit is bit 7.
Byte sequences start with the MSb first.

- [Process of encosure](#process-of-encosure)
- [Conversion table](#conversion-table)
- [Escaping for markdown](#escaping-for-markdown)
- [Examples](#examples)

## Process of encosure

Each byte has 2 parts:
- 1st Nibble (bits 0-3)
- 2nd Nibble (bits 4-7)

To turn a byte into an EES character:
1. Swap the nibbles
2. Turn the character into the Unicode equivalent character of said character in CP437 (table below)
3. Escape for markdown

## Conversion table

> Note that bytes 0 and 255 here (marked `(EXCP)`) are not the same as in CP437.
> This is because NUL and NBSP are pretty unsafe it seems to me.

> Also note that you should normalize with the NFC form before decoding.

Byte to CP437 Unicode representation table: 

| Byte | Unicode | Character | Byte | Unicode | Character |
| ---- | ------- | --------- | ---- | ------- | --------- |
| 0    | 0x2400  | ␀ (EXCP)  | 128  | 0xC7    | Ç         |
| 1    | 0x263A  | ☺         | 129  | 0xFC    | ü         |
| 2    | 0x263B  | ☻         | 130  | 0xE9    | é         |
| 3    | 0x2665  | ♥         | 131  | 0xE2    | â         |
| 4    | 0x2666  | ♦         | 132  | 0xE4    | ä         |
| 5    | 0x2663  | ♣         | 133  | 0xE0    | à         |
| 6    | 0x2660  | ♠         | 134  | 0xE5    | å         |
| 7    | 0x2022  | •         | 135  | 0xE7    | ç         |
| 8    | 0x25D8  | ◘         | 136  | 0xEA    | ê         |
| 9    | 0x25CB  | ○         | 137  | 0xEB    | ë         |
| 10   | 0x25D9  | ◙         | 138  | 0xE8    | è         |
| 11   | 0x2642  | ♂         | 139  | 0xEF    | ï         |
| 12   | 0x2640  | ♀         | 140  | 0xEE    | î         |
| 13   | 0x266A  | ♪         | 141  | 0xEC    | ì         |
| 14   | 0x266B  | ♫         | 142  | 0xC4    | Ä         |
| 15   | 0x263C  | ☼         | 143  | 0xC5    | Å         |
| 16   | 0x25BA  | ►         | 144  | 0xC9    | É         |
| 17   | 0x25C4  | ◄         | 145  | 0xE6    | æ         |
| 18   | 0x2195  | ↕         | 146  | 0xC6    | Æ         |
| 19   | 0x203C  | ‼         | 147  | 0xF4    | ô         |
| 20   | 0xB6    | ¶         | 148  | 0xF6    | ö         |
| 21   | 0xA7    | §         | 149  | 0xF2    | ò         |
| 22   | 0x25AC  | ▬         | 150  | 0xFB    | û         |
| 23   | 0x21A8  | ↨         | 151  | 0xF9    | ù         |
| 24   | 0x2191  | ↑         | 152  | 0xFF    | ÿ         |
| 25   | 0x2193  | ↓         | 153  | 0xD6    | Ö         |
| 26   | 0x2192  | →         | 154  | 0xDC    | Ü         |
| 27   | 0x2190  | ←         | 155  | 0xA2    | ¢         |
| 28   | 0x221F  | ∟         | 156  | 0xA3    | £         |
| 29   | 0x2194  | ↔         | 157  | 0xA5    | ¥         |
| 30   | 0x25B2  | ▲         | 158  | 0x20A7  | ₧         |
| 31   | 0x25BC  | ▼         | 159  | 0x192   | ƒ         |
| 32   | 0x20    |   (Space) | 160  | 0xE1    | á         |
| 33   | 0x21    | ! (ASCII) | 161  | 0xED    | í         |
| 34   | 0x22    | " (ASCII) | 162  | 0xF3    | ó         |
| 35   | 0x23    | # (ASCII) | 163  | 0xFA    | ú         |
| 36   | 0x24    | $ (ASCII) | 164  | 0xF1    | ñ         |
| 37   | 0x25    | % (ASCII) | 165  | 0xD1    | Ñ         |
| 38   | 0x26    | & (ASCII) | 166  | 0xAA    | ª         |
| 39   | 0x27    | ' (ASCII) | 167  | 0xBA    | º         |
| 40   | 0x28    | ( (ASCII) | 168  | 0xBF    | ¿         |
| 41   | 0x29    | ) (ASCII) | 169  | 0x2310  | ⌐         |
| 42   | 0x2A    | * (ASCII) | 170  | 0xAC    | ¬         |
| 43   | 0x2B    | + (ASCII) | 171  | 0xBD    | ½         |
| 44   | 0x2C    | , (ASCII) | 172  | 0xBC    | ¼         |
| 45   | 0x2D    | - (ASCII) | 173  | 0xA1    | ¡         |
| 46   | 0x2E    | . (ASCII) | 174  | 0xAB    | «         |
| 47   | 0x2F    | / (ASCII) | 175  | 0xBB    | »         |
| 48   | 0x30    | 0 (ASCII) | 176  | 0x2591  | ░         |
| 49   | 0x31    | 1 (ASCII) | 177  | 0x2592  | ▒         |
| 50   | 0x32    | 2 (ASCII) | 178  | 0x2593  | ▓         |
| 51   | 0x33    | 3 (ASCII) | 179  | 0x2502  | │         |
| 52   | 0x34    | 4 (ASCII) | 180  | 0x2524  | ┤         |
| 53   | 0x35    | 5 (ASCII) | 181  | 0x2561  | ╡         |
| 54   | 0x36    | 6 (ASCII) | 182  | 0x2562  | ╢         |
| 55   | 0x37    | 7 (ASCII) | 183  | 0x2556  | ╖         |
| 56   | 0x38    | 8 (ASCII) | 184  | 0x2555  | ╕         |
| 57   | 0x39    | 9 (ASCII) | 185  | 0x2563  | ╣         |
| 58   | 0x3A    | : (ASCII) | 186  | 0x2551  | ║         |
| 59   | 0x3B    | ; (ASCII) | 187  | 0x2557  | ╗         |
| 60   | 0x3C    | < (ASCII) | 188  | 0x255D  | ╝         |
| 61   | 0x3D    | = (ASCII) | 189  | 0x255C  | ╜         |
| 62   | 0x3E    | > (ASCII) | 190  | 0x255B  | ╛         |
| 63   | 0x3F    | ? (ASCII) | 191  | 0x2510  | ┐         |
| 64   | 0x40    | @ (ASCII) | 192  | 0x2514  | └         |
| 65   | 0x41    | A (ASCII) | 193  | 0x2534  | ┴         |
| 66   | 0x42    | B (ASCII) | 194  | 0x252C  | ┬         |
| 67   | 0x43    | C (ASCII) | 195  | 0x251C  | ├         |
| 68   | 0x44    | D (ASCII) | 196  | 0x2500  | ─         |
| 69   | 0x45    | E (ASCII) | 197  | 0x253C  | ┼         |
| 70   | 0x46    | F (ASCII) | 198  | 0x255E  | ╞         |
| 71   | 0x47    | G (ASCII) | 199  | 0x255F  | ╟         |
| 72   | 0x48    | H (ASCII) | 200  | 0x255A  | ╚         |
| 73   | 0x49    | I (ASCII) | 201  | 0x2554  | ╔         |
| 74   | 0x4A    | J (ASCII) | 202  | 0x2569  | ╩         |
| 75   | 0x4B    | K (ASCII) | 203  | 0x2566  | ╦         |
| 76   | 0x4C    | L (ASCII) | 204  | 0x2560  | ╠         |
| 77   | 0x4D    | M (ASCII) | 205  | 0x2550  | ═         |
| 78   | 0x4E    | N (ASCII) | 206  | 0x256C  | ╬         |
| 79   | 0x4F    | O (ASCII) | 207  | 0x2567  | ╧         |
| 80   | 0x50    | P (ASCII) | 208  | 0x2568  | ╨         |
| 81   | 0x51    | Q (ASCII) | 209  | 0x2564  | ╤         |
| 82   | 0x52    | R (ASCII) | 210  | 0x2565  | ╥         |
| 83   | 0x53    | S (ASCII) | 211  | 0x2559  | ╙         |
| 84   | 0x54    | T (ASCII) | 212  | 0x2558  | ╘         |
| 85   | 0x55    | U (ASCII) | 213  | 0x2552  | ╒         |
| 86   | 0x56    | V (ASCII) | 214  | 0x2553  | ╓         |
| 87   | 0x57    | W (ASCII) | 215  | 0x256B  | ╫         |
| 88   | 0x58    | X (ASCII) | 216  | 0x256A  | ╪         |
| 89   | 0x59    | Y (ASCII) | 217  | 0x2518  | ┘         |
| 90   | 0x5A    | Z (ASCII) | 218  | 0x250C  | ┌         |
| 91   | 0x5B    | [ (ASCII) | 219  | 0x2588  | █         |
| 92   | 0x5C    | \\ (ASCII)| 220  | 0x2584  | ▄         |
| 93   | 0x5D    | ] (ASCII) | 221  | 0x258C  | ▌         |
| 94   | 0x5E    | ^ (ASCII) | 222  | 0x2590  | ▐         |
| 95   | 0x5F    | _ (ASCII) | 223  | 0x2580  | ▀         |
| 96   | 0x60    | \` (ASCII)| 224  | 0x3B1   | α         |
| 97   | 0x61    | a (ASCII) | 225  | 0xDF    | ß         |
| 98   | 0x62    | b (ASCII) | 226  | 0x393   | Γ         |
| 99   | 0x63    | c (ASCII) | 227  | 0x3C0   | π         |
| 100  | 0x64    | d (ASCII) | 228  | 0x3A3   | Σ         |
| 101  | 0x65    | e (ASCII) | 229  | 0x3C3   | σ         |
| 102  | 0x66    | f (ASCII) | 230  | 0xB5    | µ         |
| 103  | 0x67    | g (ASCII) | 231  | 0x3C4   | τ         |
| 104  | 0x68    | h (ASCII) | 232  | 0x3A6   | Φ         |
| 105  | 0x69    | i (ASCII) | 233  | 0x398   | Θ         |
| 106  | 0x6A    | j (ASCII) | 234  | 0x3A9   | Ω         |
| 107  | 0x6B    | k (ASCII) | 235  | 0x3B4   | δ         |
| 108  | 0x6C    | l (ASCII) | 236  | 0x221E  | ∞         |
| 109  | 0x6D    | m (ASCII) | 237  | 0x3C6   | φ         |
| 110  | 0x6E    | n (ASCII) | 238  | 0x3B5   | ε         |
| 111  | 0x6F    | o (ASCII) | 239  | 0x2229  | ∩         |
| 112  | 0x70    | p (ASCII) | 240  | 0x2261  | ≡         |
| 113  | 0x71    | q (ASCII) | 241  | 0xB1    | ±         |
| 114  | 0x72    | r (ASCII) | 242  | 0x2265  | ≥         |
| 115  | 0x73    | s (ASCII) | 243  | 0x2264  | ≤         |
| 116  | 0x74    | t (ASCII) | 244  | 0x2320  | ⌠         |
| 117  | 0x75    | u (ASCII) | 245  | 0x2321  | ⌡         |
| 118  | 0x76    | v (ASCII) | 246  | 0xF7    | ÷         |
| 119  | 0x77    | w (ASCII) | 247  | 0x2248  | ≈         |
| 120  | 0x78    | x (ASCII) | 248  | 0xB0    | °         |
| 121  | 0x79    | y (ASCII) | 249  | 0x2219  | ∙         |
| 122  | 0x7A    | z (ASCII) | 250  | 0xB7    | ·         |
| 123  | 0x7B    | { (ASCII) | 251  | 0x221A  | √         |
| 124  | 0x7C    | \| (ASCII)| 252  | 0x207F  | ⁿ         |
| 125  | 0x7D    | } (ASCII) | 253  | 0xB2    | ²         |
| 126  | 0x7E    | ~ (ASCII) | 254  | 0x25A0  | ■         |
| 127  | 0x2302  | ⌂         | 255  | 0x237D  | ⍽ (EXCP)  |

For example, to turn `A` into EAS:
1. Turn it into binary: `01000001`
2. Split it into 2 nibbles and swap them: `0100 0001` -> `0001 0100` (`20`)
3. Find it in the table: `20` -> `¶`

## Escaping for markdown

Those characters are escaped by adding a backslash in front: `\`, `*`, `#`, `_`, `\``, `[`, `]`, `-`, `+`, `.`, `>`

Consecutive spaces are escaped by adding a backslash before them (not the first one).

Unlike some other schemes, this scheme's escaping is symmetrical, meaning it has to be checked even when decoding. The decoder unescapes if escaping is turned on.

## Examples

### Hello, world!
```
H: ä
e: V
l: ╞
l: ╞
o: ÷
,: ┬
 : ☻
w: w
o: ÷
r: '
l: ╞
d: F
!: ↕
```
- Same in EEAS.

The characters present at the start of every row aren't present in actual encoded data.

Newlines aren't present in actual EES code.
