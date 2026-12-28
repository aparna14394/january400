const meals=`Idli, chutney|Bombay cheese sandwich|Chole, jeera rice|Oats, banana, yogurt|Chickpeas, rice, tomato
Masala dosa|Chole rice|Spinach tomato pasta|Idli with dal|Lentil tomato pasta
Butter toast, milk|Pasta leftovers|Aloo gobi, roti, curd||Potato, cauliflower, masoor
Idli, chutney|Aloo gobi wrap|Masoor dal, rice||Masoor, rice, tomato
Cheese toast|Dal chawal|Japanese vegetable curry, rice||Tofu, carrots, rice
Dosa, chutney|Chickpea salad, toast|Palak paneer, roti||Spinach moong rice
Butter toast, milk|Paneer wrap|Moong khichdi||Moong khichdi
Uttapam|Cheese corn sandwich|Pav bhaji|Yogurt, oats, strawberries|Potato, peas, chickpeas
Dosa|Lemon rice, curd|Rajma chawal|Dosa, avocado|Rajma, rice, tomato
Poha|Rajma chawal|Tofu Hakka noodles||Tofu, noodles, broccoli
Cheese toast|Noodle leftovers|Chana dal, roti||Moong, soaked roti
Poha|Masala sandwich|Mexican rajma bowls||Rajma, avocado, rice
Cereal, milk|Besan chilla, curd|Tomato paneer, roti||Peas, tofu, rice
Cheese toast|Paneer sandwich|Fried rice, tofu||Egg, rice, carrots
Poha|Curd rice|Aloo paratha, curd|Oats, strawberries, yogurt|Sweet potato, chickpeas
Cereal, milk|Chickpea wrap|Sambar, rice|Idli, dal|Toor dal, rice, vegetables
Idli|Besan chilla, curd|Dal tadka, rice|Idli, yogurt|Toor dal, rice, tomato
Dosa|Dal chawal|Garlic spinach pasta||Pasta, masoor sauce
Butter toast|Chickpea cheese sandwich|Cabbage carrot, roti||Moong, peas, carrots
Idli|Vegetable pulao|Palak dal, roti||Chickpeas, tomato, rice
Cheese toast|Paneer wrap|Bhindi masala, dal, roti||Tofu, sweet potato, broccoli
Masala dosa|Tomato cucumber sandwich|Palak tofu, rice|Fortified cereal, banana|Palak tofu, rice
Uttapam|Lemon rice, curd|Sambar, idli|Dosa, avocado|Sambar, idli
Poha|Curd rice|Rajma, rice||Rajma, rice, tomato
Butter toast|Rajma rice|Creamy tomato pasta||Pasta, tofu tomato sauce
Cheese toast|Cheese sandwich|Aloo beans, roti, dal||Masoor, potato, vegetables
Poha|Besan chilla|Biryani, raita||Moong vegetable rice
Cheese toast|Chickpea wrap|Egg/tofu curry, rice||Egg, rice, spinach
Poha|Vegetable cutlets, curd|Paneer bhurji, roti|Fortified cereal, strawberries|Tofu, sweet potato, tomato
Butter toast, milk|Grilled cheese|Masoor khichdi|Oats, banana, yogurt|Masoor khichdi`.split('\n').map(x=>x.split('|'));
const trips={2:[57,'Indian store + Walmart','Amul butter 500g;Amul cheese 400g;Batter 2lb;Paneer 400g;Curd 32oz;Onions 3lb;Potatoes 5lb;Tomatoes 2lb;Cauliflower;Spinach;Cilantro;Lemons;Masala if needed'],6:[38,'Walmart','Milk;Bread;Pav;Bananas;Apples;Avocados;Carrots;Sweet potatoes;Cucumbers;Broccoli;Tofu;Frozen strawberries;Coconut water'],11:[54,'Walmart + Indian store if needed','Milk;Yogurt;Bread;Cereal;Tofu;Eggs;Cabbage;Peppers;Tomatoes;Onions;Bananas;Apples;Avocados;Tortillas;Peas (Noa only);Infant cereal'],14:[26,'Indian store','Paneer;Besan;Roasted chana;Khakhra;Cilantro;Lemons;Spinach;Green beans;Coconut water'],18:[43,'Indian store','Batter;Amul cheese;Toor dal;Curd;Spinach;Tomatoes;Onions;Potatoes;Cilantro;Curry leaves;Makhana'],21:[37,'Walmart','Milk;Bread;Pasta;Tomato sauce;Tofu;Cabbage;Carrots;Sweet potatoes;Broccoli;Bananas;Apples;Avocados;Cucumbers;Coconut water'],25:[48,'Walmart + Indian store if needed','Milk;Yogurt;Bread;Pasta;Tomato sauce;Tofu;Potatoes;Onions;Tomatoes;Mixed vegetables;Green beans;Bananas;Apples;Avocados;Sweet potatoes'],28:[32,'Indian store','Paneer;Butter if needed;Cheese if needed;Atta if needed;Namkeen;Roasted chana;Cilantro;Coconut water']};
const prep={2:'Cook chickpeas;Prepare masala;Portion batter;Reserve unsalted chickpeas',6:'Prepare masala;Portion paneer;Prep bhindi and khichdi and pav bhaji vegetables',9:'Soak rajma',11:'Prep cabbage and peppers;Freeze extra rajma;Prepare masala',14:'Prep tomato paneer and sambar vegetables;Boil potatoes',18:'Portion batter;Prepare masala;Cook and freeze dal;Freeze unsalted dal;Chop eggplant just before cooking',21:'Prep bhindi and sambar vegetables;Portion tofu',24:'Soak rajma',25:'Cook rajma;Prep beans and potatoes;Prepare pasta sauce',28:'Prep biryani vegetables;Prepare curry base;Portion paneer',1:'Check pantry and expiry dates;Soak chickpeas;Confirm early milk bread fruit tofu and infant cereal needs'};

const items={"2": [["Butter 500g", 10], ["Amul cheese 400g", 10], ["Batter 2lb", 6], ["Paneer 400g", 6], ["Curd 32oz", 4], ["Onions 3lb", 3], ["Potatoes 5lb", 4], ["Tomatoes 2lb", 3], ["Cauliflower", 3], ["Spinach", 2], ["Cilantro", 1], ["Lemons 3", 2], ["Masala if needed", 3], ["Milk 1 gallon", 4], ["Bread 2 loaves", 4], ["Bananas 3lb", 2], ["Apples 3lb", 4], ["Oats", 4]], "6": [["Pav", 3], ["Avocados 3", 3], ["Carrots 2lb", 2], ["Sweet potatoes 2lb", 3], ["Cucumbers 2", 2], ["Broccoli", 2], ["Tofu 14oz", 2], ["Frozen strawberries 1lb", 4], ["Coconut water", 3]], "11": [["Milk 1 gallon", 4], ["Yogurt 32oz", 4], ["Bread", 2], ["Cereal", 4], ["Tofu 2 packs", 5], ["Eggs dozen", 4], ["Cabbage", 3], ["Peppers 3", 4], ["Tomatoes 2lb", 3], ["Onions 2lb", 2], ["Bananas 3lb", 2], ["Apples 3lb", 4], ["Avocados 2", 2], ["Tortillas", 3], ["Peas", 2], ["Infant cereal", 6]], "14": [["Paneer 400g", 6], ["Besan 2lb", 4], ["Roasted chana 400g", 4], ["Khakhra", 3], ["Cilantro", 1], ["Lemons 3", 2], ["Spinach", 2], ["Green beans 1lb", 2], ["Coconut water", 2]], "18": [["Batter 3lb", 8], ["Amul cheese 200g", 6], ["Toor dal 2lb", 5], ["Curd 32oz", 4], ["Spinach 2 bunches", 4], ["Tomatoes 2lb", 3], ["Onions 3lb", 3], ["Potatoes 3lb", 3], ["Cilantro", 1], ["Curry leaves", 2], ["Makhana", 4]], "21": [["Milk gallon", 4], ["Bread 2 loaves", 4], ["Pasta 1lb", 2], ["Tomato sauce", 2], ["Tofu 2 packs", 5], ["Cabbage", 2], ["Carrots 2lb", 2], ["Sweet potatoes 2lb", 3], ["Broccoli", 2], ["Bananas 3lb", 2], ["Apples 2lb", 3], ["Avocados 2", 2], ["Cucumbers 2", 2], ["Coconut water", 2]], "25": [["Milk gallon", 4], ["Yogurt 32oz", 4], ["Bread 2 loaves", 4], ["Pasta 1lb", 2], ["Tomato sauce", 2], ["Tofu 2 packs", 5], ["Potatoes 5lb", 4], ["Onions 3lb", 3], ["Tomatoes 2lb", 3], ["Frozen mixed veg 2 bags", 4], ["Green beans 1lb", 2], ["Bananas 3lb", 2], ["Apples 3lb", 4], ["Avocados 2", 2], ["Sweet potatoes 2lb", 3]], "28": [["Paneer 400g", 6], ["Butter optional 200g", 5], ["Cheese optional 200g", 6], ["Atta optional 5lb", 6], ["Namkeen", 3], ["Roasted chana", 3], ["Cilantro", 1], ["Coconut water", 2]]};
