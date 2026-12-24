/**
 * Build stable lookups for a notes round without tying the model to BP.
 * Hosts can provide any teams and speaker records that fit the same shape.
 */
export function createNotebookModel({ teams, speakers }) {
  const speakerById = new Map(speakers.map((speaker) => [speaker.id, speaker]));
  const speakerIndexById = new Map(speakers.map((speaker, index) => [speaker.id, index]));

  return Object.freeze({
    getSpeaker(id) {
      return speakerById.get(id) ?? null;
    },
    getTeam(code) {
      return Object.hasOwn(teams, code) ? teams[code] : null;
    },
    getSpeakers(teamCode) {
      const team = this.getTeam(teamCode);
      return team ? team.speakers.map((id) => speakerById.get(id)).filter(Boolean) : [];
    },
    getTeamForSpeaker(id) {
      return speakerById.get(id)?.team ?? null;
    },
    getSpeakerIndex(id) {
      return speakerIndexById.get(id) ?? -1;
    }
  });
}
