export function randomNumber(number) {
    return Math.floor(Math.random() * number);
}

export function loadJson(url, callback) {
    fetch(url)
        .then((response) => response.json())
        .then((data) => callback(data))
        .catch((error) => console.error("Error loading JSON:", error));
}