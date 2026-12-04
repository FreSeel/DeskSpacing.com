import { importedType } from '../projects/projectRecords.js';

// Owns membership and identity. Three.js transforms remain the source of truth;
// saving takes a plain-data snapshot rather than maintaining a second mutable copy.
export function createObjectStore({
  scene,
  disposeObject,
  onChange = () => {},
}) {
  const objects = [];
  let generation = 0;
  let deskOffset = 0;
  const retained = new Map();
  let batchDepth = 0;
  let dirty = false;
  const listeners = new Set();
  const invalidations = new Set();
  function invalidate() {
    generation++;
    invalidations.forEach((listener) => listener());
    return generation;
  }
  const changed = () => {
    if (batchDepth) {
      dirty = true;
      return;
    }
    onChange();
    listeners.forEach((update) => update());
  };
  return {
    // History owns references, not scene membership. Detached instances are
    // released only after their last history reference goes away.
    retain(object) {
      retained.set(object, (retained.get(object) || 0) + 1);
    },
    release(object) {
      const count = retained.get(object);
      if (!count) return;
      if (count > 1) retained.set(object, count - 1);
      else {
        retained.delete(object);
        if (!objects.includes(object)) disposeObject(object);
      }
    },
    batch(edit) {
      batchDepth++;
      try {
        return edit();
      } finally {
        batchDepth--;
        if (!batchDepth && dirty) {
          dirty = false;
          changed();
        }
      }
    },
    restoreMembership(entries) {
      if (
        entries.length === objects.length &&
        entries.every(
          ({ object, parent }, index) =>
            object === objects[index] && object.parent === parent,
        )
      )
        return;
      this.batch(() => {
        const wanted = new Set(entries.map(({ object }) => object));
        for (const object of [...objects])
          if (!wanted.has(object)) this.remove(object);
        for (const { object, parent } of entries) {
          if (object.parent !== parent) (parent || scene).add(object);
        }
        objects.splice(
          0,
          objects.length,
          ...entries.map(({ object }) => object),
        );
        changed();
      });
    },
    subscribe(update) {
      listeners.add(update);
      return () => listeners.delete(update);
    },
    get objects() {
      return [...objects];
    },
    get generation() {
      return generation;
    },
    get deskOffset() {
      return deskOffset;
    },
    set deskOffset(value) {
      deskOffset = value;
      changed();
    },
    invalidate,
    subscribeInvalidation(listener) {
      invalidations.add(listener);
      return () => invalidations.delete(listener);
    },
    has(object) {
      return objects.includes(object);
    },
    add(object, record) {
      if (record.type === importedType) {
        object.name = record.asset.filename;
        object.userData.objectId = record.objectId;
        object.userData.asset = Object.freeze({ ...record.asset });
        object.scale.fromArray(record.scale);
      } else {
        let next = 0;
        for (const existing of objects) {
          if (existing.userData.objectName === record.product) {
            next = Math.max(next, Number(existing.name.split('-').at(-1)) + 1);
          }
        }
        object.name = `${record.product}-${next}`;
      }
      object.userData.type = record.type;
      object.userData.objectName = record.product;
      object.position.set(...record.position);
      object.rotation.set(...record.rotation);
      objects.push(object);
      scene.add(object);
      changed();
      return object;
    },
    remove(object) {
      const index = objects.indexOf(object);
      if (index < 0) return false;
      objects.splice(index, 1);
      object.removeFromParent();
      if (!retained.has(object)) disposeObject(object);
      changed();
      return true;
    },
    clear(keep = () => false) {
      invalidate();
      for (const object of [...objects])
        if (!keep(object)) this.remove(object);
      deskOffset = 0;
      changed();
    },
  };
}
