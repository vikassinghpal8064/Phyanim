import { MeshBuilder, Vector3 } from "@babylonjs/core";
import {createLine} from "../Basics/physicalBody"

class Animation{
    constructor(body,scene){
        this.body= body;
        this.scene=scene;
    }

    animateByEquation(eq){
        consdole.log
    }

    circularMotion(radius){
        console.log("hello this is circle");
        let theta=0;
        
        //console.log(x,y)
        console.log("scene",this.scene)
        this.scene.onBeforeRenderObservable.add(()=>{
            theta+=0.01;
            let x=radius*Math.cos(theta);
       let  y=radius*Math.sin(theta);
            this.body.position.x=x;
            this.body.position.y=y;
        })

    }
    linearMotion(){
     
    }
    ellipticalMotion(majorAxis,minorAxis){
        console.log("hello this is elliptical motion")
        let theta=0;
   
     this.body.position.x=majorAxis*Math.cos(theta);
     this.body.position.y=majorAxis*Math.sin(theta);
     this.scene.onBeforeRenderObservable.add(()=>{
        theta+=0.01;
               let x=majorAxis*Math.cos(theta);
               let y=minorAxis*Math.sin(theta);
        this.body.position.x=x;
     this.body.position.y=y;
     let obj1={x:this.body.position.x,
               y:this.body.position.x,
               z:0
     }
     let obj2={
        x:0,
        y:0,
        z:0
     }
      let line=this.vectorMotion(obj1,obj2);
      //console.log("line",line)
     })
    }
    vectorMotion(point1,point2){
    // let line= MeshBuilder.CreateLines("line1",[new Vector3(point1.x,point1.y,point1.z),new Vector3(point2.x,point2.y,point2.z)])
    // line.color= new Color3(255, 165, 0)
    let line= createLine()
    return line;
    }
}


module.exports={Animation}