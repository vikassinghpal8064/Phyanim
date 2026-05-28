
import { Color3, MeshBuilder, Vector3 ,Color4, Scene, StandardMaterial,Space, Vector4} from "@babylonjs/core";

import {
  AdvancedDynamicTexture,
  TextBlock
} from "@babylonjs/gui";
import {scene} from "./essential"
import fontData from "../fonts/sansRagular.json"
import earcut from "earcut"

let changePosition=(body,position)=>{
   body.position= new Vector3(position.x,position.y,position.z);
}

let rotate=(body,alpha,beta)=>{
body.rotate
}
//position={x:0,y:0,z:0}
// dimensions contains only length, breadth , height , and colour
let createBody=(body,dimensions={},position={})=>{
    switch(body){
      case "sphere":
        let sphere=MeshBuilder.CreateSphere("sphere",);
       
        if (Object.keys(dimensions).length>0){
          sphere
        }
        if(Object.keys(position).length>0){
          changePosition(sphere,position)
        }
        return sphere
      
      case "box":
        if(Object.keys(dimensions).length>0){
          let box= MeshBuilder.CreateBox("box",{width:dimensions.length,
            height:dimensions.height,depth:dimensions.bredth
          })
          
        if(Object.keys(position).length>0){
           changePosition(position)
        }
          
          return box;
        }
        else{
            return MeshBuilder.CreateBox("box");
        }
      

      case "capsule":
        let capsule=MeshBuilder.CreateCapsule("capsule")
        if(Object.keys(position).length>0){
           changePosition(capsule,position)
        }

      case "ground":
       let ground=MeshBuilder.CreateGround("ground")
       if(Object.keys(position).length>0){
           changePosition(ground,position)
        }
       ground.scaling=new Vector3(10,10,10);
       ground.rotate(new Vector3(1,0,0),Math.PI/2)
       return ground


     case "cylinder":
        let cylinder= MeshBuilder.CreateCylinder("cylinder");
        if(Object.keys(position).length>0){
           changePosition(cylinder,position)
        }

      case "cone":
        let cone= new MeshBuilder.CreateCylinder("cone",{diameterTop:0,diameterBottom:1})
        if(Object.keys(position).length>0){
           changePosition(cone,position)
        }
        return cone
     default:
        return MeshBuilder.CreateSphere("sphere")
    }
}

let createLine=(point1={x:0,y:0,z:0},point2={x:10,y:10,z:10},scene)=>{
  console.log("i am inside the cteate line function");
    let acctualPoint1=new Vector3(point1.x,point1.y,point1.z);
    let acctualPoint2=new Vector3(point2.x,point2.y,point2.z);
    let line= MeshBuilder.CreateLines("line",[acctualPoint1,acctualPoint2],scene)

    line.color= new Color3(255, 165, 0)
    
    let arrow= MeshBuilder.CreateCylinder("point",{diameterTop:0,diameterBottom:0.1,faceColors:[new Color4(255,165,0,0.5)]},scene)
    return line;
}

let createPoint=(point1={x:0,y:0,z:0})=>{
    let point= MeshBuilder.CreateSphere("point",{diameter:0.2},scene);
    point.position= new Vector3(point1.x,point1.y,point1.z)
    
    return point
}

// let createAxis=()=>{
//   let xAxis= MeshBuilder.CreateCylinder("xAxis",{height:5,diameter:0.05,faceColors:[new Color4(1,0.4,0,1),new Color4(1,0.4,0,0.5),new Color4(1,0.4,0,0.5)]}) // orange colour
//   let yAxis= MeshBuilder.CreateCylinder("yAxis",{height:5,diameter:0.05,faceColors:[new Color4(0.678, 0.847, 0.902, 1),new Color4(0.678, 0.847, 0.902, 1),new Color4(0.678, 0.847, 0.902, 1)]}) // blue colour

//   let zAxis= MeshBuilder.CreateCylinder("zAxis",{height:5,diameter:0.05,faceColors:[new Color4(0.565, 0.933, 0.565, 1),new Color4(0.565, 0.933, 0.565, 1),new Color4(0.565, 0.933, 0.565, 1)]}) // green colour
//   yAxis.rotation=new Vector3(Math.PI/2,0,0);
//   zAxis.rotation= new Vector3(0,0,Math.PI/2)
  
//   let createArrow= MeshBuilder.CreateCylinder("arrow",{height:0.2,diameterTop:0,diameterBottom:0.1,faceColors: [new Color4(1, 0.65, 0, 0.5)],faceUV:[new Color4(1,0.4,0,0.5)] },scene)
  
//   let arrowArray= new Array(5);
//   for(let i=0;i<arrowArray.length;i++){
//     arrowArray[i]= createArrow.clone();
//   }
//   arrowArray[0].position= new Vector3(2.5,0,0)
//   arrowArray[0].rotation= new Vector3(0,0,-Math.PI/2)
//   arrowArray[1].position = new Vector3(-2.5,0,0)
//   arrowArray[1].rotation= new Vector3(0,0,Math.PI/2)
//   //createArrow.rotation= new Vector3(Math.PI/6,0,0)
  
  
//   //return createArrow
// }


// create Axis


const createAxis = (scene) => {
  const axisLength = 4;
  const arrowSize = 0.2;
  const thickness = 0.2;

  const origin = Vector3.Zero();

  // Create dynamic texture for labels
  const createLabel = (text, position, color) => {
    const plane = MeshBuilder.CreatePlane("labelPlane", { size: 1 }, scene);
    plane.position = position;
    const texture = AdvancedDynamicTexture.CreateForMesh(plane);
    const label = new TextBlock();
    label.text = text;
    label.color = color;
    label.fontSize = 100;
    texture.addControl(label);
  };

  // X Axis - Magenta
  const xAxis = MeshBuilder.CreateLines("xAxis", {
    points: [origin, new Vector3(axisLength, 0, 0)],
  }, scene);
  xAxis.color = new Color3(1, 0, 1); // magenta
  xAxis.enableEdgesRendering();
  xAxis.edgesWidth = thickness;

  const xArrow = MeshBuilder.CreateLines("xArrow", {
    points: [
      new Vector3(axisLength, 0, 0),
      new Vector3(axisLength - arrowSize, arrowSize * 0.5, 0),
      new Vector3(axisLength - arrowSize, -arrowSize * 0.5, 0),
      new Vector3(axisLength, 0, 0)
    ]
  }, scene);
  xArrow.color = xAxis.color;
  createLabel("X", new Vector3(axisLength + 1, 0.5, 0), "#FF00FF");

  // Y Axis - Orange
  const yAxis = MeshBuilder.CreateLines("yAxis", {
    points: [origin, new Vector3(0, axisLength, 0)],
  }, scene);
  yAxis.color = new Color3(1, 0.5, 0); // orange
  yAxis.enableEdgesRendering();
  yAxis.edgesWidth = thickness;

  const yArrow = MeshBuilder.CreateLines("yArrow", {
    points: [
      new Vector3(0, axisLength, 0),
      new Vector3(arrowSize * 0.5, axisLength - arrowSize, 0),
      new Vector3(-arrowSize * 0.5, axisLength - arrowSize, 0),
      new Vector3(0, axisLength, 0)
    ]
  }, scene);
  yArrow.color = yAxis.color;
  createLabel("Y", new Vector3(0.5, axisLength + 1, 0), "#FFA500");

  // Z Axis - Cyan
  const zAxis = MeshBuilder.CreateLines("zAxis", {
    points: [origin, new Vector3(0, 0, axisLength)],
  }, scene);
  zAxis.color = new Color3(0, 1, 1); // cyan
  zAxis.enableEdgesRendering();
  zAxis.edgesWidth = thickness;

  const zArrow = MeshBuilder.CreateLines("zArrow", {
    points: [
      new Vector3(0, 0, axisLength),
      new Vector3(0, arrowSize * 0.5, axisLength - arrowSize),
      new Vector3(0, -arrowSize * 0.5, axisLength - arrowSize),
      new Vector3(0, 0, axisLength)
    ]
  }, scene);
  zArrow.color = zAxis.color;
  createLabel("Z", new Vector3(0, 0.5, axisLength + 1), "#00FFFF");
};


// text on screen
let createText=(text1,position={x:0,y:0,z:0})=>{
  window.earcut=earcut;
  let text= MeshBuilder.CreateText("text",text1,fontData,
  {size: 1,
  depth: 0.05,
  resolution: 32,
faceColors:[
    new BABYLON.Color4(1, 0.65, 0, 1), // front face
    new BABYLON.Color4(1, 0.65, 0, 1), // back face
    new BABYLON.Color4(1, 0.65, 0, 1)  // extrusion sides
  ]},scene)
  text.position= new Vector3(position.x,position.y,position.z)
  text.scaling=new Vector3(0.1,0.1,0.1)
  
  return text;
  
}


// creating transparent Body
class transparentBody{

 constructor(dimension={height:1,
  width:1,diameter :0.5,
 topDiameter:0.5,
bottomDiameter:0.5,
colour:"lightBlue"}){
  this.dimension = dimension;
  this.cylinder=null
 }
 createCylinder(){
  let cylinder= MeshBuilder.CreateCylinder("cylinder",{height:1,
  diameter :0.5,
  topDiameter:0.5,
  bottomDiameter:0.5,
  faceColors:[new Color4(1,0,0,1), new Color4(0,1,0,1),new Color4(0,0,1,1)],
  tesselllation:24},scene)
  this.cylinder=cylinder;

 let transparentMaterial= new StandardMaterial("transparent",scene);
 //transparentMaterial.diffuseColor= new Color3(0,0,1);
 transparentMaterial.alpha=0.3;
 cylinder.material=transparentMaterial;
 }
 rotateX(angle=Math.PI/2){
  let xLine= MeshBuilder.CreateLines("line",{points:[new Vector3(0,0,0), new Vector3(10,0,0)]})
  let yLine= MeshBuilder.CreateLines("line",{points:[new Vector3(0,0,0), new Vector3(0,10,0)]})
   this.cylinder.rotate(Vector3.Right(),angle,Space.WORLD)
  
  xLine.color= new Color3(1,0,0,1);
  yLine.color= new Color3(0,1,0,1);
 }
 // dont use rotation function insted use rotate function as rotation 
 // override the existing rotation while rotate() rotateswith respect to 
 // the existing rotation 
 rotateY(angle=Math.PI/2){
  this.cylinder.rotate(Vector3.Up(),angle,Space.WORLD)
 }
 rotateZ(angle=Math.PI/2){
  this.cylinder.rotate(Vector3.Forward(),angle,Space.WORLD)
 }



 
}
// physics Body
module.exports={createBody,createLine,createPoint,createAxis,
  createText,transparentBody}


  