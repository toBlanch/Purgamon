({
    onModifyMovePriority: -1,
    onModifyMove(move) {
      if (move.category !== "Status") {
        this.debug("Adding Regal flinch");
        if (!move.secondaries)
          move.secondaries = [];
        const currentFlinchChance = 20;
        for (const secondary of move.secondaries) {
          if (secondary.volatileStatus === "flinch")
          {
            secondary.chance = currentFlinchChance + secondary.chance;
            return;
          }
        }
        move.secondaries.push({
          chance: currentFlinchChance,
          volatileStatus: "flinch"
        });
      }
    },
    flags: {},
    name: "Regal",
    rating: 4
})