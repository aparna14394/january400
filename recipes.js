// Original household recipes. All grains/pulses are dry weights unless explicitly cooked.
const recipes={},babyRecipes={};
function R(names,ingredients,steps,min=15,photo='a:10',target=recipes){for(const name of names.split('|'))target[name.toLowerCase()]={ing:ingredients.split(';').filter(Boolean).map(x=>{let [name,q,unit='g']=x.split(':');return {name,q:+q,unit}}),steps:steps.split('|').map(x=>{let [pic,mins,...desc]=x.split('~');return {pic,mins:+mins,text:desc.join('~')}}),min,photo}}
const rice='Cook rinsed rice with water according to package directions until tender.',roti='Mix atta with water into soft dough, roll thin rotis and cook both sides on a hot tawa.',masala='Heat a little oil, sauté chopped onion and ginger-garlic, then add tomato and cook until soft.';
R('Idli, chutney|Idli','Batter:300','s:8~2~Grease molds and pour in batter.|s:9~12~Steam until a skewer comes out clean.|a:0~1~Serve warm with existing chutney or podi.',5,'a:0');
R('Dosa, chutney|Dosa','Batter:300','s:10~2~Heat tawa and spread batter thinly.|s:10~4~Drizzle oil and cook until the edges lift; flip if needed.|a:1~1~Serve with chutney.',10,'a:1');
R('Masala dosa','Batter:300;Potatoes:200;Onions:50','s:7~10~Boil potatoes until soft, mash and sauté with onion, mustard and turmeric.|s:10~4~Spread batter on tawa and cook until crisp.|a:1~1~Fill dosa with potato masala and fold.',15,'a:1');
R('Uttapam','Batter:300;Onions:50;Tomatoes:60','s:0~3~Finely chop onion and tomato.|s:10~5~Pour thick batter, scatter vegetables, cover and cook; flip until cooked through.|a:2~1~Serve with chutney.',10,'a:2');
R('Butter toast, milk','Bread:4:slices;Butter:15;Milk:250:ml','a:3~3~Toast bread and spread Amul butter.|a:3~1~Pour milk and serve.',5,'a:3');
R('Butter toast','Bread:4:slices;Butter:15','a:3~3~Toast bread until golden.|a:3~1~Spread Amul butter and serve.',5,'a:3');
for(const [n,extras] of Object.entries({'Cheese toast':'Amul cheese:60','Grilled cheese':'Amul cheese:80','Cheese sandwich':'Amul cheese:60;Tomatoes:80','Bombay cheese sandwich':'Amul cheese:60;Potatoes:100;Cucumbers:80;Tomatoes:80','Cheese corn sandwich':'Amul cheese:60;Corn:80','Masala sandwich':'Potatoes:150;Onions:50;Tomatoes:60','Tomato cucumber sandwich':'Tomatoes:100;Cucumbers:100','Paneer sandwich':'Paneer:150;Tomatoes:80','Chickpea cheese sandwich':'Chickpeas:60;Amul cheese:40;Tomatoes:80'})){
 R(n,'Bread:4:slices;'+extras,'s:0~3~Prepare the listed filling: cook potatoes or chickpeas thoroughly if included, soften corn, slice vegetables or crumble paneer.|a:4~3~Layer filling on bread with optional chutney; season to taste.|a:4~3~Toast if desired, cut and serve.',10,'a:4')}
R('Poha','Poha:150;Onions:60;Carrots:60;Lemons:1:each','s:4~2~Rinse poha briefly and drain.|s:1~4~Heat oil, mustard seeds, onion and finely diced carrots; cook until tender.|a:5~3~Add poha and turmeric, cover briefly. Finish with lemon.',10,'a:5');
R('Cereal, milk','Cereal:80;Milk:400:ml','a:7~1~Divide cereal into bowls.|a:7~1~Add milk and serve.',2,'a:7');
R('Chole, jeera rice','Chickpeas:150;Rice:150;Onions:100;Tomatoes:150','s:6~0~Soak chickpeas overnight in the fridge; drain and cook until completely tender. Start rice with cumin.|s:1~5~'+masala+'|s:2~3~Reserve a plain portion before adding salt and chole masala.|s:3~10~Add chickpeas and water and simmer.|a:8~1~Serve with jeera rice.',20,'a:8');
R('Chole, roti','Chickpeas:150;Atta:150;Onions:100;Tomatoes:150','s:6~0~Soak and fully cook chickpeas.|s:2~8~'+masala+' Add chole masala.|s:3~10~Simmer chickpeas and gravy; '+roti+'|a:8~1~Serve hot.',25,'a:8');
R('Chole rice','Rice:0','a:8~3~Use the reserved chole and rice from last night only if cooled promptly and refrigerated.|s:3~4~Reheat to steaming hot (165°F), then serve. If unavailable, make fresh quick moong dal rice.',5,'a:8');
R('Chole wrap|Chickpea wrap','Chickpeas:100;Tortillas:2:each;Cucumbers:80;Tomatoes:80','s:6~0~Use thoroughly cooked chickpeas; thaw safely in the fridge if frozen.|s:0~3~Chop cucumber and tomato; mash chickpeas lightly with lemon and spices.|a:4~3~Warm tortillas, fill and roll.',8,'a:4');
R('Chickpea salad, toast','Chickpeas:100;Cucumbers:100;Tomatoes:100;Bread:4:slices','s:6~0~Fully cook soaked chickpeas or use already prepared portions.|s:0~4~Chop vegetables, toss with chickpeas and lemon.|a:4~3~Toast bread and serve alongside.',8,'a:4');
for(const n of ['Rajma chawal','Rajma, rice','Rajma rice','Mexican rajma bowls'])R(n,'Rajma:150;Rice:150;Onions:100;Tomatoes:150'+(n.includes('Mexican')?';Avocados:100':''),'s:6~0~Soak rajma overnight; discard soaking water. Boil vigorously in fresh water at least 30 minutes, then simmer until fully tender. Do not slow-cook raw rajma.|s:2~8~'+masala+'|s:3~10~Combine cooked rajma and spices; simmer. '+rice+'|'+(n.includes('Mexican')?'b:14~1~Top rice bowl with beans and avocado.':'a:9~1~Serve with rice.'),20,n.includes('Mexican')?'b:14':'a:9');
for(const [n,d,side] of [['Masoor dal, rice','Masoor dal','Rice'],['Dal chawal','Masoor dal','Rice'],['Dal tadka, rice','Toor dal','Rice'],['Chana dal, roti','Chana dal','Atta']])R(n,d+':100;'+side+':150;Tomatoes:100;Onions:60','s:4~2~Rinse the measured dal; soak chana dal if time permits.|s:5~18~Cook dal in water until completely soft; reserve unsalted baby portion.|s:1~5~Temper cumin and onion in ghee, add tomato and spices, then stir into dal. '+(side==='Rice'?rice:roti)+'|a:10~1~Serve hot.',15,'a:10');
for(const [n,d] of [['Moong khichdi','Moong dal'],['Masoor khichdi','Masoor dal']])R(n,d+':100;Rice:130;Mixed vegetables:180','s:4~3~Rinse rice and dal; chop vegetables.|s:5~20~Cook with water until very soft. Reserve Noa’s portion before salt and chilli.|a:11~2~Finish adult portion with cumin and ghee.',10,'a:11');
for(const n of ['Spinach tomato pasta','Garlic spinach pasta','Creamy tomato pasta'])R(n,'Pasta:180;Spinach:100;Tomatoes:180'+(n.includes('Creamy')?';Milk:100:ml':''),'s:13~10~Boil pasta until tender. Reserve some cooking water.|s:2~7~Sauté garlic and tomato, wilt spinach. '+(n.includes('Creamy')?'Add milk over low heat.':'Season to taste.')+'|s:14~3~Toss pasta with sauce; loosen with cooking water.|a:12~1~Serve warm.',15,'a:12');
R('Pasta leftovers','','a:12~1~Check yesterday’s reserved pasta was cooled promptly and refrigerated.|s:14~4~Reheat to 165°F or steaming hot throughout, adding a splash of water. If none, cook fresh pasta.',5,'a:12');
for(const [n,v,extra] of [['Aloo gobi, roti, curd','Cauliflower:200;Potatoes:250','Yogurt:100'],['Aloo gobi wrap','Cauliflower:150;Potatoes:150','Tortillas:2:each'],['Aloo beans, roti, dal','Green beans:200;Potatoes:200','Moong dal:80'],['Cabbage carrot, roti','Cabbage:250;Carrots:100','']])R(n,v+';Onions:60;'+(n.includes('wrap')?extra:'Atta:150'+(extra?';'+extra:'')),'s:0~5~Wash and chop the listed vegetables.|s:1~12~Sauté cumin and onion, add vegetables and turmeric. Cover and cook until tender.|'+(n.includes('wrap')?'a:4~3~Warm tortillas and roll with sabzi.':'a:13~8~'+roti+' Serve with the listed accompaniment; cook dal until soft if included.'),20,n.includes('Cabbage')?'b:15':'a:13');
for(const [n,protein,veg,side,photo] of [['Palak paneer, roti','Paneer','Spinach','Atta','a:14'],['Palak tofu, rice','Tofu','Spinach','Rice','a:14'],['Tomato paneer, roti','Paneer','Tomatoes','Atta','g:3'],['Paneer bhurji, roti','Paneer','Tomatoes','Atta','b:13'],['Paneer wrap','Paneer','Tomatoes','Tortillas','a:4']])R(n,protein+':200;'+veg+':180;Onions:80;'+(veg==='Tomatoes'?'':'Tomatoes:100;')+side+':'+(side==='Tortillas'?'2:each':'150'),'s:0~4~Prepare vegetables and '+protein+'.|s:2~8~'+masala+' '+(veg==='Spinach'?'Wilt spinach, blend and return to pot.':veg==='Peas'?'Add peas and simmer until tender.':'Cook tomatoes down.')+'|s:3~5~Add '+protein+(n.includes('bhurji')?' crumbled':' cubed')+'; simmer briefly.|'+photo+'~5~'+(side==='Atta'?roti:side==='Rice'?rice:'Warm tortillas and fill.')+' Serve.',20,photo);
R('Japanese vegetable curry, rice','Rice:150;Potatoes:200;Carrots:120;Tofu:150;Curry mix:40','s:0~5~Chop vegetables and tofu; start rice.|s:5~15~Simmer vegetables until soft; add tofu.|a:15~5~Add vegetarian curry mix according to label; serve with rice.',20,'a:15');
R('Pav bhaji','Potatoes:250;Mixed vegetables:250;Tomatoes:150;Pav:4:each;Butter:20','s:7~15~Boil and mash vegetables.|s:2~7~Sauté tomato with butter and pav bhaji masala, add mash and simmer.|b:0~3~Toast pav and serve with lemon.',20,'b:0');
R('Lemon rice, curd','Rice:150;Lemons:1:each;Yogurt:100','s:4~2~Rinse rice and cook until tender.|s:1~3~Temper mustard seeds, curry leaves and turmeric; stir into rice with lemon.|b:1~1~Serve with curd.',10,'b:1');
R('Curd rice','Rice:150;Yogurt:200','s:4~2~Cook rice until soft.|b:2~3~Cool rice briefly, mix with curd and optional mild tempering; serve promptly.',10,'b:2');
for(const n of ['Vegetable pulao','Biryani, raita'])R(n,'Rice:150;Mixed vegetables:200;Onions:80'+(n.includes('Biryani')?';Yogurt:150':''),'s:0~4~Rinse rice and chop vegetables.|s:1~5~Sauté onion, vegetables and whole spices.|s:5~15~Add rice and water; cover and cook until tender.|b:3~1~Fluff and serve'+(n.includes('Biryani')?' with raita.':'.'),15,'b:3');
R('Fried rice, tofu','Rice:150;Tofu:200;Mixed vegetables:150','s:4~2~Cook rice, or use properly chilled cooked rice.|s:12~7~Stir-fry tofu and vegetables.|b:4~4~Add rice, stir-fry until steaming; season to taste.',15,'b:4');
R('Tofu Hakka noodles','Noodles:180;Tofu:200;Cabbage:100;Carrots:100','s:13~8~Cook noodles and drain.|s:12~8~Stir-fry tofu and vegetables.|b:5~3~Toss with noodles and adult sauce.',15,'b:5');
R('Noodle leftovers','','b:5~1~Use only yesterday’s properly refrigerated noodles.|s:12~4~Reheat to 165°F throughout; if unavailable make fresh noodles.',5,'b:5');
R('Besan chilla, curd|Besan chilla','Besan:150;Onions:60;Tomatoes:60','s:0~3~Chop vegetables finely.|s:11~4~Whisk besan with water and spices; fold in vegetables.|b:6~6~Spread on tawa and cook both sides thoroughly; add curd if planned.',12,'b:6');
R('Aloo paratha, curd','Potatoes:300;Atta:150;Yogurt:100','s:7~12~Boil and mash potatoes; season.|s:0~5~Knead atta with water; stuff dough with mash and roll gently.|b:7~8~Cook both sides with a little oil; serve with curd.',20,'b:7');
R('Vegetable cutlets, curd','Potatoes:250;Mixed vegetables:150;Atta:40;Yogurt:100','s:7~12~Cook vegetables and mash with potato.|s:0~4~Mix with flour and spices, shape into patties.|b:8~8~Pan-fry until golden; serve with curd.',20,'b:8');
for(const n of ['Sambar, rice','Sambar, idli'])R(n,'Toor dal:100;Mixed vegetables:200;Tomatoes:100;'+(n.includes('idli')?'Batter:300':'Rice:130'),'s:5~20~Cook rinsed toor dal until soft.|s:3~10~Simmer vegetables and tomato, add dal. Reserve unsalted baby portion before tamarind/spices.|'+(n.includes('idli')?'s:9~12~Steam idli until set.':'s:4~15~Cook rice until tender.')+'|b:9~1~Serve with sambar.',20,'b:9');
R('Bread pizza','Bread:4:slices;Amul cheese:100;Tomato sauce:80;Peppers:80','s:0~3~Chop peppers and spread sauce on bread.|b:10~3~Top with cheese and vegetables.|b:10~5~Bake or cover on skillet until cheese melts and bread crisps.',10,'b:10');
R('Egg/tofu curry, rice','Eggs:2:each;Tofu:200;Rice:150;Tomatoes:150;Onions:100','s:5~12~Hard-boil eggs for Deep; start rice and cube tofu for Ash.|s:2~8~'+masala+'|s:3~5~Split gravy, add fully cooked eggs to one and tofu to other.|b:11~1~Serve with rice.',20,'b:11');
R('Bhindi masala, dal, roti','Okra:400;Onions:100;Tomatoes:100;Moong dal:130;Atta:150','g:8~5~Pat fresh bhindi dry and slice; if using frozen okra, cook straight from frozen. Chop onions and tomatoes.|g:9~12~Heat a little oil and cumin. Sauté okra uncovered until tender and less sticky; add onion, tomato, turmeric, coriander and salt to taste.|s:5~18~Rinse moong dal and simmer in water until soft. Temper with cumin and ghee.|g:0~2~Serve bhindi and dal with the rotis.',20,'g:0');
// Baby portions: explicitly dry grain and pulse quantities; offer according to appetite.
function B(n,ing,photo,steps){if(!steps){let list=ing.split(';').map(x=>x.split(':')[0]),pulse=list.find(x=>/dal|Chickpeas|Rajma/.test(x)),grain=list.find(x=>/Rice|Pasta|Noodles|Batter|Atta|Oats/.test(x)),veg=list.filter(x=>!['Yogurt','Eggs','Tofu',pulse,grain].includes(x));let lead=pulse==='Chickpeas'?'s:6~0~Soak chickpeas overnight in the refrigerator, discard soaking water and cook in fresh water until completely soft.|':pulse==='Rajma'?'s:6~0~Soak rajma overnight, discard water; boil vigorously at least 30 minutes, then simmer until completely tender.|':pulse?'s:5~15~Rinse and cook '+pulse+' until very soft.|':'';let cook=[grain?'Cook '+grain+' until soft.':'',veg.length?'Cook '+veg.join(', ')+' until soft (mash fruit rather than cooking where appropriate).':'',list.includes('Tofu')?'Heat tofu through and crumble finely.':'',list.includes('Eggs')?'Cook egg fully.':'',list.includes('Yogurt')?'Use plain pasteurized yogurt.':''].filter(Boolean).join(' ');steps=lead+'s:5~10~'+cook+' Use no added salt or chilli.|s:15~3~Combine ingredients; mash or flatten every bean and pea, soften grains and cut food to safe textures. Add water if needed.|'+photo+'~1~Cool to a safe temperature and offer while Noa is seated and supervised. Follow appetite cues.'}R(n,ing,steps,10,photo,babyRecipes)}
B('Oats, banana, yogurt','Oats:20;Bananas:40;Yogurt:40','c:0','s:5~5~Cook oats in water until soft.|c:0~2~Mash banana and stir into cooled oats with plain pasteurized yogurt. Offer a small portion.');
B('Chickpeas, rice, tomato|Chickpeas, tomato, rice','Chickpeas:20;Rice:20;Tomatoes:30','c:1');
B('Idli with dal|Idli, dal','Batter:60;Toor dal:20','c:2','s:9~12~Steam unsalted batter until set; cook rinsed dal until very soft.|c:2~2~Crumble soft idli into warm dal, cool and offer.');
B('Lentil tomato pasta|Pasta, masoor sauce','Pasta:25;Masoor dal:20;Tomatoes:30','c:3');
B('Potato, cauliflower, masoor','Potatoes:40;Cauliflower:30;Masoor dal:20','c:4');
B('Masoor, rice, tomato','Masoor dal:20;Rice:20;Tomatoes:30','c:5');
B('Tofu, carrots, rice','Tofu:40;Carrots:30;Rice:20','c:6');
B('Spinach moong rice','Spinach:20;Moong dal:20;Rice:20','c:7');
B('Moong khichdi','Moong dal:20;Rice:20;Carrots:30','c:8');
B('Yogurt, oats, strawberries|Oats, strawberries, yogurt','Yogurt:40;Oats:20;Frozen strawberries:30','c:12');
B('Potato, peas, chickpeas','Potatoes:40;Peas:20;Chickpeas:20','c:9');
B('Dosa, avocado','Batter:60;Avocados:30','c:10','s:10~5~Cook a soft unsalted dosa fully on a tawa.|c:10~2~Cut into soft manageable pieces and serve with mashed avocado.');
B('Rajma, rice, tomato','Rajma:20;Rice:20;Tomatoes:30','c:11','s:6~0~Soak rajma overnight, discard water and boil vigorously in fresh water at least 30 minutes, then simmer to fully tender.|s:5~15~Cook rice and tomato until soft.|c:11~2~Mash the beans thoroughly and mix with soft rice and tomato.');
B('Tofu, noodles, broccoli','Tofu:40;Noodles:25;Broccoli:30','c:6');
B('Moong, soaked roti','Moong dal:25;Atta:25','c:2','s:5~15~Cook rinsed moong dal until completely soft.|t:0~5~Mix atta with water into soft dough, roll and cook both sides on tawa without salt.|e:1~2~Tear roti into tiny soft pieces and soak thoroughly in dal; cool and offer.');
B('Rajma, avocado, rice','Rajma:20;Avocados:30;Rice:20','c:11','s:6~0~Soak rajma overnight and boil in fresh water vigorously at least 30 minutes, then simmer until tender.|s:5~15~Cook rice until soft.|c:11~2~Mash rajma and avocado into rice.');
B('Peas, tofu, rice','Peas:20;Tofu:40;Rice:20','c:6');
B('Egg, rice, carrots','Eggs:1:each;Rice:20;Carrots:30','c:13');
B('Sweet potato, chickpeas','Sweet potatoes:50;Chickpeas:20','c:14');
B('Toor dal, rice, vegetables|Toor dal, rice, tomato','Toor dal:20;Rice:20;Tomatoes:30;Carrots:20','c:15');
B('Idli, yogurt','Batter:60;Yogurt:40','c:2','s:8~2~Fill greased mini idli molds with unsalted batter.|s:9~12~Steam until fully set.|e:5~2~Crumble idli into plain pasteurized yogurt and offer soft pieces.');
B('Moong, peas, carrots','Moong dal:20;Peas:20;Carrots:30','c:8');
B('Tofu, sweet potato, broccoli','Tofu:40;Sweet potatoes:40;Broccoli:30','c:6');
B('Fortified cereal, banana','Infant cereal:20;Bananas:40','c:0','c:0~3~Prepare iron-fortified infant cereal according to package directions. Stir in mashed banana and offer.');
B('Palak tofu, rice','Tofu:40;Spinach:20;Rice:20','c:7');
B('Sambar, idli','Toor dal:20;Batter:60;Carrots:30','c:2','s:5~15~Cook rinsed toor dal and carrots until very soft, without salt or chilli.|s:9~12~Steam unsalted idli batter until fully set.|e:10~2~Mash carrots and crumble idli into mild dal. Cool and offer.');
B('Pasta, tofu tomato sauce','Pasta:25;Tofu:40;Tomatoes:30','c:3');
B('Masoor, potato, vegetables','Masoor dal:20;Potatoes:40;Carrots:30','c:4');
B('Moong vegetable rice','Moong dal:20;Rice:20;Carrots:30;Peas:20','c:8');
B('Egg, rice, spinach','Eggs:1:each;Rice:20;Spinach:20','c:13');
B('Fortified cereal, strawberries','Infant cereal:20;Frozen strawberries:30','c:12','c:12~3~Prepare iron-fortified infant cereal per label. Mash thawed strawberries and mix in.');
B('Tofu, sweet potato, tomato','Tofu:40;Sweet potatoes:40;Tomatoes:30','c:14');
B('Masoor khichdi','Masoor dal:20;Rice:20;Carrots:30','c:8');
function recipeFor(name,noa){return (noa?babyRecipes:recipes)[name.toLowerCase()]||null}

// New dinner-only alternate to chole. Existing lunch and baby recipe definitions remain intact.
R('Palak dal, roti','Moong dal:130;Spinach:180;Tomatoes:100;Onions:60;Atta:150','s:4~2~Rinse moong dal.|s:5~18~Simmer until soft; reserve unsalted dal for Noa if needed.|s:2~6~Sauté onions and tomatoes; wilt spinach, then add to dal and season the adult portion.|a:10~2~Serve with wheat roti.',15,'a:10');
// A dinner plate is a flexible visual guide, not a prescribed intake or calorie target.
// The 2-serving recipe covers adults only; the Noa recipe is separate.
const dinnerEdits={
 'chole, jeera rice':{rice:100,protein:'Chole'},
 'spinach tomato pasta':{pasta:140,add:'Masoor dal',amount:100,protein:'Masoor lentil tomato sauce'},
 'aloo gobi, roti, curd':{add:'Moong dal',amount:100,protein:'Moong dal and curd'},
 'masoor dal, rice':{rice:100,dal:'Masoor dal',amount:130,protein:'Masoor dal'},
 'japanese vegetable curry, rice':{rice:100,tofu:250,protein:'Tofu'},
 'palak paneer, roti':{protein:'Paneer and spinach'},
 'moong khichdi':{rice:80,dal:'Moong dal',amount:130,protein:'Moong dal'},
 'pav bhaji':{add:'Moong dal',amount:100,protein:'Moong dal on the side'},
 'rajma chawal':{rice:100,protein:'Rajma'},
 'tofu hakka noodles':{noodles:140,tofu:250,protein:'Tofu'},
 'chana dal, roti':{dal:'Chana dal',amount:130,protein:'Chana dal'},
 'mexican rajma bowls':{rice:100,protein:'Rajma'},
 'tomato paneer, roti':{protein:'Paneer'},
 'fried rice, tofu':{rice:100,tofu:250,protein:'Tofu'},
 'aloo paratha, curd':{add:'Moong dal',amount:100,protein:'Moong dal and curd'},
 'sambar, rice':{rice:90,dal:'Toor dal',amount:130,protein:'Toor dal'},
 'dal tadka, rice':{rice:100,dal:'Toor dal',amount:130,protein:'Toor dal'},
 'garlic spinach pasta':{pasta:140,add:'Masoor dal',amount:100,protein:'Masoor lentil tomato sauce'},
 'cabbage carrot, roti':{add:'Moong dal',amount:100,protein:'Moong dal'},
 'palak dal, roti':{protein:'Moong dal'},
 'bhindi masala, dal, roti':{protein:'Moong dal'},
 'palak tofu, rice':{rice:100,tofu:250,protein:'Tofu'},
 'sambar, idli':{dal:'Toor dal',amount:130,protein:'Toor dal'},
 'rajma, rice':{rice:100,protein:'Rajma'},
 'creamy tomato pasta':{pasta:140,add:'Masoor dal',amount:100,protein:'Masoor lentil tomato sauce'},
 'aloo beans, roti, dal':{dal:'Moong dal',amount:130,protein:'Moong dal'},
 'biryani, raita':{rice:100,add:'Moong dal',amount:100,protein:'Moong dal and raita'},
 'egg/tofu curry, rice':{rice:100,protein:'Tofu for Ash; eggs for Deep'},
 'paneer bhurji, roti':{protein:'Paneer'},
 'masoor khichdi':{rice:80,dal:'Masoor dal',amount:130,protein:'Masoor dal'},
 // In-app swaps retain dinner guidance.
 'besan chilla':{protein:'Besan'},
 'curd rice':{rice:100,add:'Moong dal',amount:100,protein:'Moong dal and curd'},
 'chickpea salad, toast':{protein:'Chickpeas'},
 'vegetable pulao':{rice:100,add:'Moong dal',amount:100,protein:'Moong dal'},
 'chole, roti':{protein:'Chickpeas'}
};
// Adult mixed vegetables should never contain peas. Baby recipes remain unchanged.
for(const r of Object.values(recipes)){if(r.ing.some(x=>x.name==='Mixed vegetables'))r.steps.unshift({pic:'s:0',mins:1,text:'Use a pea-free mix, for example carrots, green beans and cauliflower. Set Noa’s peas aside separately.'});}
recipes['cabbage carrot, roti'].photo='g:2';
recipes['cabbage carrot, roti'].steps[0].pic='g:12';
recipes['cabbage carrot, roti'].steps[1].pic='g:13';
const dinnerSides={
 bhindi:{name:'Simple bhindi masala',ing:[['Okra',250],['Onions',40]],pic:'g:9',text:'Pat fresh okra dry and slice (or use frozen straight from the freezer). Sauté uncovered with cumin, sliced onion, turmeric and coriander until tender.'},
 dudhi:{name:'Dudhi chana dal sabzi',ing:[['Dudhi',250],['Tomatoes',50],['Chana dal',40]],pic:'g:11',text:'Peel and dice dudhi; discard if bitter. Rinse and cook chana dal until tender. Sauté cumin and tomato; add dudhi, cooked dal and a splash of water, cover and cook until tender.'},
 cabbage:{name:'Cabbage carrot sabzi',ing:[['Cabbage',180],['Carrots',100]],pic:'g:13',text:'Shred cabbage and carrot, temper cumin or mustard seeds in a little oil and stir-fry until tender.'},
 baingan:{name:'Aloo baingan sabzi',ing:[['Eggplant',220],['Potatoes',100],['Onions',40]],pic:'g:15',text:'Dice eggplant and potato. Sauté cumin and onion, add vegetables, turmeric and coriander; cover with a splash of water and cook until tender.'},
 beans:{name:'Simple green beans sabzi',ing:[['Green beans',250]],pic:'g:5',text:'Trim and chop beans. Sauté cumin and beans in a little oil with turmeric; cover briefly until tender.'},
 gobi:{name:'Cauliflower carrot sabzi',ing:[['Cauliflower',180],['Carrots',100]],pic:'g:6',text:'Cut cauliflower and carrots into small pieces, sauté with cumin and turmeric, cover and cook until tender.'},

 kachumber:{name:'Cucumber, onion & tomato salad',ing:[['Cucumbers',150],['Tomatoes',80],['Onions',30]],text:'Dice cucumber, onion and tomato. Toss with a squeeze of lemon or a little vinegar, and optional cumin or black pepper.'},
 crunch:{name:'Cabbage & carrot slaw',ing:[['Cabbage',150],['Carrots',100]],text:'Finely shred cabbage and grate carrot. Toss with lemon or vinegar, cumin and a little salt to taste.'},
 carrot:{name:'Carrot & cucumber salad',ing:[['Carrots',120],['Cucumbers',130]],text:'Grate carrot and dice cucumber. Toss with lemon or vinegar and optional black pepper.'},
 cooked:{name:'Simple cooked vegetables',ing:[['Mixed vegetables',250]],text:'Steam or sauté mixed vegetables until tender. Serve with lemon, cumin or other seasoning to taste.'}
};
function taskRecipe(t){
 let base=recipeFor(t.name,t.noa);
 if(!base||t.noa||t.i!==2)return base;
 let e=dinnerEdits[t.name.toLowerCase()]||{protein:'Protein from the main dish'},r={...base,ing:base.ing.map(x=>({...x,lunchQ:x.q})),steps:base.steps.map(x=>({...x})),min:base.min+5};
 const set=(name,q)=>{let x=r.ing.find(x=>x.name===name&&!x.dinnerOnly);if(x&&q!==undefined)x.q=q};
 set('Rice',e.rice);set('Pasta',e.pasta);set('Noodles',e.noodles);set('Tofu',e.tofu);
 if(e.dal)set(e.dal,e.amount);
 // Frozen whole-wheat roti: 3 for Ash and 4 for Deep. No atta deduction for packaged roti.
 if(/\broti\b/i.test(t.name)&&!t.name.toLowerCase().includes('paratha')){
  r.ing=r.ing.filter(x=>x.name!=='Atta');
  r.ing.push({name:'Frozen wheat roti',q:7,unit:'each',lunchQ:7});
  r.steps=r.steps.map(x=>({...x,text:x.text.replace(roti,'Heat frozen whole-wheat rotis on a hot tawa according to the package directions; serve 3 to Ash and 4 to Deep.').replace('Serve with wheat roti.','Heat frozen whole-wheat rotis according to package directions: 3 for Ash and 4 for Deep.')}));
  if(!r.steps.some(x=>/frozen whole-wheat rotis/i.test(x.text)))r.steps.push({pic:'t:1',mins:5,text:'Heat 7 frozen whole-wheat rotis for tonight according to the package directions: 3 for Ash and 4 for Deep. If preparing two extra portions, heat another 7 if needed; those extra rotis are outside the default dinner count.'});
 }
 if(e.add){
  // Separate protein add-on is for tonight only, except pasta sauce (part of the main dish).
  const inSauce=e.add==='Masoor dal'&&/pasta/i.test(t.name);
  r.ing.push({name:e.add,q:e.amount,unit:'g',lunchQ:inSauce?e.amount:0,dinnerOnly:!inSauce});
  const st={pic:'s:5',mins:15,text:inSauce?'Rinse masoor dal and cook until very soft. Stir the cooked dal into the tomato pasta sauce; loosen with cooking water.':'Rinse '+e.add.toLowerCase()+', cook until soft, temper with cumin and a little ghee, and serve as a protein side.'};
  r.steps.splice(Math.max(0,r.steps.length-1),0,st);
 }
 const side=dinnerSides[({2:'kachumber',3:'cabbage',4:'carrot',5:'dudhi',6:'cabbage',7:'kachumber',8:'bhindi',9:'carrot',10:'cabbage',11:'carrot',12:'cabbage',13:'kachumber',14:'beans',15:'cabbage',16:'carrot',17:'dudhi',18:'baingan',19:'kachumber',20:'carrot',21:'kachumber',22:'kachumber',23:'cabbage',24:'carrot',25:'cabbage',26:'kachumber',27:'carrot',28:'cabbage',29:'kachumber',30:'bhindi',31:'cabbage'})[t.d]||'kachumber'];
 r.side=side.name;r.protein=e.protein;
 r.ing.push(...side.ing.map(([name,q])=>({name,q,unit:'g',dinnerOnly:true,lunchQ:0,side:true})));
 r.steps.push({pic:side.pic||(side.name.includes('Cucumber, onion')?'g:7':'s:0'),mins:side.pic?10:5,text:side.text+' Make it fresh for tonight only.'},{pic:r.photo,mins:1,text:'Serve a flexible plate: roughly one-third protein-rich food, one-third rice/roti or other starch, and one-third vegetables. Eat enough to feel comfortably satisfied; add more if hungry. The main-dish photo may not show the added vegetable side.'});
 return r;
}
function mealAmount(t,x,n){if(t.noa)return x.q;if(t.i===2&&x.lunchQ!==undefined)return x.q+(n===4?x.lunchQ:0);return x.q*n/2}
