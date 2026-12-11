// Written by TadaHrd.
// If this doesn't work blame him.

function escaped_amebyte_encode(input, sep) {
    return amebyte_encode(input, sep, true);
}

function amebyte_encode(input, _sep, escape = false) {
    let data;
    if (typeof input == "string")
        data = textEncoder.encode(input);
    else
        data = input;

    let ret = "";
    for (let val of data) {
        let nibble0 = (val >> 0) & 0b1111;
        let nibble1 = (val >> 4) & 0b1111;

        let v = (nibble0 << 4) + nibble1;

        ret += chr(CP437Lookup[v]);
    }

    if (escape) {
        ret = ret
          .replace(/[\\*#_`[\]\-+.>~]/g, "\\$&") // escape \*#_`[]-+.>
          .replace(/(?<=\s)\s/g, "\\ "); // escape consecutive spaces (ignoring the first space)
    }

    return ret;
}

function escaped_amebyte_decode(text, return_string) {
    return amebyte_decode(text, return_string, true);
}

function amebyte_decode(text, return_string, escaped = false) {
    if (escaped) {
        text = text.replace(/\\([\\*#_`[\]\-+.>~ ])/g, "$1");
    }

    let ret = [];

    // important to normalize, NFC is default
    for (let char of text.normalize()) {
        let v = CP437LookupReverse[ord(char)];

        let nibble0 = (v >> 0) & 0b1111;
        let nibble1 = (v >> 4) & 0b1111;

        let val = (nibble0 << 4) + nibble1;

        ret.push(val);
    }

    if (return_string)
        return textDecoder.decode(new Uint8Array(ret));

    return ret;
}

if (window.encosureSchemes instanceof Set)
    window.encosureSchemes.add("EAS")
