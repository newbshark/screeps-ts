export function loop(): void {
  const spawn = Game.spawns["Spawn1"];
  if (!spawn) {
    console.log("Spawn is not alive");
    return;
  }
  if (Game.creeps["Harvester1"] === undefined) {
    const result = spawn.spawnCreep([WORK, CARRY, MOVE], "Harvester1");
    console.log(result);
  }
}
