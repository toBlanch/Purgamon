({
    flags: { failroleplay: 1, noreceiver: 1, noentrain: 1, notrace: 1, failskillswap: 1 },
    onDamagingHitOrder: 1,
    onDamagingHit(damage, target, source, move) {
      if (this.checkMoveMakesContact(move, source, target, true)) {
        this.damage(damage / 4, source, target);
      }
    },
    onUpdate(pokemon) {
      pokemon.formeChange("Elpipas-Berserk", this.effect, true);
    },
    name: "Elpipas Ability Temp",
    rating: 4
})