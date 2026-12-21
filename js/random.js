export function randomInt(min, max) {
    return min + Math.floor(Math.random() * (max - min + 1));
}

export function pickOne(items) {
    return items[randomInt(0, items.length - 1)];
}

// A new array with the same items in random order.
export function shuffle(items) {
    const result = items.slice();
    for (let i = result.length - 1; i > 0; i--) {
        const j = randomInt(0, i);
        const temp = result[i];
        result[i] = result[j];
        result[j] = temp;
    }
    return result;
}
