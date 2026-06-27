const request = require('supertest');
const app = require('../src/app');

describe('POST /bfhl — API Integration', () => {
  test('returns 400 when data field is missing', async () => {
    const res = await request(app).post('/bfhl').send({});
    expect(res.status).toBe(400);
    expect(res.body.error).toBeDefined();
  });

  test('returns 400 when data is not an array', async () => {
    const res = await request(app).post('/bfhl').send({ data: 'A->B' });
    expect(res.status).toBe(400);
  });

  test('handles empty data array', async () => {
    const res = await request(app).post('/bfhl').send({ data: [] });
    expect(res.status).toBe(200);
    expect(res.body.hierarchies).toEqual([]);
    expect(res.body.invalid_entries).toEqual([]);
    expect(res.body.duplicate_edges).toEqual([]);
    expect(res.body.summary.total_trees).toBe(0);
    expect(res.body.summary.total_cycles).toBe(0);
  });

  test('matches the spec example response structure', async () => {
    const res = await request(app)
      .post('/bfhl')
      .send({
        data: [
          'A->B', 'A->C', 'B->D', 'C->E', 'E->F',
          'X->Y', 'Y->Z', 'Z->X',
          'P->Q', 'Q->R',
          'G->H', 'G->H', 'G->I',
          'hello', '1->2', 'A->',
        ],
      });

    expect(res.status).toBe(200);

    const body = res.body;

    // Identity fields are present
    expect(body.user_id).toBeDefined();
    expect(body.email_id).toBeDefined();
    expect(body.college_roll_number).toBeDefined();

    // Invalid entries
    expect(body.invalid_entries).toEqual(
      expect.arrayContaining(['hello', '1->2', 'A->'])
    );
    expect(body.invalid_entries).toHaveLength(3);

    // Duplicate edges
    expect(body.duplicate_edges).toEqual(['G->H']);

    // Summary
    expect(body.summary.total_trees).toBe(3);
    expect(body.summary.total_cycles).toBe(1);
    expect(body.summary.largest_tree_root).toBe('A');

    // Hierarchies
    expect(body.hierarchies).toHaveLength(4);

    // Find the tree rooted at A
    const treeA = body.hierarchies.find((h) => h.root === 'A');
    expect(treeA).toBeDefined();
    expect(treeA.depth).toBe(4);
    expect(treeA.has_cycle).toBeUndefined();
    expect(treeA.tree).toEqual({
      A: { B: { D: {} }, C: { E: { F: {} } } },
    });

    // Find the cycle
    const cycleX = body.hierarchies.find((h) => h.root === 'X');
    expect(cycleX).toBeDefined();
    expect(cycleX.has_cycle).toBe(true);
    expect(cycleX.tree).toEqual({});
    expect(cycleX.depth).toBeUndefined();

    // Tree P
    const treeP = body.hierarchies.find((h) => h.root === 'P');
    expect(treeP).toBeDefined();
    expect(treeP.depth).toBe(3);
    expect(treeP.tree).toEqual({ P: { Q: { R: {} } } });

    // Tree G
    const treeG = body.hierarchies.find((h) => h.root === 'G');
    expect(treeG).toBeDefined();
    expect(treeG.depth).toBe(2);
    expect(treeG.tree).toEqual({ G: { H: {}, I: {} } });
  });

  test('handles all-invalid input gracefully', async () => {
    const res = await request(app)
      .post('/bfhl')
      .send({ data: ['hello', '123', 'A-B'] });

    expect(res.status).toBe(200);
    expect(res.body.hierarchies).toEqual([]);
    expect(res.body.invalid_entries).toHaveLength(3);
    expect(res.body.summary.total_trees).toBe(0);
    expect(res.body.summary.total_cycles).toBe(0);
    expect(res.body.summary.largest_tree_root).toBe('');
  });

  test('handles pure cycle input', async () => {
    const res = await request(app)
      .post('/bfhl')
      .send({ data: ['A->B', 'B->C', 'C->A'] });

    expect(res.status).toBe(200);
    expect(res.body.summary.total_cycles).toBe(1);
    expect(res.body.summary.total_trees).toBe(0);

    const cycle = res.body.hierarchies[0];
    expect(cycle.has_cycle).toBe(true);
    expect(cycle.tree).toEqual({});
  });

  test('handles multi-parent silently discarding second parent', async () => {
    const res = await request(app)
      .post('/bfhl')
      .send({ data: ['A->D', 'B->D'] });

    expect(res.status).toBe(200);
    // B->D is silently discarded, so B stands alone without edges in the graph
    // A->D creates tree with root A
    // B has no edges (its only edge B->D was discarded) — it doesn't appear
    expect(res.body.duplicate_edges).toHaveLength(0);
  });

  test('handles self-loop as invalid', async () => {
    const res = await request(app)
      .post('/bfhl')
      .send({ data: ['A->A'] });

    expect(res.status).toBe(200);
    expect(res.body.invalid_entries).toEqual(['A->A']);
    expect(res.body.hierarchies).toEqual([]);
  });

  test('largest_tree_root tiebreaker picks lexicographically smaller', async () => {
    const res = await request(app)
      .post('/bfhl')
      .send({ data: ['B->C', 'A->D'] });

    expect(res.status).toBe(200);
    // Both trees have depth 2, so tiebreaker picks "A"
    expect(res.body.summary.largest_tree_root).toBe('A');
  });
});
