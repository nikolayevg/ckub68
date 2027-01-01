import {appearance,options,woods,skinId} from '../profiles.cjs';
import {$,previewCue} from './panels.js';
import {icon} from './icons.js';

export function saved(key,fallback){
  try{return JSON.parse(localStorage.getItem('club68:'+key))??fallback}catch{return fallback}
}
export function store(key,value){
  try{localStorage.setItem('club68:'+key,JSON.stringify(value));return true}catch{return false}
}

const groups={
  face:{face:'Лицо',tone:'Кожа',hair:'Причёска',dye:'Волосы',beard:'Борода',moustache:'Усы',glasses:'Очки',earring:'Серьги'},
  clothes:{top:'Верх',color:'Цвет верха',pants:'Брюки',wash:'Цвет брюк',shoes:'Обувь'},
  cue:{skin:'Отделка',shaft:'Древко',butt:'Турняк',wrap:'Обмотка',metal:'Вставки'}
};
const cueFields=['shaft','butt','wrap','metal'];
const labels=(key)=>key==='skin'?woods.map(w=>w[0]):options[key];
const original=()=>Object.fromEntries(cueFields.map(key=>[key,0]));
const swatchNames={
  dye:['Шоколад','Каштан','Рыжий','Блонд','Седой','Вишня','Слива','Пепельный'],
  tone:['Медовый','Светлый','Карамель','Ореховый','Тёмный'],
  color:['Изумруд','Вишня','Сапфир','Графит','Корица','Шафран','Сирень','Слоновая кость','Глубокий синий','Марсала'],
  wash:['Синие','Джинсовые','Хаки','Чёрные','Песочные','Терракота']
};

export class Closet {
  constructor(back){
    const value=saved('style',null);
    this.look=appearance(value?.look);
    let wood=0;
    try{wood=['Орех · латунь','Эбен · платина','Палисандр · рубин','Графит · нефрит']
      .indexOf(localStorage.getItem('club68:wood'))}catch{}
    this.skin=skinId(value?.skin??wood);
    this.turn=0;
    this.preview=-10;
    this.tab='clothes';
    this.draft=null;
    for(const button of $('tabs').children){
      button.onclick=()=>{
        this.tab=button.dataset.tab;
        this.fields();
      };
    }
    $('leaveWardrobe').onclick=()=>{this.cancel();back()};
    $('saveStyle').onclick=()=>{
      this.look=this.draft.look;
      this.skin=this.draft.skin;
      this.save();
      this.cancel();
      back(true);
    };
    $('randomStyle').onclick=()=>{
      const pick=k=>Math.floor(Math.random()*labels(k).length);
      for(const field in options)this.draft.look[field]=pick(field);
      this.draft.skin=pick('skin');
      this.fields();
    };
    $('turnLeft').onclick=()=>this.turn-=Math.PI/4;
    $('turnRight').onclick=()=>this.turn+=Math.PI/4;
    $('previewAction').onclick=()=>this.toggleSmoke();
    $('wood').onclick=()=>this.picker();
    $('shut').onclick=()=>$('case').close();
  }

  save(){
    return store('style',{look:this.look,skin:this.skin});
  }

  get selected(){
    return this.draft??this;
  }

  open(){
    this.turn=0;
    this.draft={look:{...this.look},skin:this.skin};
    this.fields();
  }

  cancel(){
    this.draft=null;
    this.preview=-10;
    this.turn=0;
  }

  toggleSmoke(){
    const t=performance.now()/1000;
    this.preview=t-this.preview<4.6?-10:t;
  }

  set(key,n){
    const draft=this.draft;
    if(key==='skin'){
      draft.skin=n;
      Object.assign(draft.look,original());
    }else draft.look[key]=n;
    this.refresh();
  }

  fields(){
    const box=$('options');
    box.replaceChildren();
    for(const button of $('tabs').children)button.setAttribute('aria-pressed',String(button.dataset.tab===this.tab));
    if(this.tab==='cue'){
      const preview=document.createElement('div');
      preview.className='cueSample';
      preview.innerHTML='<canvas aria-label="Образец кия"></canvas>';
      box.append(preview);
    }
    for(const [key,name] of Object.entries(groups[this.tab])){
      const row=document.createElement('div');
      row.className='setting';
      row.dataset.field=key;
      row.innerHTML='<span>'+name+'</span><div class="row"></div>';
      const controls=row.lastChild;
      if(swatchNames[key]){
        controls.classList.add('swatches');
        labels(key).forEach((value,i)=>{
          const swatch=document.createElement('button');
          swatch.className='swatch';
          swatch.setAttribute('aria-label',name+' · '+swatchNames[key][i]);
          swatch.title=swatchNames[key][i];
          swatch.style.setProperty('--swatch',value);
          swatch.onclick=()=>this.set(key,i);
          controls.append(swatch);
        });
      }else{
        const value=document.createElement('span');
        value.className='value';
        value.setAttribute('aria-live','polite');
        for(const sign of [-1,1]){
          const arrow=document.createElement('button');
          arrow.className='stepper';
          arrow.setAttribute('aria-label',name+(sign<0?' · Назад':' · Вперёд'));
          arrow.innerHTML=icon(sign<0?'prev':'next');
          arrow.onclick=()=>{
            const n=labels(key).length;
            const old=key==='skin'?this.draft.skin:this.draft.look[key];
            this.set(key,(old+sign+n)%n);
          };
          controls.append(arrow);
          if(sign<0)controls.append(value);
        }
      }
      box.append(row);
    }
    box.scrollTop=0;
    this.refresh();
  }

  refresh(){
    const {look,skin}=this.draft;
    for(const row of $('options').querySelectorAll('[data-field]')){
      const key=row.dataset.field;
      const index=key==='skin'?skin:look[key];
      const label=row.querySelector('.value');
      if(label)label.textContent=labels(key)[index];
      else row.querySelectorAll('button').forEach((b,i)=>b.setAttribute('aria-pressed',String(i===index)));
    }
    if(this.tab==='cue')previewCue($('options').querySelector('canvas'),skin,look);
  }

  picker(){
    const box=$('woods');
    box.replaceChildren();
    woods.forEach(([name],i)=>{
      const b=document.createElement('button'),cv=document.createElement('canvas');
      b.textContent=name;
      b.setAttribute('aria-pressed',String(i===this.skin));
      b.append(cv);
      box.append(b);
      previewCue(cv,i,original());
      b.onclick=()=>{
        this.skin=i;
        Object.assign(this.look,original());
        this.save();
        $('case').close();
      };
    });
    $('case').showModal();
  }
}
