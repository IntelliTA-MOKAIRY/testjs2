// Use the global test('name', fn) helper. Throw to fail.
// const { add } = require("./main");

test("example", () => {
    // if (add(2, 2) !== 4) throw new Error("expected 4");
    if (2 + 2 !== 4) throw new Error("expected 4");
});
