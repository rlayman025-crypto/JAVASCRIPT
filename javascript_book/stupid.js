function test(label, body) {
	if (!body()) console.log(`Failed: ${label}`);
}
test("convert Latin text to uppercase", () => {
	return "hello".toUpperCase() == "HELLO";
});
test("convert Greek text to uppercase", () => {
	return "Χαίρετε".toUpperCase() == "ΧΑΊΡΕΤΕ";
});

function numberToString(n, base = 10) {
  let result = "", sign = "";

  if (n < 0) {
    sign = "-";
    n = -n;
  }

  do {
    result = String(n % base) + result;
    n = Math.floor(n / base);
  } while (n > 0);

  return sign + result;
}

//(10,2)
// result = 0
// 
console.log(numberToString(10,2))