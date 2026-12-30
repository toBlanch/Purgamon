({
    accuracy: 100,
    basePower: 80,
    category: "Special",
    name: "Infernal Flames",
    pp: 20,
    flags: { protect: 1, mirror: 1, metronome: 1 },
    secondary: {
      chance: 30,
      onHit(target, source) {
        const result = this.random(3);
        if (result === 0) {
          target.trySetStatus("psn", source);
        } else if (result === 1) {
          target.trySetStatus("par", source);
        } else {
          target.trySetStatus("brn", source);
        }
      }
    },
    target: "normal",
    type: "Fire",
    contestType: "Clever"
})