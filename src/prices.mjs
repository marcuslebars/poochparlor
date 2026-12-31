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
 {id:'nails',name:'Nail trim',d:'Clipped back to a comfortable length.',p:[15,20]},{id:'grind',name:'Nail trim and grind',d:'Clipped, then ground smooth so there are no sharp edges.',p:[25,25]},{id:'polish',name:'Nail painting',d:'A coat of colour on each nail.',p:[10,10]},
 {id:'eyes',name:'Eye and mouth clean',d:'The fur around the eyes and mouth, cleaned up.',p:[15,15]},{id:'shed',name:'De-shedding',d:'Loose undercoat brushed out, so less of it lands on your floor.',p:[20,30]},{id:'mats',name:'Mat removal',d:'Knots worked out or clipped away. Heavier matting costs more.',p:[20,45]},
 {id:'ears',name:'Ear cleaning',d:'Dirt and wax cleaned out of the ears.',p:[10,10]},{id:'pluck',name:'Ear plucking',d:'Extra hair removed from inside the ears, for dogs that grow it.',p:[10,10]},{id:'teeth',name:'Teeth brushing',d:'A brush between visits to the vet, not a replacement for a dental cleaning.',p:[15,15]},
 {id:'gland',name:'Anal gland expression',d:'For dogs who can’t empty them on their own. Scooting is a common sign.',p:[15,15]},{id:'medicated',name:'Medicated bath',d:'A bath with medicated shampoo, for irritated skin.',p:[20,35]},
 {id:'shampoo',name:'Specialty shampoo',p:[5,10],note:'Oatmeal, whitening or antifungal/antibacterial',d:'Oatmeal, whitening or antifungal/antibacterial.'}];
// How the single services are grouped on the services page, and what a full groom or tidy up already covers.
export const groups=[['Nails',['nails','grind','polish']],['Coat and skin',['shed','mats','shampoo','medicated']],['Eyes and ears',['eyes','ears','pluck']],['Hygiene',['teeth','gland']]];
export const covered=['nails','grind','shed','ears','pluck'];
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
