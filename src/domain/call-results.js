/**
 * Pairwise call analysis matching DebateProjects' callManager.logic rules.
 * A judge contributes only after assigning all four team positions.
 */
const TEAM_ORDER = ["AG", "AO", "BG", "BO"];
const PAIRS = [["AG", "AO"], ["AG", "BG"], ["AG", "BO"], ["AO", "BG"], ["AO", "BO"], ["BG", "BO"]];

export function eligibleJudges(judges) {
  return judges.filter(({ active, positions }) => active && TEAM_ORDER.every((team) => Number.isInteger(positions[team])));
}

export function calculateCallResults(judges) {
  const active = eligibleJudges(judges);
  const comparisons = Object.fromEntries(PAIRS.map(([a, b]) => [`${a} vs ${b}`, { teams: [a, b], details: [] }]));

  for (const judge of active) {
    for (const [a, b] of PAIRS) {
      const winner = judge.positions[a] < judge.positions[b] ? a : b;
      comparisons[`${a} vs ${b}`].details.push({ name: judge.name, role: judge.role, winner });
    }
  }

  const impactScores = {};
  for (const [key, comparison] of Object.entries(comparisons)) {
    const [a, b] = comparison.teams;
    let maxDiffA = 0;
    let maxDiffB = 0;
    for (const judge of active) {
      const difference = Math.abs(judge.positions[a] - judge.positions[b]);
      if (judge.positions[a] < judge.positions[b]) maxDiffA = Math.max(maxDiffA, difference);
      else maxDiffB = Math.max(maxDiffB, difference);
    }
    const votesForA = comparison.details.filter(({ winner }) => winner === a).length;
    const votesForB = comparison.details.length - votesForA;
    const unanimous = votesForA === comparison.details.length || votesForB === comparison.details.length;
    impactScores[key] = { score: unanimous ? 0 : maxDiffA + maxDiffB, maxDiffA, maxDiffB, votesForA, votesForB,
      voteDiff: Math.abs(votesForA - votesForB), details: comparison.details, teams: [a, b] };
  }

  const discussionOrder = Object.entries(impactScores)
    .filter(([, value]) => value.score > 0)
    .sort(([, a], [, b]) => b.score - a.score || a.voteDiff - b.voteDiff)
    .map(([key]) => key);
  for (const key of Object.keys(comparisons)) if (!discussionOrder.includes(key)) discussionOrder.push(key);

  const principal = active.find(({ role }) => role === "principal");
  const results = TEAM_ORDER.map((team) => ({ team, winsAgainst: [], lossesAgainst: [], totalWins: 0, totalLosses: 0, position: 0 }));
  const resultByTeam = new Map(results.map((result) => [result.team, result]));
  for (const comparison of Object.values(comparisons)) {
    const [a, b] = comparison.teams;
    const votesForA = comparison.details.filter(({ winner }) => winner === a).length;
    const votesForB = comparison.details.length - votesForA;
    let winner = votesForA > votesForB ? a : votesForB > votesForA ? b : null;
    if (!winner && principal) winner = comparison.details.find(({ role }) => role === "principal")?.winner ?? null;
    if (!winner) continue;
    const loser = winner === a ? b : a;
    resultByTeam.get(winner).winsAgainst.push(loser);
    resultByTeam.get(loser).lossesAgainst.push(winner);
  }
  for (const result of results) {
    result.totalWins = result.winsAgainst.length;
    result.totalLosses = result.lossesAgainst.length;
  }

  const localContradictions = [];
  for (const first of results) for (const second of results) {
    if (first !== second && first.totalWins < second.totalWins && first.winsAgainst.includes(second.team)) {
      localContradictions.push({ teamWithFewerWins: first.team, teamWithMoreWins: second.team,
        message: `${first.team} ganó menos comparativas que ${second.team} pero ${first.team} ganó a ${second.team}` });
    }
  }

  const cycles = detectCycles(results);
  const orderedResults = [...results].sort((a, b) => b.totalWins - a.totalWins);
  const hasIncoherences = localContradictions.length > 0 || cycles.length > 0;
  if (!hasIncoherences) orderedResults.forEach((result, index) => { result.position = index + 1; });
  return { comparisons: impactScores, discussionOrder, teamResults: orderedResults, localContradictions, cycles, hasIncoherences, eligibleJudgeCount: active.length };
}

function detectCycles(results) {
  const cycles = [];
  const visited = new Set();
  const recursionStack = new Set();
  function visit(team, path) {
    if (recursionStack.has(team)) {
      const start = path.indexOf(team);
      return start < 0 ? null : path.slice(start);
    }
    if (visited.has(team)) return null;
    visited.add(team);
    recursionStack.add(team);
    const result = results.find((entry) => entry.team === team);
    for (const defeated of result?.winsAgainst ?? []) {
      const cycle = visit(defeated, [...path, team]);
      if (cycle) return cycle;
    }
    recursionStack.delete(team);
    return null;
  }
  for (const team of TEAM_ORDER) {
    if (visited.has(team)) continue;
    const cycle = visit(team, []);
    if (cycle) {
      cycles.push({ cycle, message: `Ciclo de incoherencia: ${cycle.map((team, index) => `${team} ganó a ${cycle[(index + 1) % cycle.length]}`).join(", ")}` });
    }
  }
  return cycles;
}
