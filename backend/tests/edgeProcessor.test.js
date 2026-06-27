const { processEdges } = require('../src/services/edgeProcessor');

describe('Edge Processor — Deduplication', () => {
  test('removes duplicate edges, reports once', () => {
    const edges = [
      { parent: 'A', child: 'B', raw: 'A->B' },
      { parent: 'A', child: 'B', raw: 'A->B' },
      { parent: 'A', child: 'B', raw: 'A->B' },
    ];

    const { finalEdges, duplicateEdges } = processEdges(edges);

    expect(finalEdges).toHaveLength(1);
    expect(duplicateEdges).toEqual(['A->B']);
  });

  test('keeps non-duplicate edges intact', () => {
    const edges = [
      { parent: 'A', child: 'B', raw: 'A->B' },
      { parent: 'A', child: 'C', raw: 'A->C' },
    ];

    const { finalEdges, duplicateEdges } = processEdges(edges);

    expect(finalEdges).toHaveLength(2);
    expect(duplicateEdges).toHaveLength(0);
  });

  test('handles multiple different duplicates', () => {
    const edges = [
      { parent: 'A', child: 'B', raw: 'A->B' },
      { parent: 'C', child: 'D', raw: 'C->D' },
      { parent: 'A', child: 'B', raw: 'A->B' },
      { parent: 'C', child: 'D', raw: 'C->D' },
    ];

    const { finalEdges, duplicateEdges } = processEdges(edges);

    expect(finalEdges).toHaveLength(2);
    expect(duplicateEdges).toEqual(expect.arrayContaining(['A->B', 'C->D']));
  });
});

describe('Edge Processor — Multi-parent filtering', () => {
  test('keeps first parent, discards second silently', () => {
    const edges = [
      { parent: 'A', child: 'D', raw: 'A->D' },
      { parent: 'B', child: 'D', raw: 'B->D' },
    ];

    const { finalEdges, duplicateEdges } = processEdges(edges);

    expect(finalEdges).toHaveLength(1);
    expect(finalEdges[0].raw).toBe('A->D');
    // Multi-parent discard is silent — not in duplicateEdges
    expect(duplicateEdges).toHaveLength(0);
  });

  test('allows same parent to have multiple children', () => {
    const edges = [
      { parent: 'A', child: 'B', raw: 'A->B' },
      { parent: 'A', child: 'C', raw: 'A->C' },
      { parent: 'A', child: 'D', raw: 'A->D' },
    ];

    const { finalEdges } = processEdges(edges);
    expect(finalEdges).toHaveLength(3);
  });
});

describe('Edge Processor — Combined rules', () => {
  test('dedup fires before multi-parent on same edge', () => {
    const edges = [
      { parent: 'A', child: 'B', raw: 'A->B' },
      { parent: 'A', child: 'B', raw: 'A->B' }, // duplicate
      { parent: 'C', child: 'B', raw: 'C->B' }, // multi-parent (B already has A)
    ];

    const { finalEdges, duplicateEdges } = processEdges(edges);

    expect(finalEdges).toHaveLength(1);
    expect(finalEdges[0].raw).toBe('A->B');
    expect(duplicateEdges).toEqual(['A->B']);
  });
});
