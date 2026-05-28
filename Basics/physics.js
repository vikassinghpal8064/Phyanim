import {
  Color3,
  MeshBuilder,
  Vector3,
  HavokPlugin,
  GroundMesh,
  Quaternion
} from "@babylonjs/core";

import HavokPhysics from "@babylonjs/havok";

import {
  PhysicsBody,
  PhysicsMotionType,
  PhysicsShapeSphere,
  PhysicsMaterial,
  
  PhysicsShapeGroundMesh
} from "@babylonjs/core/Physics/v2";

import { scene } from "../Basics/essential";

class Mass {
  constructor(mesh = null, mass = null) {
    this.mesh = mesh;
    this.mass = mass;
    this.radius = 1;
    this.body = null;
  }

  createMass(mass, radius = 1, position = { x: 0, y: 0, z: 0 }) {
    this.mass = mass;
    this.radius = radius;

    this.mesh = MeshBuilder.CreateSphere("mass", { diameter: radius * 2 });
    this.mesh.position = new Vector3(position.x, position.y, position.z);
    this.mesh.color = new Color3(1, 0, 0);

    return this.mesh;
  }

  applyShape(type, material = { friction: 0, restitution: 0.5 }) {
    const physicsMaterial =  new PhysicsMaterial(scene);
    physicsMaterial.friction = material.friction;
    physicsMaterial.restitution = material.restitution;

    let shape;

    switch (type) {
      case "sphere":
        shape = new PhysicsShapeSphere(new Vector3(0, 0, 0), this.radius, scene);
        break;
      case "ground":
        const groundMesh = new GroundMesh("ground", scene);
        shape = new PhysicsShapeGroundMesh(groundMesh, scene);
        break;
    }

    if (!shape) {
      console.warn("Invalid shape type");
      return;
    }

    shape.material = physicsMaterial;
    this.mesh.shape = shape;
  }

  applyPhysics() {
    // Shape MUST exist before creating PhysicsBody
    if (!this.mesh.shape) {
      throw new Error("Shape not applied before physics initialization.");
    }

    this.body = new PhysicsBody(this.mesh, PhysicsMotionType.DYNAMIC, false, scene);
    this.body.setMassProperties({
      mass: this.mass,
      centerOfMass: new Vector3(0, 0, 0)
    //inertiaOrientation: Quaternion.Identity()
    });
  }

  applyForce(direction = { x: 10, y: 0, z: 0 }, forcePosition1 = { x: 0, y: 0, z: 0 }) {
    const force = new Vector3(direction.x, direction.y, direction.z);
    const forcePosition = new Vector3(forcePosition1.x, forcePosition1.y, forcePosition1.z);

    if (this.body) {
      this.body.applyForce(force, forcePosition);
    }
  }

  disposeBody() {
    if (this.mesh) this.mesh.dispose();
    this.body = null;
  }
}

async function enablePhysics(direction = { x: 0, y: -9.8, z: 0 }) {
  const havok = await HavokPhysics();
  const plugin = new HavokPlugin(true, havok);
  scene.enablePhysics(new Vector3(direction.x, direction.y, direction.z), plugin);
}

module.exports = { Mass, enablePhysics };
