'use strict';
// Only variant indices cross the wire. No names, colours or asset URLs from peers.
const options = {
  face: ['Лука', 'Марат', 'Ник', 'Роман', 'Лев'],
  tone: ['#de976f','#f4bd96','#bb704c','#85432b','#583120'],
  hair: ['Квифф','Кроп','Кудри','Шапка','Пробор','Пучок','Афро','Помпадур','Федора','Ёжик','Шторки','Волны'],
  dye: ['#2b2022','#60382a','#cd8843','#dfc89f','#b2b1ad','#753841','#372d50','#c2ab96'],
  beard: ['Без бороды','Эспаньолка','Классика','Щетина','Клином','Бакенбарды','Шкиперская'],
  moustache: ['Без усов','Классика','Карандаш','Закрученные','Шеврон','Подкова'],
  glasses: ['Без очков','Тёмные','Круглые','Авиаторы'],
  earring: ['Без серёг','Серьги'],
  top: ['Бомбер 68','Жилет','Олимпийка','Футболка','Смокинг','Водолазка','Поло','Косуха'],
  color: ['#197661','#ab3536','#264e92','#242535','#8c583d','#e3ad49','#ae89bd','#ece0cb','#1e394a','#67253c'],
  pants: ['Чиносы','Карго','Спортивные','Со стрелками'],
  wash: ['#20293a','#4c627a','#625745','#17181f','#c4ac87','#663d36'],
  shoes: ['Кеды','Лоферы','Хайтопы','Челси'],
  shaft: ['Стандарт','Клён','Ясень','Бук','Карбон'],
  butt: ['Стандарт','Орех','Эбен','Палисандр','Нефрит'],
  wrap: ['Стандарт','Табак','Графит','Бордо','Ель'],
  metal: ['Стандарт','Латунь','Платина','Золото','Бирюза'],
};
const woods = [
  ['Орех и латунь','#e0b371','#744125','#241718','#e7ba66','#fff1c6'],
  ['Эбен и платина','#cbc1a7','#27252b','#14151a','#d2d7de','#7dacbd'],
  ['Палисандр и рубин','#dea270','#772736','#311720','#f0c083','#fae2cf'],
  ['Графит и нефрит','#515b61','#123e3c','#101d20','#64d8bf','#e2f5e1']
];
function appearance(source){
  const result = {};
  for(const key of Object.keys(options)){
    const n=key==='moustache'&&source?.moustache==null&&[1,2].includes(source?.beard)?1:source?.[key];
    result[key]=Number.isInteger(n)&&n>=0&&n<options[key].length ? n : 0;
  }
  return result;
}
const skinId = v => Number.isInteger(v)&&v>=0&&v<woods.length ? v : 0;
const themeId = v => v==='day' ? 'day' : 'night';
function finishFor(skin,look){
  return ['shaft','butt','wrap','metal','metal'].map((key,i)=>woods[look[key]?look[key]-1:skin][i+1]);
}
module.exports={appearance,options,woods,skinId,themeId,finishFor};
