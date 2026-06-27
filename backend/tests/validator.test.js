const { isValidEdge, parseEdge, classifyEntries } = require('../src/utils/validator');

describe('Validator — isValidEdge', () => {
  test('accepts standard edge "A->B"', () => {
    expect(isValidEdge('A->B')).toBe(true);
  });

  test('accepts edge with surrounding whitespace', () => {
    expect(isValidEdge('  A->B  ')).toBe(true);
  });

  test('rejects plain word "hello"', () => {
    expect(isValidEdge('hello')).toBe(false);
  });

  test('rejects numeric nodes "1->2"', () => {
    expect(isValidEdge('1->2')).toBe(false);
  });

  test('rejects multi-character parent "AB->C"', () => {
    expect(isValidEdge('AB->C')).toBe(false);
  });

  test('rejects wrong separator "A-B"', () => {
    expect(isValidEdge('A-B')).toBe(false);
  });

  test('rejects missing child "A->"', () => {
    expect(isValidEdge('A->')).toBe(false);
  });

  test('rejects self-loop "A->A"', () => {
    expect(isValidEdge('A->A')).toBe(false);
  });

  test('rejects empty string', () => {
    expect(isValidEdge('')).toBe(false);
  });

  test('rejects lowercase letters "a->b"', () => {
    expect(isValidEdge('a->b')).toBe(false);
  });

  test('rejects non-string input', () => {
    expect(isValidEdge(123)).toBe(false);
    expect(isValidEdge(null)).toBe(false);
  });

  test('rejects missing parent "->B"', () => {
    expect(isValidEdge('->B')).toBe(false);
  });
});

describe('Validator — parseEdge', () => {
  test('parses valid edge into structured object', () => {
    const result = parseEdge('A->B');
    expect(result).toEqual({ parent: 'A', child: 'B', raw: 'A->B' });
  });

  test('trims whitespace before parsing', () => {
    const result = parseEdge('  C->D  ');
    expect(result).toEqual({ parent: 'C', child: 'D', raw: 'C->D' });
  });

  test('returns null for invalid input', () => {
    expect(parseEdge('hello')).toBeNull();
    expect(parseEdge('A->A')).toBeNull();
    expect(parseEdge('')).toBeNull();
  });
});

describe('Validator — classifyEntries', () => {
  test('separates valid edges from invalid entries', () => {
    const data = ['A->B', 'hello', '1->2', 'C->D', 'A->'];
    const { validEdges, invalidEntries } = classifyEntries(data);

    expect(validEdges).toHaveLength(2);
    expect(validEdges[0]).toEqual({ parent: 'A', child: 'B', raw: 'A->B' });
    expect(invalidEntries).toEqual(['hello', '1->2', 'A->']);
  });

  test('handles all-valid input', () => {
    const { validEdges, invalidEntries } = classifyEntries(['A->B', 'C->D']);
    expect(validEdges).toHaveLength(2);
    expect(invalidEntries).toHaveLength(0);
  });

  test('handles all-invalid input', () => {
    const { validEdges, invalidEntries } = classifyEntries(['hello', '123']);
    expect(validEdges).toHaveLength(0);
    expect(invalidEntries).toHaveLength(2);
  });

  test('handles empty array', () => {
    const { validEdges, invalidEntries } = classifyEntries([]);
    expect(validEdges).toHaveLength(0);
    expect(invalidEntries).toHaveLength(0);
  });
});
