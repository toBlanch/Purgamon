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
    onDamagingHitOrder: 1,
    onDamagingHit(damage, target, source, move) {
      if (this.checkMoveMakesContact(move, source, target, true) && target.status == "slp") {
        this.damage(source.baseMaxhp / 24, source, target);
      }
    },
    onAfterMoveSecondary(target, source, move) {
      if (source && source !== target && move?.flags["contact"]) {
        const result = this.random(9);
        if (result === 0) {
          source.trySetStatus("psn", source);
        } else if (result === 1) {
          source.trySetStatus("par", source);
        }
      }
    },
    flags: { failroleplay: 1, noreceiver: 1, noentrain: 1, notrace: 1, failskillswap: 1 },
    name: "Elpipas Ability Temp",
    rating: 4
})