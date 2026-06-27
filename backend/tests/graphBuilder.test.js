const { buildGraph } = require('../src/services/graphBuilder');

describe('Graph Builder', () => {
  test('builds a single tree with one root', () => {
    const edges = [
      { parent: 'A', child: 'B', raw: 'A->B' },
      { parent: 'A', child: 'C', raw: 'A->C' },
    ];

    const { classified } = buildGraph(edges);

    expect(classified).toHaveLength(1);
    expect(classified[0].root).toBe('A');
    expect(classified[0].isCycle).toBe(false);
  });

  test('detects multiple disconnected trees', () => {
    const edges = [
      { parent: 'A', child: 'B', raw: 'A->B' },
      { parent: 'X', child: 'Y', raw: 'X->Y' },
    ];

    const { classified } = buildGraph(edges);

    expect(classified).toHaveLength(2);
    expect(classified.every((c) => !c.isCycle)).toBe(true);
  });

  test('detects a pure cycle (X->Y->Z->X)', () => {
    const edges = [
      { parent: 'X', child: 'Y', raw: 'X->Y' },
      { parent: 'Y', child: 'Z', raw: 'Y->Z' },
      { parent: 'Z', child: 'X', raw: 'Z->X' },
    ];

    const { classified } = buildGraph(edges);

    expect(classified).toHaveLength(1);
    expect(classified[0].isCycle).toBe(true);
    expect(classified[0].root).toBe('X'); // lex smallest
  });

  test('mixed: one tree and one cycle', () => {
    const edges = [
      { parent: 'A', child: 'B', raw: 'A->B' },
      { parent: 'X', child: 'Y', raw: 'X->Y' },
      { parent: 'Y', child: 'Z', raw: 'Y->Z' },
      { parent: 'Z', child: 'X', raw: 'Z->X' },
    ];

    const { classified } = buildGraph(edges);

    const trees = classified.filter((c) => !c.isCycle);
    const cycles = classified.filter((c) => c.isCycle);

    expect(trees).toHaveLength(1);
    expect(cycles).toHaveLength(1);
    expect(trees[0].root).toBe('A');
    expect(cycles[0].root).toBe('X');
  });

  test('handles empty edges', () => {
    const { classified } = buildGraph([]);
    expect(classified).toHaveLength(0);
  });

  test('picks lexicographically smallest root for cycle', () => {
    const edges = [
      { parent: 'C', child: 'A', raw: 'C->A' },
      { parent: 'A', child: 'B', raw: 'A->B' },
      { parent: 'B', child: 'C', raw: 'B->C' },
    ];

    const { classified } = buildGraph(edges);
    expect(classified[0].isCycle).toBe(true);
    expect(classified[0].root).toBe('A');
  });
});
