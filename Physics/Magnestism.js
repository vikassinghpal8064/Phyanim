import { Vector3 } from "@babylonjs/core";
import {createBody} from "../Basics/physicalBody"
import { Vector2,Vector3 ,Vector4} from "@babylonjs/core";


// this is the normal BarMagnet
class BarMagnetism {

 constructor(dimensions={length:0.10,width:0.3,height:0.10},poleStrength=5){
    
 this.poleStrength=poleStrength
 this.dimensions=dimensions
 this.length=dimensions.length;
 this.bredth=dimensions.bredth;
 this.height=dimensions.height;
 }
 // dimension length, bredth, height
 // createBody also excepts position as an 3rd Argument
 createBarMagnet(){
    return createBody("box",this.dimensions)
 }
 createMagneticField(point={x:1,y:1}){
 let magneticMoment = this.poleStrength*this.length; 
 if(Object.keys(this.dimensions.position).length>0){

 }
 else{
    let position1 = new Vector3(0,0,0);
    let position2 = new Vector3(point.x,point.y,0)
    let positionVector= Vector3.Distance(position1,position2);
    let magneticMoment = this.poleStrength*this.length; 
    let theta = Vector3.GetAngleBetweenVectors(Vector3(0,0,this.length),position2,Vector3(0,0,1))
    let cosTheta= Math.cos(theta)
    let sinTheta= Math.sin(theta)
    let magneticFieldParallel= (4*Math.PI*Math.pow(10,-7)*2*magneticMoment*cosTheta)/Math.pow(positionVector,3);
    let magneticFieldPerpendicular=(4*Math.PI*Math.pow(10,-7)*magneticMoment*sinTheta)/Math.pow(positionVector,3);
    

    let netMagneticField= Math.SQRT2(Math.pow(magneticFieldParallel,2)+Math.pow(magneticFieldPerpendicular,2))
    
 }
 }
}


module.exports={BarMagnetism}