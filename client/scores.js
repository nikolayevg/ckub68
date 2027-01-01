import {saved,store} from './closet.js';

export function storedScore(kind,value){
  const key='score:'+kind;
  const previous=saved(key,null);
  if(value==null)return previous;
  if(previous==null||(kind==='darts'?value>previous:value<previous)){
    store(key,value);
    return value;
  }
  return previous;
}
