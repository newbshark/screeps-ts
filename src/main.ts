import { Harvester } from "./roles/Harvester";
import { Upgrader } from "./roles/Upgrader";
export function loop(): void {
  const spawn = Game.spawns["Spawn1"];
  if (!spawn) {
    console.log("Spawn is not alive");
    return;
  }
  if (Game.creeps["Harvester1"] === undefined) {
    const result = spawn.spawnCreep([WORK, CARRY, MOVE], "Harvester1");
    console.log(result);
  } else {
    const harvester = new Harvester(Game.creeps["Harvester1"], spawn);
    harvester.run();
  }
  if (Game.creeps["Upgrader1"] === undefined) {
    const result = spawn.spawnCreep([WORK, CARRY, MOVE], "Upgrader1");
    console.log(result);
  } else {
    const upgrader = new Upgrader(Game.creeps["Upgrader1"]);
    upgrader.run();
  }
}
