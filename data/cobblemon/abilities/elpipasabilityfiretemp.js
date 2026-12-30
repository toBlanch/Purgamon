({
    onStart(pokemon) {
      const result = pokemon.setStatus("slp", pokemon);
      if (!pokemon.status == "slp")
        return result;
      pokemon.statusState.time = 3;
      pokemon.statusState.startTime = 3;
    },
    onModifyPriority(priority, pokemon, target, move) {
      if (pokemon.status == "slp")
        return priority - 1;
    },
    onSourceModifyDamage(damage, source, target, move) {
      if (target.status == "slp") {
        return this.chainModify(0.5);
      }
    },
    onModifyMovePriority: -1,
    onModifyMove(move) {
      if (move.category == "Special") {
        this.debug("Adding Stench flinch");
        if (!move.secondaries)
          move.secondaries = [];
        move.secondaries.push({
          chance: 20,
          boosts: {
            def: -1
          }
        });
      }
    },
    onDamagingHitOrder: 1,
    onDamagingHit(damage, target, source, move) {
      if (this.checkMoveMakesContact(move, source, target, true) && target.status == "slp") {
        this.damage(source.baseMaxhp / 24, source, target);
      }
    },
    flags: { failroleplay: 1, noreceiver: 1, noentrain: 1, notrace: 1, failskillswap: 1 },
    name: "Elpipas Ability Fire Temp",
    rating: 4
})