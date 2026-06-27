const { buildNestedTree, computeDepth, constructTreeObject } = require('../src/services/treeBuilder');

describe('Tree Builder — buildNestedTree', () => {
  test('builds nested tree for linear chain A->B->C', () => {
    const adj = new Map([
      ['A', ['B']],
      ['B', ['C']],
    ]);

    const tree = buildNestedTree('A', adj);
    expect(tree).toEqual({ B: { C: {} } });
  });

  test('builds nested tree with branching', () => {
    const adj = new Map([
      ['A', ['B', 'C']],
      ['B', ['D']],
    ]);

    const tree = buildNestedTree('A', adj);
    expect(tree).toEqual({
      B: { D: {} },
      C: {},
    });
  });

  test('sorts children lexicographically', () => {
    const adj = new Map([
      ['A', ['C', 'B']],
    ]);

    const tree = buildNestedTree('A', adj);
    const keys = Object.keys(tree);
    expect(keys).toEqual(['B', 'C']);
  });

  test('handles leaf node (no children)', () => {
    const adj = new Map();
    const tree = buildNestedTree('A', adj);
    expect(tree).toEqual({});
  });
});

describe('Tree Builder — computeDepth', () => {
  test('depth of single node is 1', () => {
    const adj = new Map();
    expect(computeDepth('A', adj)).toBe(1);
  });

  test('depth of A->B->C is 3', () => {
    const adj = new Map([
      ['A', ['B']],
      ['B', ['C']],
    ]);
    expect(computeDepth('A', adj)).toBe(3);
  });

  test('depth of branching tree uses longest path', () => {
    const adj = new Map([
      ['A', ['B', 'C']],
      ['B', ['D']],
      ['C', ['E']],
      ['E', ['F']],
    ]);
    // Longest: A -> C -> E -> F = 4
    expect(computeDepth('A', adj)).toBe(4);
  });
});

describe('Tree Builder — constructTreeObject', () => {
  test('wraps nested tree with root key', () => {
    const adj = new Map([
      ['A', ['B']],
    ]);

    const result = constructTreeObject('A', adj);
    expect(result).toEqual({ A: { B: {} } });
  });
});
