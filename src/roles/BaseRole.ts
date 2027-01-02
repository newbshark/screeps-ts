export abstract class BaseRole {
  protected creep: Creep;
  constructor(creep: Creep) {
    this.creep = creep;
  }

  public run(): void {
    if (this.creep.store.getFreeCapacity() > 0) {
      this.harvest();
    } else {
      this.work();
    }
  }
  protected harvest(): void {
    const source = this.creep.pos.findClosestByPath(FIND_SOURCES);
    if (source) {
      if (this.creep.harvest(source) === ERR_NOT_IN_RANGE) {
        this.creep.moveTo(source, {
          visualizePathStyle: { stroke: "#ffaa00" },
        });
      }
    }
  }

  protected abstract work(): void;
}
