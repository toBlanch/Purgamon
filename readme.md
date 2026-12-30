# Purgamon Fakemon Collection
A minecraft data pack containing a collection of fan made pokemon. It's not really meant to be public or anything but I want to share the repo with everyone involved and I have to make the project public to do that.

The resources for this pack are stored in the [assets repo](https://github.com/toBlanch/Purgamon-Assets)

# Installation instructions
Please note that the full functionality is only supported in Cobblemon 1.8+. For whatever reason Cobblemon silently allowed datapacks to use custom effects in 1.8, meaning some moves and abilities will not be fully functional in Cobblemon 1.7 and prior (e.g. Crystalline Snare, Deadlock Protocol, Cleave, Boulder Bash and probably many more)

## Install to a world / server
Download the latest source code from the [releases](https://github.com/toBlanch/Purgamon/releases)
* Extract the folder
* Place the extracted folder in your world's datapacks folder
* To add the fakemon as starters:
  * Go to your Minecraft's config folder
  * Open the Cobblemon folder
  * Open main.json
  * Set exportStarterConfig to true
  * Load the game and a world, starters.json should be generated in the same folder as main.json
  * Add a comma after the Special category and add the following:
```
    {
      "name": "Purgamon",
      "order": -100,
      "displayName": "cobblemon.starterselection.category.purgamon",
      "pokemon": [
        "Baitellapup level=10",
        "Ryuka level=10",
        "Crepitule level=10",
        "Geomite level=10",
        "Larvibon level=10"
      ],
      "randomStarter": false
    }
```

## Installation for a client / user
* Download the latest source code from the [assets releases](https://github.com/toBlanch/Purgamon-Assets/releases)
* Extract the folder
* Place the extracted folder in your Resource Packs folder

# New Additions
## Pokemon
### Averi, Averon and Averist
* Reigonal birds that gain power based on the happiness of those around them
* Flying normal/psychic fast special damage/utility mon with low defences
* Custom ability - Second Wind
    * When switching out, set 2 turns of tailwind on the user's side
* Custom move - Feather Barrage
    * A flying special move. The user hits as many times as it can before the opponent moves, hitting 1-5 times based on the opponent's speed and if the opponent will / already has moved
    * Distributed to fast special flying types with feathers

### Baitellapup, Lupsostrial, and Selcanirave
* Music skateboarding doggos
* Custom ability - Deadlock protocol
    * Using a sound based move traps all pokemon without Soundproof
    * If the user switches, dies or uses a non sound move, the trapping ends
    * If the user has the Perish Song effect, all pokemon are trapped
* Custom move - Sound Crash
    * Fairy type special rollout

### Ryuka, Rymodel and Ryunit:
* Mecha Kaiju (aka balancing nightmare)
* Steel Electric special attacker with a limited special movepool and decenty large physical movepool
* Custom ability - Back Unit
    * If the user loses its electric type, it activates its berserk form. In this case swapping its special and physical stats
* Custom move - Absolute Salvo
    * A special electric dual hitting move. After the first hit the user loses its electric type and this move becomes a physical move

### Budjolt, Shockatiel and Raucatoo:
* Reigonal birds famous for their electric powers, loudness and their attention seeking nature
* Electric flying fast special glass cannons
* Punk rock, Lightning rod or Electromorphis with an electric and sound based movepool

### Crepitule, Flammentle and Blazeufel
* A bug powered by flames stored in its abdomen that later become infused with poison
* I'm gonna be honest here I'm not really sure of the archetype. I guess balance with the ability to spread poison? Leans slightly more into special than physical
* Custom ability - Chemical
    * The user's fire type attacks have a 30% chance of inflicting normal poison. I'm told that this ability was made before Toxic Chain existed


### Geomite, Arachnolith and Terrachne
* A small bug that grows up to be a rock reinforced ambushing menace that traps prey with its crystal webs. They grow up so fast
* Rock Bug, decently tanky defensive trapper with setup moves
* Custom move - Crystalline Snare
    * Traps the opponent for 3 turns, decreasing the opponent's defence and special defence every turn the opponent is trapped

### Stril, Nospera, Atharfang and Vactua
* All knowing mysterious bird things. Except the first stage. The first stage is stupid
* Having 3 different evolutions, it's difficult to talk about an archetype, but I'm honestly not too sure what their archetype is anyway
* Custom abilities, Ataraxia, Materia and Possession
    * All buff 2 of the user's stats by 50%, but is disabled if the user gets a stat boost or status effect
    * Ataraxia buffs both special stats.
    * Materia buffs both physical stats.
    * Possession buffs the 2 highest stats (not hp) of the user's final party member (using Illusion's targetting)

### Larvibon, Skellicraw and Bonemare
* If you bury bones in the ground and give them food and water, they'll turn into this. And start ambushing people
* Dark Ground physical attacker with similar stats to Ryunit, but somehow not under the radar of our balance team
* Custom move - Skeletal Stance
    * Acts similarly to Protect, but only grants 80% DR.
    * If the user is hit by a contact move, set Bone Fragments on the opponent's side and reduce the user's defence by 1 stage
* Custom hazard - Bone Fragments
    * Stealth Rock, but if it was ground type
    * After dealing damage 3 times, it gets removed
    * Cannot be cleared by hazard clearing moves. Why does Rapid Spin, Defog etc all have their own hard coded list of hazards they remove?

### Napypas, Sleepypas and Elpipas
* Something to do with Monster Hunter, I don't play that game
* Dragon Poison or Dragon Fire, both with their own unique broken signature move
* Custom move - Reckless charge
    * 100bp 90% accuracy priority physical poison move
* Custom move - Infernal flames
    * 80bp special fire move with a 30% chance to poison, paralyse or burn
* Custom ability - unknown name
    * When the user first switches in, sleep for 2 turns
    * While asleep, gain 50% damage resistance and -1 priority
    * If hit with a contact move, the attacker takes 1/24 of their max health
    * Depending on the form:
        * All contact moves have a 20% chance to poison or paralyse
        * All special moves have a 20% chance to reduce the target's defence by 1
* Still under development since it's the newest

### Planned
* 5 more mons are planned to be submitted

## Moves
All moves have been distributed thematically, but I'm not repeating everything they've been distributed to here

## Boulder Bash
* 100bp 100 accuracy physical rock move
* The user takes 1.5x damage until they next move
* Now you don't need to rely on rock slide!

## Cleave
* Acts similar to Protect, but only grants 50% DR
* If hit, increases the user's defence and special defence by 1

## Exhaust
* 60bp fire physical move
* Allows the user to pivot (u-turn style) and has a 20% burn chance
* Originally also decreased the opponent's defence and special defence by 1 and had a 10% higher burn chance

## Skyward Strike
* 70bp physical flying move with a high crit chance

## Slag Rush
* Fire type aqua jet

## Updraft
* Originally meant to be Averist's signature, but I wanted to make something different
* 40bp flying special pivot move
* Lowers the opponent's special defense by 1
