// Node's `assert`, as far as the compiler uses it.
export default function assert(value, message) {
  if (!value) throw new Error(message);
}
assert.ok = assert;
