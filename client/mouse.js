// Locked movement is relative. Without a lock, start a new sequence of
// canvas coordinates every time the pointer comes back from a dialog or HUD.
export class LookMotion {
  constructor(){this.reset()}

  reset(){
    this.locked=null;
    this.peak=0;
  }

  sample(e,locked,width,height,scale=1){
    const {clientX:x,clientY:y,timeStamp:t}=e;
    const first=this.locked!==locked;
    const fresh=first||t-this.time>180;
    const dx=locked?e.movementX:x-this.x;
    const dy=locked?e.movementY:y-this.y;
    this.x=x;this.y=y;this.time=t;this.locked=locked;
    if(first&&!locked)return null;
    const peak=Math.max(Math.abs(dx),Math.abs(dy))*Math.max(1,scale);
    if(!peak||!Number.isFinite(peak))return null;

    // A browser warp to the centre or top left can arrive as physical
    // motion. Discard discontinuities before applying the user's sensitivity.
    const warp=locked&&peak>24&&(
      Math.abs(x+dx-width/2)<2&&Math.abs(y+dy-height/2)<2||
      Math.abs(x+dx)<2&&Math.abs(y+dy)<2);
    // A bad event must never raise the threshold for the return jump.
    // Bound a single hardware report, not a whole frame of legitimate motion.
    const limit=fresh?96:Math.min(192,Math.max(128,this.peak*3));
    if(warp||peak>limit){this.peak=0;return null}
    this.peak=peak;
    return [dx,dy];
  }
}

export class MouseCapture {
  constructor(scene,wanted,changed){
    this.scene=scene;
    this.wanted=wanted;
    this.changed=changed;
    this.motion=new LookMotion();
    this.raw=true;
    this.waiting=false;
    this.pending=null;
    document.addEventListener('pointerlockchange',()=>{
      if(document.pointerLockElement===scene)this.pending=null;
      this.motion.reset();
      changed();
    });
    // Old browsers report failures only through an event. Modern ones
    // also reject the promise, which tells us when to retry without raw input.
    document.addEventListener('pointerlockerror',()=>{
      if(this.pending&&!this.pending.promise){this.pending=null;changed()}
    });
  }

  release(){
    this.pending=null;
    this.waiting=!!this.scene.requestPointerLock;
    this.motion.reset();
    if(document.pointerLockElement===this.scene)document.exitPointerLock();
  }

  request(){
    if(this.pending||document.pointerLockElement||!this.scene.requestPointerLock||
        document.hidden||!document.hasFocus()||!this.wanted())return;
    this.waiting=false;
    this.motion.reset();
    const attempt=this.pending={};
    const failed=error=>{
      if(this.pending!==attempt)return;
      this.pending=null;
      if(this.raw&&(error.name==='NotSupportedError'||error.name==='TypeError')){
        this.raw=false;
        this.request();
      }else this.changed();
    };
    try{
      attempt.promise=this.raw?this.scene.requestPointerLock({unadjustedMovement:true}):this.scene.requestPointerLock();
      attempt.promise?.catch(failed);
    }catch(error){failed(error)}
  }
}
