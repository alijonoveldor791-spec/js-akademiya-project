export function questionTopic(question,lesson){
 if(question.topic?.id&&question.topic?.name)return question.topic;
 const name=typeof question.topic==='string'?question.topic:question.type||lesson.title;
 // A stable identifier preserves progress when questions are reordered.
 let hash=2166136261;for(const char of name)hash=Math.imul(hash^char.charCodeAt(0),16777619);
 return {id:`topic-${(hash>>>0).toString(16)}`,name};
}
