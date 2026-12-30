// Client's price list. Change prices here only: pages, estimator and structured data all read this.
export const sizes=[
 {id:'small',name:'Small',lbs:'5–25 lbs',max:25,dog:'shihtzu',full:[65,75],tidy:[40,55]},
 {id:'medium',name:'Medium',lbs:'26–50 lbs',max:50,dog:'beagle',full:[75,85],tidy:[55,70]},
 {id:'large',name:'Large',lbs:'51–80 lbs',max:80,dog:'dalmatian',full:[85,95],tidy:[70,85]},
 {id:'xl',name:'Extra large',lbs:'81+ lbs',max:Infinity,dog:'dane',full:[95,105],tidy:[85,100]}];
export const included={
 full:['Bath','Blow dry','Brush and de-shedding','Full body clip and style','Nail trim or grind','Ear clean, plucked if needed','Cologne finish'],
 tidy:['Bath','Blow dry','Brush and de-shedding','Face and sanitary trim','Nail trim or grind','Ear clean, plucked if needed','Cologne finish']};
export const single=[
 {id:'nails',name:'Nail trim',p:[15,20]},{id:'grind',name:'Nail trim and grind',p:[25,25]},{id:'polish',name:'Nail painting',p:[10,10]},
 {id:'eyes',name:'Eye and mouth clean',p:[15,15]},{id:'shed',name:'De-shedding',p:[20,30]},{id:'mats',name:'Mat removal',p:[20,45]},
 {id:'ears',name:'Ear cleaning',p:[10,10]},{id:'pluck',name:'Ear plucking',p:[10,10]},{id:'teeth',name:'Teeth brushing',p:[15,15]},
 {id:'gland',name:'Anal gland expression',p:[15,15]},{id:'medicated',name:'Medicated bath',p:[20,35]},
 {id:'shampoo',name:'Specialty shampoo',p:[5,10],note:'Oatmeal, whitening or antifungal/antibacterial'}];
export const addons=[
 {id:'polish',name:'Nail painting',p:[5,5]},{id:'teeth',name:'Teeth brushing',p:[10,10]},{id:'gland',name:'Anal gland expression',p:[10,10]},
 {id:'shampoo',name:'Specialty shampoo',p:[5,5],note:'Oatmeal, whitening or antifungal/antibacterial'}];
export const puppy={p:[50,60],includes:['Bath','Brush out','Nail trim','Ear clean, plucked if needed','Eye trim','Sanitary shave','Feet and pad trim']};
export const cats=[
 {id:'lion',name:'Lion cut',p:[60,90],includes:['Lion cut or body shave','Sanitary shave','Nails clipped','Ears cleaned']},
 {id:'cattidy',name:'Tidy up',p:[50,75],includes:['Brushing and knot removal','Sanitary shave','Nail trim','Ear cleaning','Light trim and tidy']},
 {id:'brush',name:'Brush out',p:[30,55],includes:['Brush out','Mats removed','Nails trimmed','Ears cleaned']}];
// What Hannah needs to know before a visit. Shown on the site and offered as tick boxes in the estimator.
export const know=[
 {id:'health',name:'Health conditions',full:'Any health conditions or issues'},{id:'react',name:'Aggression or reactivity',full:'Aggression or reactivity'},
 {id:'allergy',name:'Allergies or sensitivities',full:'Sensitivities or allergies'},{id:'nervous',name:'Nervous or fearful',full:'If they’re nervous or fearful'}];
export const flea=20;
export const money=([a,b])=>a===b?`$${a}`:`$${a}–${b}`;
