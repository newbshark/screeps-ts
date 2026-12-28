export class Harvester {
  private creep: Creep;
  private spawn: StructureSpawn;

  constructor(creep: Creep, spawn: StructureSpawn) {
    this.creep = creep;
    this.spawn = spawn;
  }
  run(): void {
    if (this.creep.store.getFreeCapacity() > 0) {
      const source = this.creep.pos.findClosestByPath(FIND_SOURCES);
      if (source) {
        if (this.creep.harvest(source) === ERR_NOT_IN_RANGE) {
          this.creep.moveTo(source, {
            visualizePathStyle: { stroke: "#ffaa00" },
          });
        }
      }
    } else {
      const target = this.spawn;
      if (this.creep.transfer(target, RESOURCE_ENERGY) === ERR_NOT_IN_RANGE) {
        this.creep.moveTo(target, {
          visualizePathStyle: { stroke: "#ffffff" },
        });
      }
    }
  }
}
