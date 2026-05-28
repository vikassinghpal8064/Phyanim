import { CreatePlane, Vector3 } from "@babylonjs/core";
import {setupGround,renderScene,createRotationControls,scene} from "./Basics/essential"
import {createBody,createpoint,createAxis,
    createText,transparentBody,} from "./Basics/physicalBody"

import {Mass,enablePhysics} from "./Basics/physics"

import {BarMagnetism} from "./Physics/Magnestism"
import {Animation} from "./Animation/BasicAnimation"


let canvas= document.getElementById("myCanva")
let {light,camera,engine,scene}=setupGround(canvas);

//console.log(setUpGround);
createAxis();
// console.log("this is scene",scene);
let myPlanet= createBody("sphere");
let sunPlanet=createBody("sphere");
let ground=createBody('ground');

// //console.log(myPlanet);
// let planetAnimation=new Animation(myPlanet,setUpGround.scene);
// let point1={x:0,y:0,z:0}
// let point2={x:10,y:10,z:10}
// //let line = createLine(point1,point2,scene);
// planetAnimation.ellipticalMotion(10,5);
// //planetAnimation.ellipticalMotion(10,5);

// createBody("cylinder",{},{x:10,y:5,z:10})
// let box=createBody("box")
// createBody("ground")
// createRotationControls()
// let Animation1= new Animation(box);
// //Animation1.circularMotion(5,setUpGround.scene);













renderScene();
