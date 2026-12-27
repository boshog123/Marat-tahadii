const W=720,H=1280;
const stages=[
 ['البداية','ابدأ صعودك نحو كميت'],['غدير كميت (الجفرة)','الماء في قلب الطريق'],['بئر الوليدي','تجاوز العقبات حول البئر'],['البلدة التاريخية','بين بيوت مرات القديمة'],['سوق المجلس','اجمع العملات في السوق'],['برحة الشريقي','الطريق يزداد سرعة'],['ساحة العلم','ارفع راية التحدي'],['متحف الحفصية الزراعي','تراث الأرض والزراعة'],['الممر التاريخي التراثي','الطريق الأضيق والأصعب'],['ديوانية آل دعيج','اقتربت من القمة'],['قصر آل دايل','آخر اختبار'],['قمة كميت','🏆 وصلت إلى القمة']
];
let game,scene;
const state={name:'',gender:'male',stage:0,score:0,best:Number(localStorage.getItem('kameetBest')||0),running:false};

function svgData(svg){return 'data:image/svg+xml;charset=utf-8,'+encodeURIComponent(svg)}
function makeSceneSvg(stage){
 const colors=['#9b6a3e','#a87947','#8e633e','#9d7045'];
 const c=colors[stage%colors.length];
 const title=stages[stage][0];
 return `<svg xmlns="http://www.w3.org/2000/svg" width="720" height="1280"><rect width="720" height="1280" fill="#a9d2dc"/><circle cx="560" cy="150" r="58" fill="#ffe5a3"/><path d="M0 570 Q150 470 290 560 T720 530 V1280 H0Z" fill="#d5a76f"/><path d="M0 690 Q170 610 330 690 T720 650 V1280 H0Z" fill="#c49159"/>
 <g fill="#6f9143"><path d="M75 570q-15-100 10-165 8 80 32 128-6-88 58-120-20 85-47 145z"/><path d="M585 560q-10-95 22-160 6 82 32 128-2-90 63-126-22 90-53 150z"/></g>
 <g fill="${c}" stroke="#674224" stroke-width="7"><rect x="105" y="510" width="510" height="240" rx="8"/><path d="M85 520l45-65 45 65 45-65 45 65 45-65 45 65 45-65 45 65 45-65 45 65 45-65 45 65" fill="none"/><rect x="300" y="610" width="120" height="140" fill="#55321f"/></g>
 <g fill="#4b2c1d"><rect x="285" y="555" width="150" height="42" rx="9"/><text x="360" y="585" text-anchor="middle" font-size="25" font-weight="700" fill="#f8dc91">${title}</text></g>
 <g fill="#6f9143"><circle cx="118" cy="505" r="28"/><circle cx="602" cy="505" r="28"/></g>
 <path d="M0 790H720" stroke="#b07c4c" stroke-width="7" opacity=".6"/><path d="M0 910H720" stroke="#b07c4c" stroke-width="7" opacity=".5"/>
 <g fill="#8a5b35"><path d="M0 1020h720v260H0z"/></g><g fill="#f0c45b" opacity=".65"><circle cx="80" cy="1080" r="4"/><circle cx="220" cy="1160" r="5"/><circle cx="520" cy="1040" r="4"/><circle cx="640" cy="1190" r="5"/></g>
 </svg>`;
}
function makeChar(gender){
 const shirt=gender==='male'?'#ffffff':'#efe9dd';
 return `<svg xmlns="http://www.w3.org/2000/svg" width="130" height="180"><circle cx="65" cy="35" r="25" fill="#9a5f3d"/><path d="M40 34q25-42 50 0v-9q-25-23-50 0z" fill="#2f241e"/><rect x="35" y="60" width="60" height="75" rx="18" fill="${shirt}" stroke="#5b3824" stroke-width="5"/><path d="M35 82L10 112" stroke="#9a5f3d" stroke-width="12" stroke-linecap="round"/><path d="M95 82l25 30" stroke="#9a5f3d" stroke-width="12" stroke-linecap="round"/><path d="M50 135l-8 32M80 135l8 32" stroke="#3d2b22" stroke-width="13" stroke-linecap="round"/><circle cx="56" cy="35" r="3"/><circle cx="74" cy="35" r="3"/><path d="M58 47q7 7 14 0" fill="none" stroke="#5b3824" stroke-width="3"/></svg>`;
}

class Boot extends Phaser.Scene{
 constructor(){super('Boot')}
 preload(){
  for(let i=0;i<stages.length;i++) this.load.image('bg'+i,svgData(makeSceneSvg(i)));
  this.load.image('male',svgData(makeChar('male')));this.load.image('female',svgData(makeChar('female')));
 }
 create(){scene=this;game=this.game;this.showMenu()}
 showMenu(){
  const s=this; s.children.removeAll();
  s.add.image(W/2,H/2,'bg0').setDisplaySize(W,H);
  const overlay=s.add.rectangle(W/2,H/2,720,1280,0x3a2114,.72);
  s.add.text(W/2,185,'تحدي كميت',{fontFamily:'Arial',fontSize:70,fontStyle:'bold',color:'#f5c84b',stroke:'#3a2114',strokeThickness:10}).setOrigin(.5);
  s.add.text(W/2,260,'من مرات إلى قمة كميت',{fontSize:30,color:'#fff0d0'}).setOrigin(.5);
  const panel=s.add.rectangle(W/2,600,600,510,0x5a3824,1).setStrokeStyle(5,0xd4a85b);
  s.add.text(W/2,410,'اكتب اسمك',{fontSize:34,color:'#fff'}).setOrigin(.5);
  const input=document.createElement('input'); input.type='text';input.placeholder='اسم اللاعب';input.maxLength=18;
  Object.assign(input.style,{position:'absolute',left:'50%',top:'39%',transform:'translateX(-50%)',width:'68%',height:'62px',fontSize:'28px',textAlign:'center',borderRadius:'18px',border:'4px solid #d4a85b',background:'#fff8e8',color:'#3a2114',outline:'none',zIndex:10});document.body.appendChild(input);this._input=input;
  s.add.text(W/2,570,'اختر الشخصية',{fontSize:34,color:'#fff'}).setOrigin(.5);
  const m=s.add.image(220,720,'male').setScale(.85).setInteractive({useHandCursor:true});
  const f=s.add.image(500,720,'female').setScale(.85).setInteractive({useHandCursor:true});
  const mt=s.add.text(220,835,'رجل',{fontSize:30,color:'#fff'}).setOrigin(.5);const ft=s.add.text(500,835,'امرأة',{fontSize:30,color:'#fff'}).setOrigin(.5);
  const select=(g)=>{state.gender=g;m.setAlpha(g==='male'?1:.45);f.setAlpha(g==='female'?1:.45)};select('male');m.on('pointerdown',()=>select('male'));f.on('pointerdown',()=>select('female'));
  const btn=s.add.rectangle(W/2,960,500,110,0xf6c84d,1).setInteractive({useHandCursor:true}).setStrokeStyle(4,0x8a5a2e);
  s.add.text(W/2,960,'ابدأ التحدي',{fontSize:42,fontStyle:'bold',color:'#3a2114'}).setOrigin(.5);
  btn.on('pointerdown',()=>{state.name=input.value.trim()||'لاعب كميت';input.remove();s.startGame()});
  s.add.text(W/2,1065,`أفضل نتيجة: ${state.best}`,{fontSize:25,color:'#ffe8b2'}).setOrigin(.5);
 }
 startGame(){state.stage=0;state.score=0;state.running=true;this.scene.start('Runner')}
}

class Runner extends Phaser.Scene{
 constructor(){super('Runner')}
 create(){
  this.speed=260;this.distance=0;this.lane=1;this.spawnTimer=0;this.coins=[];this.obs=[];
  this.bg=this.add.image(W/2,H/2,'bg0').setDisplaySize(W,H);
  this.player=this.add.image(120,1030,state.gender).setScale(.72);this.player.setDepth(5);
  this.physics.add.existing(this.player);this.player.body.setSize(70,150).setOffset(30,20);
  this.cursors=this.input.keyboard?.createCursorKeys();
  this.left=this.add.rectangle(120,1160,200,150,0x000000,.08).setInteractive();this.right=this.add.rectangle(600,1160,200,150,0x000000,.08).setInteractive();
  this.left.on('pointerdown',()=>this.move(-1));this.right.on('pointerdown',()=>this.move(1));
  this.jumpBtn=this.add.rectangle(360,1160,210,150,0xf6c84d,.85).setInteractive();this.add.text(360,1160,'قفز',{fontSize:32,fontStyle:'bold',color:'#3a2114'}).setOrigin(.5);this.jumpBtn.on('pointerdown',()=>this.jump());
  this.hud=this.add.rectangle(360,65,650,90,0x3a2114,.88).setStrokeStyle(3,0xd4a85b);
  this.scoreText=this.add.text(60,42,'النقاط: 0',{fontSize:28,color:'#fff'});this.stageText=this.add.text(360,42,stages[state.stage][0],{fontSize:30,fontStyle:'bold',color:'#f6c84d'}).setOrigin(.5);this.nameText=this.add.text(660,42,state.name,{fontSize:24,color:'#fff'}).setOrigin(1,0);
  this.input.on('pointerdown',p=>{if(p.y>980)return;if(p.x<W/2)this.move(-1);else this.move(1)});
 }
 move(dir){this.lane=Phaser.Math.Clamp(this.lane+dir,0,2);this.tweens.add({targets:this.player,x:120+this.lane*240,duration:120,ease:'Power2'})}
 jump(){if(this.player.y>900){this.tweens.add({targets:this.player,y:820,duration:230,yoyo:true,ease:'Sine.inOut'})}}
 spawn(){const lane=Phaser.Math.Between(0,2);const type=Phaser.Math.Between(0,1);let o;
  if(type===0){o=this.add.rectangle(120+lane*240,-50,100,90,0x4b2c1d).setStrokeStyle(6,0xd4a85b)}
  else {o=this.add.circle(120+lane*240,-50,28,0xf6c84d).setStrokeStyle(4,0xfff0a0)}
  o.lane=lane;o.kind=type;o.y=-60;this.obs.push(o);
 }
 update(t,dt){if(!state.running)return;const d=dt/1000;this.distance+=this.speed*d;this.scoreText.setText(`النقاط: ${state.score}`);this.spawnTimer-=d;
  if(this.spawnTimer<=0){this.spawn();this.spawnTimer=Math.max(.45,1.15-state.stage*.05)}
  for(let i=this.obs.length-1;i>=0;i--){const o=this.obs[i];o.y+=this.speed*d*(1+state.stage*.06);if(o.kind===1)o.rotation+=d*3;if(o.y>1350){o.destroy();this.obs.splice(i,1);continue}
   const same=Math.abs(o.x-this.player.x)<65;const hitY=Math.abs(o.y-this.player.y)<95;
   if(same&&hitY){if(o.kind===1){state.score+=100;o.destroy();this.obs.splice(i,1)}else if(this.player.y>900){this.gameOver();return}}
  }
  if(this.distance>9000+state.stage*250){if(state.stage<stages.length-1){state.stage++;this.distance=0;this.speed+=35;this.bg.setTexture('bg'+state.stage);this.stageText.setText(stages[state.stage][0]);this.showStageToast()}else this.finish()}
 }
 showStageToast(){const r=this.add.rectangle(360,430,620,180,0x3a2114,.94).setDepth(20);const a=this.add.text(360,405,`المرحلة ${state.stage+1}`,{fontSize:32,color:'#f6c84d',fontStyle:'bold'}).setOrigin(.5).setDepth(21);const b=this.add.text(360,455,stages[state.stage][0],{fontSize:38,color:'#fff'}).setOrigin(.5).setDepth(21);this.time.delayedCall(1000,()=>{r.destroy();a.destroy();b.destroy()})}
 gameOver(){state.running=false;this.add.rectangle(360,640,620,360,0x3a2114,.96).setDepth(30);this.add.text(360,535,'انتهت المحاولة',{fontSize:48,fontStyle:'bold',color:'#f6c84d'}).setOrigin(.5).setDepth(31);this.add.text(360,610,`نتيجتك ${state.score}`,{fontSize:34,color:'#fff'}).setOrigin(.5).setDepth(31);const b=this.add.rectangle(360,720,420,90,0xf6c84d).setInteractive().setDepth(31);this.add.text(360,720,'إعادة المحاولة',{fontSize:32,fontStyle:'bold',color:'#3a2114'}).setOrigin(.5).setDepth(32);b.on('pointerdown',()=>this.scene.restart())}
 finish(){state.running=false;state.score+=1000;state.best=Math.max(state.best,state.score);localStorage.setItem('kameetBest',state.best);this.add.rectangle(360,640,650,470,0x3a2114,.97).setDepth(30);this.add.text(360,500,'🏆 قمة كميت',{fontSize:54,fontStyle:'bold',color:'#f6c84d'}).setOrigin(.5).setDepth(31);this.add.text(360,585,`مبروك ${state.name}!`,{fontSize:36,color:'#fff'}).setOrigin(.5).setDepth(31);this.add.text(360,650,`النتيجة: ${state.score}`,{fontSize:34,color:'#fff'}).setOrigin(.5).setDepth(31);const b=this.add.rectangle(360,770,440,95,0xf6c84d).setInteractive().setDepth(31);this.add.text(360,770,'العودة للبداية',{fontSize:32,fontStyle:'bold',color:'#3a2114'}).setOrigin(.5).setDepth(32);b.on('pointerdown',()=>this.scene.start('Boot'))}
}

const config={type:Phaser.AUTO,width:W,height:H,parent:'game',backgroundColor:'#3a2114',scale:{mode:Phaser.Scale.FIT,autoCenter:Phaser.Scale.CENTER_BOTH},physics:{default:'arcade',arcade:{debug:false}},scene:[Boot,Runner]};
new Phaser.Game(config);
