import content from './lesson06-content.json' with {type:'json'};
export const lesson06={
 schemaVersion:3,
 quiz:content.quiz,
 practices:content.tasks.map(task=>({level:`${task.level} · ${task.title}`,task:task.desc})),
 practice:'12 ta topshiriqni tartib bilan bajaring. Kodni yozib, «Javobni tekshirish» tugmasini bosing. To‘g‘ri ishlagan topshiriq avtomatik belgilanadi.',
 home:'Darsdagi Smart Market loyihasini mustaqil yozing. Matnli narx, miqdor, chegirma va yetkazib berish narxini songa aylantiring. Bo‘sh va noto‘g‘ri qiymatlarni ham tekshiring.'
};
