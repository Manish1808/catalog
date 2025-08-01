const fs = require('fs');

const data = require('./input1.json');
//const data = require('./input.json');
const k = Number(data.keys.k);
let points = [];

function baseStrToBigInt(str, base) {
    let result = BigInt(0);
    const b = BigInt(base);

    for (let i = 0; i < str.length; i++) {
        const c = str[i].toLowerCase();
        let digit;

        if (c >= '0' && c <= '9') {
            digit = BigInt(c.charCodeAt(0) - '0'.charCodeAt(0));
        } else {
            digit = BigInt(c.charCodeAt(0) - 'a'.charCodeAt(0) + 10);
        }

        result = result * b + digit;
    }

    return result;
}

for (const key in data) {
    if (key === 'keys') continue;

    const x = BigInt(key);
    const base = Number(data[key].base);
    const yStr = data[key].value;
    const y = baseStrToBigInt(yStr, base);
    points.push({ x, y });
}

points.sort((a, b) => (a.x < b.x ? -1 : 1));
points = points.slice(0, k);

function lagrangeInterpolation(points) {
    let result = BigInt(0);

    for (let i = 0; i < points.length; i++) {
        let xi = points[i].x;
        let yi = points[i].y;
        let num = BigInt(1);
        let den = BigInt(1);

        for (let j = 0; j < points.length; j++) {
            if (i !== j) {
                let xj = points[j].x;
                num *= -xj;
                den *= (xi - xj);
            }
        }

        let term = yi * num;
        if (term % den !== BigInt(0)) {
            throw new Error("Non-integer division encountered");
        }
        term = term / den;
        result += term;
    }

    return result;
}

const secret = lagrangeInterpolation(points);
console.log("The secret c is:", secret.toString());
