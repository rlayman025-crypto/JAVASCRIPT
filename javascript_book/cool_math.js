function randomPointOnCircle(radius) {
    let angle = Math.random() * 2 * Math.PI;
    return {x: radius * Math.cos(angle),
            y: radius * Math.sin(angle)};
}
console.log(randomPointOnCircle(2));
// → {x: 0.3667, y: 1.966}


// The previous example used Math.random. This is a function that returns a new pseudorandom number between 0 (inclusive) and 1 (exclusive) every time you call it:
console.log(Math.random());
// → 0.36993729369714856
console.log(Math.random());
// → 0.727367032552138
console.log(Math.random());
// → 0.40180766698904335

// you can look up cool methods of the object math , on  page 125 of the book eloquent javascript
