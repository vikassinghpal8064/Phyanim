import { Engine, Scene, ArcRotateCamera, HemisphericLight, MeshBuilder, Vector3, UniversalCamera, VirtualJoysticksCamera 
  ,Matrix,TransformNode ,
} from "@babylonjs/core";
import * as GUI from "@babylonjs/gui";
let canvas=null
let engine = null
let  scene =null
let camera=null

// this function is udsed for thecreation of camera, scene and light
function setupGround(canvas1){
  canvas=canvas1
 engine = new Engine(canvas, true);
 scene = new Scene(engine);
camera = new ArcRotateCamera("Camera", 0, 0.01, 20, new Vector3(0, 0, 0), scene);

camera.attachControl(canvas, true);

const light = new HemisphericLight("light", new Vector3(0, 0, 1), scene);

//const sphere = MeshBuilder.CreateSphere("sphere", { diameter: 1 }, scene);
return {light:light,
  camera:camera,
  engine:engine,
  scene:scene
};
}

function renderScene(){
engine.runRenderLoop(() => {
  scene.render();
});
}
let createRotationControls=()=>{
  const guiTexture = GUI.AdvancedDynamicTexture.CreateFullscreenUI("UI");
  const createButton = (text, onClick) => {
      const button = GUI.Button.CreateSimpleButton(text, text);
      button.width = "150px";
      button.height = "40px";
      button.color = "white";
      button.background = "black";
      button.cornerRadius = 10;
      button.onPointerDownObservable.add(onClick);
      guiTexture.addControl(button);
      return button;
  };
  const panel = new GUI.StackPanel();
  panel.verticalAlignment = GUI.Control.VERTICAL_ALIGNMENT_BOTTOM;
  guiTexture.addControl(panel);
  
  const rotateX = createButton("Rotate X", () => { camera.beta += 0.1; });
  const rotateY = createButton("Rotate Y", () => { camera.alpha += 0.1; });

  
  // const rotateZ = createButton("Rotate Z", () => {
  //   camera.setTarget(Vector3.TransformCoordinates(camera.target, Matrix.RotationZ(0.1)));
  
  //   camera.setTarget( Vector3.TransformCoordinates(camera.target, Matrix.RotationZ(0.1)));
  // });
  // Step 1: Create a pivot node and attach camera
const pivot = new TransformNode("pivot", scene);
camera.parent = pivot;
camera.setTarget( Vector3.TransformCoordinates(camera.target, Matrix.RotationZ(0.1)));


// Step 2: Update rotateZ to spin around global Z-axis
const rotateZ = createButton("Rotate Z", () => {
    pivot.rotation.z += 0.1;
});


  
  panel.addControl(rotateX);
  panel.addControl(rotateY);
  panel.addControl(rotateZ);
  
}

module.exports={renderScene,setupGround, createRotationControls,engine , scene}


