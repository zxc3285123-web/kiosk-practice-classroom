const $ = (s) => document.querySelector(s);
const fmt = (n) => `${n.toLocaleString('ko-KR')}원`;
const art = (sheet, col, row, cols=4, rows=4) => ({sheet, col, row, cols, rows});
const k = (col,row) => art('korean-chinese-food.png',col,row);
const b = (col,row) => art('cafe-burger-food.png',col,row);
const x = (col,row) => art('extra-menu-food.png',col,row);
const a = (col,row) => art('kiosk-actions.png',col,row,3,2);
const n = (col,row) => art('new-restaurants-food.png',col,row);
const m = (col,row) => art('more-menu-food.png',col,row);
const br = (col,row) => art('bakery-food.png',col,row);
const sa = (col,row) => art('salad-food.png',col,row);
const ic = (col,row) => art('icecream-food.png',col,row);
const co = (col,row) => art('convenience-products.png',col,row);
const us = (col,row) => art('self-service-products.png',col,row);
const ex = (col,row) => art('expanded-meals.png',col,row);
const sd = (col,row) => art('expanded-sides-drinks.png',col,row);
const fix = (col,row) => art('corrected-menu-food.png',col,row);
const dineInArt = art('dine-in-v2.png',0,0,1,1);
const takeoutArt = art('takeout-v2.png',0,0,1,1);
const item = (id,name,price,picture,extra={}) => ({id,name,price,picture,...extra});
const stores = {
  gimbap:{name:'오늘김밥',type:'분식·한식 식당',description:'김밥, 라면, 찌개, 떡볶이를 파는 동네 식당이에요.',color:'#31805b',preview:[k(0,0),k(1,1),k(3,1)],categories:{
    '김밥':[item('basic','기본김밥',3500,k(0,0),{best:true}),item('tuna','참치김밥',4500,k(1,0)),item('cheese','치즈김밥',4500,k(2,0)),item('cutletroll','돈까스김밥',5000,k(3,0)),item('mini','꼬마김밥',4000,k(0,1)),item('eggroll','계란김밥',4500,x(0,0)),item('beefroll','소고기김밥',5500,m(0,0)),item('anchovyroll','멸치김밥',5000,m(1,0))],
    '라면·국수':[item('ramyeon','라면',4500,k(1,1)),item('udon','우동',5500,k(2,1))],
    '식사':[item('bibimbap','비빔밥',8000,k(0,2)),item('stew','김치찌개',8500,k(1,2)),item('cutlet','돈까스',9000,k(2,2)),item('kimchirice','김치볶음밥',8000,x(1,0)),item('softtofu','순두부찌개',9000,m(2,0)),item('porkrice','제육덮밥',9500,m(3,0))],
    '분식':[item('tteok','떡볶이',5000,k(3,1)),item('dumpling','군만두',5000,k(3,2)),item('fishcake','어묵탕',5000,x(2,0)),item('fritter','야채튀김',4500,x(3,0))]
  },mission:[{id:'basic',qty:1},{id:'ramyeon',qty:1}]},
  chinese:{name:'홍반점',type:'중국집',description:'짜장면, 짬뽕, 탕수육을 파는 중국 음식점이에요.',color:'#b4473b',preview:[k(0,3),k(1,3),k(2,3)],categories:{
    '면':[item('jajang','짜장면',7000,k(0,3),{best:true}),item('jjamppong','짬뽕',8500,k(1,3)),item('udoncn','중국식 우동',8000,fix(3,0)),item('ganjajang','간짜장',8500,m(0,1))],
    '밥':[item('friedrice','볶음밥',8000,k(3,3)),item('maporice','마파두부밥',9000,x(0,1)),item('shrimpfriedrice','새우볶음밥',9500,x(1,1))],
    '요리':[item('tangsuyuk','탕수육',16000,k(2,3)),item('dumplingcn','군만두',6000,k(3,2)),item('eggsoup','계란국',5500,x(2,1)),item('springroll','춘권',7000,x(3,1)),item('chilishrimp','칠리새우',18000,m(1,1))]
  },mission:[{id:'jajang',qty:1},{id:'tangsuyuk',qty:1}]},
  cafe:{name:'커피한잔',type:'카페',description:'커피와 음료, 케이크를 파는 카페예요. 따뜻한지 차가운지도 골라요.',color:'#74543e',preview:[b(0,0),b(3,0),b(2,1)],categories:{
    '커피':[item('americano','아메리카노',4000,b(0,0),{temperature:true,best:true}),item('latte','카페라떼',4800,b(2,0),{temperature:true}),item('vanillalatte','아이스 바닐라 라떼',5500,m(2,1))],
    '음료':[item('smoothie','딸기 스무디',5800,b(0,1)),item('lemonade','레모네이드',5000,b(1,1)),item('matchalatte','아이스 말차 라떼',5500,x(0,2)),item('peachtea','복숭아 아이스티',5000,x(1,2)),item('grapefruitade','자몽에이드',5500,m(3,1))],
    '디저트':[item('chococake','초코 케이크',6000,b(2,1)),item('cheesecake','치즈 케이크',6000,b(3,1)),item('tiramisu','티라미수',6500,x(2,2)),item('croissant','크루아상',4000,x(3,2)),item('macaron','마카롱',3500,m(0,2)),item('waffle','과일 와플',6500,m(1,2))]
  },mission:[{id:'latte:차갑게',qty:1},{id:'cheesecake',qty:1}]},
  burger:{name:'버거스타',type:'햄버거 가게',description:'햄버거를 단품 또는 세트로 주문할 수 있어요.',color:'#ca4c3c',preview:[b(0,2),b(0,3),b(1,3)],categories:{
    '버거':[item('burger','기본 버거',5500,b(0,2),{set:true}),item('cheeseburger','치즈 버거',6500,b(1,2),{set:true,best:true}),item('chickenburger','치킨 버거',6500,b(2,2),{set:true}),item('doubleburger','더블 버거',8000,b(3,2),{set:true}),item('shrimpburger','새우 버거',7000,x(0,3),{set:true}),item('bulgogiburger','불고기 버거',7000,m(2,2),{set:true})],
    '사이드':[item('fries','감자튀김',2500,b(0,3)),item('nuggets','치킨너겟',3500,b(2,3)),item('onionrings','어니언링',3500,x(1,3)),item('wings','치킨 윙',5500,x(3,3)),item('cheesesticks','치즈스틱',3500,m(3,2))],
    '음료·디저트':[item('cola','콜라',2000,b(1,3)),item('sundae','아이스크림',2500,b(3,3)),item('strawberryshake','딸기 쉐이크',5000,x(2,3))]
  },mission:[{id:'cheeseburger:세트',qty:1}]},
  pizza:{name:'한판피자',type:'피자집',description:'피자와 간단한 사이드를 주문해요.',color:'#bd6236',preview:[n(0,0),n(3,0),n(1,1)],categories:{
    '피자':[item('pepperoni','페퍼로니 피자',14900,n(0,0),{best:true}),item('cheesepizza','치즈 피자',13900,n(1,0)),item('bulgogipizza','불고기 피자',16900,n(2,0)),item('veggiepizza','야채 피자',15900,n(3,0)),item('combopizza','콤비네이션 피자',16900,n(0,1)),item('sweetpotatopizza','고구마 피자',16900,m(0,3))],
    '사이드·음료':[item('garlicbread','마늘빵',5000,n(1,1)),item('pizzafries','감자튀김',3000,b(0,3)),item('pizzacola','콜라',2000,b(1,3))]
  },mission:[{id:'pepperoni',qty:1},{id:'pizzacola',qty:1}]},
  chicken:{name:'바삭치킨',type:'치킨집',description:'치킨 종류와 사이드를 골라요.',color:'#a75332',preview:[n(2,1),n(3,1),n(0,2)],categories:{
    '치킨':[item('friedchicken','후라이드 치킨',18000,n(2,1),{best:true}),item('spicychicken','양념 치킨',19000,n(3,1)),item('soychicken','간장 치킨',19000,n(0,2)),item('bonelesschicken','순살 치킨',20000,n(1,2)),item('drumsticks','닭다리 치킨',19000,n(2,2)),item('halfchicken','반반 치킨',19500,m(1,3))],
    '사이드·음료':[item('chickenonion','어니언링',3500,x(1,3)),item('chickenfries','감자튀김',3000,b(0,3)),item('chickencola','콜라',2000,b(1,3)),item('cheeseballs','치즈볼',5000,m(2,3))]
  },mission:[{id:'friedchicken',qty:1},{id:'chickencola',qty:1}]},
  japanese:{name:'오늘일식',type:'일식집',description:'초밥, 라멘, 덮밥을 주문해요.',color:'#426b7d',preview:[n(3,2),n(2,3),n(3,3)],categories:{
    '초밥':[item('sushiset','모둠초밥',15000,n(3,2),{best:true}),item('salmon','연어초밥',13000,n(0,3))],
    '면·밥':[item('jpramen','라멘',10000,n(3,3)),item('jpudon','우동',8000,k(2,1)),item('katsudon','가츠동',11000,n(2,3)),item('coldsoba','냉모밀',9000,m(3,3))],
    '사이드':[item('tempura','새우튀김',9000,n(1,3)),item('jpdumpling','군만두',6000,k(3,2))]
  },mission:[{id:'sushiset',qty:1},{id:'jpudon',qty:1}]},
  bakery:{name:'동네빵집',type:'빵집',description:'빵과 샌드위치, 음료를 골라요.',color:'#9a633b',preview:[br(0,0),br(2,1),br(3,2)],categories:{
    '빵':[item('breadcroissant','크루아상',3800,br(0,0),{best:true}),item('saltbread','소금빵',3200,br(1,0)),item('creambun','크림빵',3500,br(2,0)),item('redbeanbun','단팥빵',3200,br(3,0)),item('soborobun','소보로빵',3300,br(0,1)),item('garlictoast','마늘빵',3900,br(1,1)),item('sausagebread','소시지빵',4500,br(2,3)),item('cinnamonroll','시나몬롤',4300,br(3,3))],
    '샌드위치':[item('hamsandwich','햄치즈 샌드위치',6500,br(2,1)),item('eggsandwich','에그 샌드위치',6000,br(3,1))],
    '디저트':[item('chocomuffin','초코 머핀',3800,br(0,2)),item('glazeddonut','글레이즈 도넛',3000,br(1,2)),item('scone','스콘',3500,br(2,2)),item('strawberrycakeb','딸기 케이크',6800,br(3,2))],
    '음료':[item('milkb','우유',2200,br(0,3)),item('orangejuiceb','오렌지 주스',3500,br(1,3))]
  }},
  salad:{name:'싱싱샐러드',type:'샐러드 가게',description:'샐러드와 수프, 음료를 골라요.',color:'#4d7750',preview:[sa(0,0),sa(1,1),sa(0,2)],categories:{
    '샐러드':[item('chickensalad','치킨 샐러드',8900,sa(0,0),{best:true}),item('salmonsalad','연어 샐러드',10900,sa(1,0)),item('tofusalad','두부 샐러드',8500,sa(2,0)),item('avocadosalad','아보카도 샐러드',9900,sa(3,0)),item('cobbsalad','콥 샐러드',9500,sa(0,1)),item('shrimpsalad','새우 샐러드',10900,sa(1,1)),item('grainbowl','곡물 샐러드',9000,sa(2,1)),item('fruitsalad','과일 샐러드',8000,sa(3,1))],
    '수프·곁들임':[item('pumpkinsoup','단호박 수프',5000,sa(0,2)),item('mushroomsoup','버섯 수프',5000,sa(1,2)),item('tomatosoup','토마토 수프',5000,sa(2,2)),item('yogurt','과일 요거트',4800,sa(3,2)),item('boiledegg','삶은 달걀',2500,sa(2,3)),item('breadroll','모닝빵',2500,sa(3,3))],
    '음료':[item('applejuice','사과 주스',4000,sa(0,3)),item('water','생수',1500,sa(1,3))]
  }},
  icecream:{name:'달콤아이스',type:'아이스크림 가게',description:'컵과 콘, 특별 디저트를 골라요.',color:'#87567b',preview:[ic(2,0),ic(3,1),ic(1,3)],categories:{
    '컵 아이스크림':[item('vanillacup','바닐라 컵',3800,ic(0,0),{best:true}),item('chocolatecup','초코 컵',3800,ic(1,0)),item('strawberrycup','딸기 컵',3800,ic(2,0)),item('mintcup','민트초코 컵',4200,ic(3,0)),item('mangosorbet','망고 셔벗',4200,ic(0,2)),item('blueberrysorbet','블루베리 셔벗',4200,ic(1,2)),item('greenteacup','녹차 컵',4200,ic(2,2)),item('cookiescup','쿠키앤크림 컵',4200,ic(3,2))],
    '콘 아이스크림':[item('vanillacone','바닐라 콘',4000,ic(0,1)),item('chocolatecone','초코 콘',4000,ic(1,1)),item('strawberrycone','딸기 콘',4000,ic(2,1)),item('swirlcone','반반 콘',4300,ic(3,1))],
    '특별 디저트':[item('wafflesundae','와플 선데',6500,ic(0,3)),item('bananasplit','바나나 스플릿',7000,ic(1,3)),item('icesandwich','아이스 샌드',4500,ic(2,3)),item('fruitpopsicle','과일 아이스바',3500,ic(3,3))]
  }}
};

// Add variety while keeping each item in a clear, familiar category.
const menuAdditions={
  gimbap:{'김밥':[item('spicyroll','매콤 김밥',5000,fix(0,0))],
    '라면·국수':[item('cheeseramyeon','치즈 라면',5500,fix(1,0)),item('coldnoodles','냉면',8000,ex(2,0)),item('kimchiudon','김치 우동',6500,ex(3,0))],
    '식사':[item('currycutlet','카레 돈까스',10500,ex(2,1)),item('teriyakibowl','치킨 덮밥',9500,ex(0,3))],
    '분식':[item('cheesetteok','치즈 떡볶이',6500,ex(1,0)),item('shrimpdumpling','새우만두',6000,ex(1,1))],
    '음료':[item('gimbapwater','생수',1500,sd(2,0)),item('gimbapcola','콜라',2000,sd(3,0)),item('gimbapjuice','오렌지 주스',3000,sd(0,1))]},
  chinese:{'면':[item('spicyjajang','매운 짜장면',8500,fix(2,0)),item('seafoodudon','해물 우동',9500,fix(3,0))],
    '밥':[item('seafoodrice','해물볶음밥',10500,x(1,1)),item('curryricecn','카레 돈까스밥',11000,ex(2,1))],
    '요리':[item('shrimpdumplingcn','새우 딤섬',7500,ex(1,1)),item('sweetshrimp','칠리새우 소',12000,m(1,1))],
    '사이드·음료':[item('cncoleslaw','양배추 샐러드',3500,sd(2,2)),item('cncola','콜라',2000,sd(3,0)),item('cnwater','생수',1500,sd(2,0)),item('cnorange','오렌지 주스',3000,sd(0,1))]},
  cafe:{'커피':[item('icedcoffee','아이스 커피',4500,sd(1,0)),item('mocha','아이스 카페모카',5500,fix(0,1)),item('caramellatte','아이스 카라멜 라떼',5500,fix(3,3))],
    '음료':[item('icedtea','아이스티',4800,sd(0,0)),item('grapeade','포도에이드',5500,sd(1,1)),item('peachsmoothie','복숭아 스무디',5800,sd(2,1)),item('hotchocolate','핫초코',5000,sd(3,1))],
    '디저트':[item('cookie','초코칩 쿠키',3300,sd(0,3)),item('brownie','브라우니',4800,sd(1,3)),item('strawberrycake','딸기 케이크',6500,sd(2,3)),item('plainyogurt','플레인 요거트',4000,sd(3,3))]},
  burger:{'버거':[item('spicychickenburger','매콤 치킨 버거',7000,fix(1,1),{set:true}),item('eggcheeseburger','에그 치즈 버거',7200,fix(2,1),{set:true})],
    '사이드':[item('tenders','치킨텐더',4500,ex(0,0),{best:true}),item('hashbrown','해시브라운',3000,sd(3,2)),item('coleslaw','코울슬로',2500,sd(2,2)),item('cornsalad','콘샐러드',2500,sd(1,2)),item('burgergarlicbread','치즈 갈릭브레드',4500,ex(2,2))],
    '음료·디저트':[item('burgerwater','생수',1500,sd(2,0)),item('burgericedtea','아이스티',3000,sd(0,0)),item('burgerorange','오렌지 주스',3200,sd(0,1)),item('burgercookie','초코칩 쿠키',2800,sd(0,3))]},
  pizza:{'피자':[item('cheesecrustpizza','치즈크러스트 피자',17900,ex(0,2)),item('hawaiianpizza','하와이안 피자',16900,ex(1,2))],
    '사이드·음료':[item('cheesegarlicbread','치즈 마늘빵',6500,ex(2,2)),item('pizzasalad','그린 샐러드',6500,sd(0,2)),item('pizzatenders','치킨텐더',5500,ex(0,0)),item('pizzawater','생수',1500,sd(2,0)),item('pizzaorange','오렌지 주스',3500,sd(0,1)),item('pizzabrownie','브라우니',4500,sd(1,3))]},
  chicken:{'치킨':[item('spicyboneless','매콤 순살치킨',20500,ex(3,2)),item('chickentenders','치킨텐더',9000,ex(0,0)),item('honeychicken','허니 치킨',19500,n(0,2))],
    '사이드·음료':[item('chickencoleslaw','코울슬로',3000,sd(2,2)),item('chickencorn','콘샐러드',3000,sd(1,2)),item('chickenhash','해시브라운',3500,sd(3,2)),item('chickenwater','생수',1500,sd(2,0)),item('chickenicedtea','아이스티',3000,sd(0,0)),item('chickenorange','오렌지 주스',3500,sd(0,1))]},
  japanese:{'초밥':[item('eggsushi','계란초밥',9500,ex(1,3)),item('salmonplate','연어 사시미',17000,ex(2,3))],
    '면·밥':[item('porkramen','차슈 라멘',12000,ex(3,3)),item('teriyakidon','치킨 데리야키 덮밥',11000,ex(0,3)),item('coldjpnoodles','냉모밀 특선',10500,m(3,3))],
    '사이드':[item('shrimpgyoza','새우 만두',6500,ex(1,1)),item('jpsalad','그린 샐러드',4500,sd(0,2))],
    '음료':[item('jpwater','생수',1500,sd(2,0)),item('jpicedtea','아이스티',3000,sd(0,0)),item('jporange','오렌지 주스',3500,sd(0,1))]},
  bakery:{'빵':[item('cheesegarlictoast','치즈 마늘빵',4800,ex(2,2)),item('chococookiebread','초코칩 쿠키',3200,sd(0,3))],
    '샌드위치':[item('chickensandwich','치킨 샌드위치',7000,fix(3,1)),item('veggiesandwich','야채 샌드위치',6500,fix(0,2))],
    '디저트':[item('bakerybrownie','브라우니',4800,sd(1,3)),item('bakeryyogurt','플레인 요거트',4000,sd(3,3))],
    '음료':[item('bakeryicedcoffee','아이스 커피',4000,sd(1,0)),item('bakeryicedtea','아이스티',3800,sd(0,0)),item('bakerywater','생수',1500,sd(2,0))]},
  salad:{'샐러드':[item('salmonpoke','연어 포케',11900,ex(3,1)),item('teriyakibowl','치킨 덮밥',10900,ex(0,3))],
    '수프·곁들임':[item('greenside','미니 그린 샐러드',4500,sd(0,2)),item('cornside','콘샐러드',3500,sd(1,2)),item('hashside','해시브라운',3500,sd(3,2))],
    '음료':[item('saladicedtea','아이스티',3800,sd(0,0)),item('saladgrapeade','포도에이드',4800,sd(1,1)),item('saladorange','오렌지 주스',4000,sd(0,1))],
    '디저트':[item('saladcookie','초코칩 쿠키',3000,sd(0,3)),item('saladbrownie','브라우니',4500,sd(1,3))]},
  icecream:{'컵 아이스크림':[item('peachcup','복숭아 컵',4200,fix(1,2))],
    '콘 아이스크림':[item('mintcone','민트초코 콘',4500,fix(2,2)),item('cookiescone','쿠키앤크림 콘',4500,fix(3,2))],
    '특별 디저트':[item('vanillayogurtcup','요거트 컵',4300,sd(3,3)),item('icebrownie','브라우니 아이스크림',6500,fix(0,3)),item('icecookie','초코칩 쿠키',3000,sd(0,3)),item('icestrawberrycake','딸기 케이크',6500,sd(2,3))],
    '음료':[item('iceicedtea','아이스티',3500,sd(0,0)),item('icegrapeade','포도에이드',4800,sd(1,1)),item('icewater','생수',1500,sd(2,0))]}
};
for(const [store,categories] of Object.entries(menuAdditions))for(const [category,items] of Object.entries(categories)){
  (stores[store].categories[category]??=[]).push(...items);
}
(stores.gimbap.categories['식사'] ??= []).push(
  item('gimbap-k33', '계란볶음밥', 6500, k(3,3)),
  item('gimbap-x11', '새우볶음밥', 7500, x(1,1))
);
(stores.gimbap.categories['분식'] ??= []).push(
  item('gimbap-n13', '새우튀김', 4500, n(1,3)),
  item('gimbap-sd32', '해시브라운', 2500, sd(3,2))
);
(stores.gimbap.categories['음료'] ??= []).push(
  item('gimbap-x12', '복숭아 아이스티', 3000, x(1,2)),
  item('gimbap-sa03', '사과주스', 3000, sa(0,3))
);
(stores.chinese.categories['요리'] ??= []).push(
  item('chinese-ex32', '깐풍기', 16500, ex(3,2)),
  item('chinese-n13', '새우튀김', 11000, n(1,3))
);
(stores.chinese.categories['사이드·음료'] ??= []).push(
  item('chinese-sd12', '옥수수샐러드', 3000, sd(1,2)),
  item('chinese-b11', '레모네이드', 3500, b(1,1)),
  item('chinese-sd11', '포도에이드', 3500, sd(1,1)),
  item('chinese-sa31', '과일샐러드', 4500, sa(3,1))
);
(stores.cafe.categories['샌드위치'] ??= []).push(
  item('cafe-br21', '햄치즈 샌드위치', 6500, br(2,1)),
  item('cafe-br31', '에그 샌드위치', 6000, br(3,1))
);
(stores.cafe.categories['디저트'] ??= []).push(
  item('cafe-br02', '초코머핀', 3800, br(0,2)),
  item('cafe-br22', '스콘', 3500, br(2,2)),
  item('cafe-br33', '시나몬롤', 4300, br(3,3)),
  item('cafe-br12', '글레이즈도넛', 3000, br(1,2))
);
(stores.burger.categories['사이드'] ??= []).push(
  item('burger-m23', '치즈볼', 4000, m(2,3)),
  item('burger-n13', '새우튀김', 4500, n(1,3))
);
(stores.burger.categories['음료·디저트'] ??= []).push(
  item('burger-b11', '레모네이드', 3500, b(1,1)),
  item('burger-sd11', '포도에이드', 3500, sd(1,1)),
  item('burger-ic01', '바닐라콘', 2500, ic(0,1)),
  item('burger-sd13', '초코 브라우니', 3800, sd(1,3))
);
(stores.pizza.categories['사이드·음료'] ??= []).push(
  item('pizza-x33', '치킨윙', 5500, x(3,3)),
  item('pizza-x13', '어니언링', 3500, x(1,3)),
  item('pizza-sd12', '콘샐러드', 3000, sd(1,2)),
  item('pizza-b11', '레모네이드', 3500, b(1,1)),
  item('pizza-sd11', '포도에이드', 3500, sd(1,1)),
  item('pizza-m32', '치즈스틱', 4000, m(3,2))
);
(stores.chicken.categories['사이드·음료'] ??= []).push(
  item('chicken-m32', '치즈스틱', 3500, m(3,2)),
  item('chicken-k32', '군만두', 4000, k(3,2)),
  item('chicken-ex10', '치즈떡볶이', 5500, ex(1,0)),
  item('chicken-b23', '치킨너겟', 3500, b(2,3)),
  item('chicken-b11', '레모네이드', 3500, b(1,1)),
  item('chicken-sd11', '포도에이드', 3500, sd(1,1))
);
(stores.japanese.categories['면·밥'] ??= []).push(
  item('japanese-ex21', '카레돈까스', 10500, ex(2,1)),
  item('japanese-x11', '새우볶음밥', 8500, x(1,1))
);
(stores.japanese.categories['사이드'] ??= []).push(
  item('japanese-x30', '야채튀김', 4000, x(3,0)),
  item('japanese-x20', '어묵탕', 5000, x(2,0))
);
(stores.japanese.categories['음료'] ??= []).push(
  item('japanese-sa03', '사과주스', 3000, sa(0,3)),
  item('japanese-b11', '레모네이드', 3500, b(1,1))
);
(stores.bakery.categories['디저트'] ??= []).push(
  item('bakery-m02', '마카롱', 3500, m(0,2)),
  item('bakery-x22', '티라미수', 5500, x(2,2)),
  item('bakery-b31', '치즈케이크', 5800, b(3,1))
);
(stores.bakery.categories['음료'] ??= []).push(
  item('bakery-sd31', '핫초코', 4500, sd(3,1)),
  item('bakery-b01', '딸기 스무디', 5000, b(0,1)),
  item('bakery-b30', '따뜻한 카페라떼', 4500, b(3,0))
);
(stores.salad.categories['수프·곁들임'] ??= []).push(
  item('salad-br31', '에그 샌드위치', 6000, br(3,1)),
  item('salad-br00', '크루아상', 3500, br(0,0)),
  item('salad-n11', '마늘빵', 3000, n(1,1))
);
(stores.salad.categories['음료'] ??= []).push(
  item('salad-b01', '딸기 스무디', 5000, b(0,1)),
  item('salad-b11', '레모네이드', 4500, b(1,1))
);
(stores.salad.categories['디저트'] ??= []).push(
  item('salad-sd33', '플레인요거트', 3500, sd(3,3))
);
(stores.icecream.categories['특별 디저트'] ??= []).push(
  item('icecream-m12', '과일와플', 6500, m(1,2)),
  item('icecream-m02', '마카롱', 3500, m(0,2)),
  item('icecream-br02', '초코머핀', 3500, br(0,2))
);
(stores.icecream.categories['음료'] ??= []).push(
  item('icecream-x23', '딸기 셰이크', 5000, x(2,3)),
  item('icecream-b11', '레모네이드', 4000, b(1,1)),
  item('icecream-sd31', '핫초코', 4500, sd(3,1))
);

stores.convenience={name:'무인편의점',type:'무인 간식·문구점',description:'아이스크림, 과자, 음료, 문구와 완구를 골라요. 상품과 가격은 매장마다 달라요.',color:'#385f9f',preview:[us(0,0),us(3,2),us(0,3)],categories:{
  '아이스크림':[item('icebar','초코 아이스크림 바',1500,us(0,0),{best:true}),item('fruitbar','과일 아이스바',1000,us(1,0)),item('icesandwich','아이스크림 샌드',2000,us(2,0)),item('icecone','아이스크림 콘',2500,us(3,0))],
  '과자·젤리':[item('chips','감자칩',2000,us(0,1)),item('gummies','곰젤리',1500,us(1,1)),item('chocobar','초콜릿 바',2000,us(2,1)),item('crackers','크래커',1500,us(3,1)),item('fruitjelly','과일 젤리컵',2500,co(0,1)),item('cookiepack','포장 초코칩 쿠키',2000,fix(1,3))],
  '음료':[item('conwater','생수',1000,co(0,3)),item('bananamilk','바나나 우유',1800,co(1,3)),item('orangebox','오렌지 주스',1500,co(2,3)),item('concola','콜라',1500,co(3,3)),item('conicedtea','아이스티',1800,sd(0,0))],
  '문구':[item('notebook','스프링 노트',2000,us(0,2)),item('pencils','샤프 2개',3000,us(1,2)),item('eraser','지우개',500,us(2,2)),item('stickers','스티커',2000,us(3,2))],
  '완구·카드':[item('squishy','말랑이',5000,us(0,3),{best:true}),item('slime','슬라임',4000,us(1,3)),item('pokemoncard','포켓몬 카드 팩',5000,co(1,0)),item('miniblocks','미니 블록',7000,us(3,3))]
}};

// Each line is a complete order. A suffix after * is the quantity.
const missionPlans={
  gimbap:['basic,ramyeon','tuna','cheese,tteok','eggroll,udon','bibimbap','stew,dumpling','cutlet,fishcake','kimchirice,fritter','mini*2','basic*2,ramyeon','cutletroll,tteok','tuna,dumpling','bibimbap,fishcake','cheese*2','eggroll,udon,fritter'],
  chinese:['jajang,tangsuyuk','jjamppong','friedrice,dumplingcn','maporice','shrimpfriedrice,eggsoup','udoncn,springroll','jajang*2','jjamppong,dumplingcn','friedrice,tangsuyuk','maporice,springroll','shrimpfriedrice','udoncn,eggsoup','jajang,friedrice','jjamppong*2','friedrice,dumplingcn,springroll'],
  cafe:['latte:차갑게,cheesecake','americano:따뜻하게','americano:차갑게,croissant','latte:따뜻하게,chococake','smoothie','lemonade,tiramisu','matchalatte,cheesecake','peachtea,croissant','americano:따뜻하게*2','latte:차갑게,smoothie','lemonade,chococake','americano:차갑게,latte:따뜻하게','peachtea*2','matchalatte,tiramisu','smoothie,cheesecake,croissant'],
  burger:['cheeseburger:세트','burger:단품,fries','chickenburger:세트','shrimpburger:단품,cola','doubleburger:세트','cheeseburger:단품,nuggets','burger:세트,sundae','chickenburger:단품,onionrings','shrimpburger:세트','doubleburger:단품,strawberryshake','cheeseburger:단품*2','burger:단품,wings','chickenburger:세트,sundae','shrimpburger:단품,fries,cola','doubleburger:세트,onionrings'],
  pizza:['pepperoni,pizzacola','cheesepizza','bulgogipizza,garlicbread','veggiepizza,pizzacola','combopizza,pizzafries','pepperoni*2','cheesepizza,garlicbread','bulgogipizza,pizzacola','veggiepizza,pizzafries','combopizza,garlicbread','pepperoni,cheesepizza','bulgogipizza*2','veggiepizza,garlicbread,pizzacola','combopizza,pizzacola','cheesepizza,pizzafries,pizzacola'],
  chicken:['friedchicken,chickencola','spicychicken','soychicken,chickenfries','bonelesschicken,chickencola','drumsticks,chickenonion','friedchicken*2','spicychicken,chickencola','soychicken,chickenonion','bonelesschicken,chickenfries','drumsticks,chickencola','friedchicken,chickenfries','spicychicken,chickenonion','soychicken*2','bonelesschicken,chickenonion,chickencola','drumsticks,chickenfries,chickencola'],
  japanese:['sushiset,jpudon','salmon','jpramen,jpdumpling','katsudon,tempura','jpudon','sushiset*2','salmon,jpdumpling','jpramen,tempura','katsudon,jpudon','sushiset,jpdumpling','salmon,tempura','jpramen*2','katsudon,jpdumpling','jpudon,tempura','sushiset,jpramen,jpdumpling']
};
const extraMissionPlans={
  gimbap:['basic','ramyeon','tteok','dumpling','fishcake','tuna,ramyeon','cheese,fishcake','cutlet,udon','eggroll,tuna','basic,ramyeon,tteok','cutletroll*2','bibimbap,dumpling,fritter','cheese*2,udon','kimchirice,tteok,fishcake','tuna,eggroll,ramyeon'],
  chinese:['jajang','friedrice','udoncn','dumplingcn','eggsoup','jajang,dumplingcn','jjamppong,eggsoup','friedrice,springroll','udoncn,tangsuyuk','jajang,jjamppong,dumplingcn','friedrice*2,eggsoup','maporice,springroll,eggsoup','shrimpfriedrice,dumplingcn,springroll','jjamppong*2,tangsuyuk','jajang,udoncn,springroll'],
  cafe:['croissant','chococake','tiramisu','cheesecake','matchalatte','americano:차갑게','latte:따뜻하게','smoothie,croissant','lemonade,cheesecake','latte:차갑게*2','americano:따뜻하게,croissant,cheesecake','peachtea*2,chococake','smoothie,lemonade,tiramisu','americano:차갑게,latte:차갑게','matchalatte,peachtea,cheesecake'],
  burger:['fries','nuggets','onionrings','cola','sundae','cheeseburger:단품','burger:단품','chickenburger:단품','shrimpburger:단품','burger:세트,fries,cola','cheeseburger:세트,nuggets','chickenburger:단품*2','doubleburger:세트,cola','shrimpburger:세트,onionrings,sundae','cheeseburger:단품,fries,strawberryshake'],
  pizza:['pepperoni','veggiepizza','combopizza','garlicbread','pizzacola','cheesepizza,pizzacola','bulgogipizza,pizzafries','veggiepizza,garlicbread','combopizza,cheesepizza','pepperoni*2,pizzacola','cheesepizza,bulgogipizza,pizzacola','veggiepizza*2,pizzafries','combopizza,garlicbread,pizzafries','pepperoni,veggiepizza,pizzacola','bulgogipizza,cheesepizza,garlicbread'],
  chicken:['friedchicken','soychicken','bonelesschicken','chickenfries','chickencola','spicychicken,chickenfries','soychicken,chickencola','bonelesschicken,chickenonion','drumsticks,chickenfries','friedchicken*2,chickencola','spicychicken,chickenonion,chickenfries','soychicken*2,chickenfries','bonelesschicken,chickencola,chickenfries','drumsticks*2','friedchicken,spicychicken,chickencola'],
  japanese:['sushiset','jpramen','katsudon','tempura','jpdumpling','sushiset,tempura','salmon,jpudon','jpramen,katsudon','jpudon,jpdumpling','sushiset*2,tempura','salmon,jpramen,jpdumpling','katsudon*2','jpudon,tempura,jpdumpling','sushiset,salmon','jpramen*2,jpdumpling']
};
const newMenuMissions={
  gimbap:['beefroll','anchovyroll,fishcake','softtofu','porkrice,dumpling'],
  chinese:['ganjajang','chilishrimp,friedrice'],
  cafe:['vanillalatte,macaron','grapefruitade,waffle','macaron*2','waffle,americano:차갑게'],
  burger:['bulgogiburger:세트','cheesesticks,cola'],
  pizza:['sweetpotatopizza,pizzacola'],
  chicken:['halfchicken,chickencola','cheeseballs,chickenfries'],
  japanese:['coldsoba,tempura']
};
const additionalStoreMissions={
  bakery:['breadcroissant','saltbread','creambun','redbeanbun','soborobun','garlictoast','hamsandwich','eggsandwich','chocomuffin','glazeddonut',
    'saltbread,milkb','breadcroissant,orangejuiceb','hamsandwich,milkb','eggsandwich,orangejuiceb','strawberrycakeb,milkb','glazeddonut,chocomuffin','scone,cinnamonroll','sausagebread,orangejuiceb','creambun,redbeanbun','garlictoast,hamsandwich',
    'breadcroissant*2','saltbread*2,milkb','hamsandwich,glazeddonut,orangejuiceb','eggsandwich,strawberrycakeb,milkb','sausagebread*2','creambun,soborobun,orangejuiceb','redbeanbun*2,glazeddonut','garlictoast,scone,milkb','cinnamonroll,chocomuffin,orangejuiceb','strawberrycakeb*2'],
  salad:['chickensalad','salmonsalad','tofusalad','avocadosalad','cobbsalad','shrimpsalad','grainbowl','fruitsalad','pumpkinsoup','mushroomsoup',
    'chickensalad,water','salmonsalad,applejuice','tofusalad,pumpkinsoup','avocadosalad,boiledegg','cobbsalad,breadroll','shrimpsalad,tomatosoup','grainbowl,yogurt','fruitsalad,water','pumpkinsoup,breadroll','mushroomsoup,boiledegg',
    'chickensalad*2','salmonsalad,pumpkinsoup,water','tofusalad,yogurt,applejuice','avocadosalad*2,water','cobbsalad,tomatosoup,breadroll','shrimpsalad,boiledegg,applejuice','grainbowl*2,mushroomsoup','fruitsalad,yogurt,water','chickensalad,salmonsalad,water','avocadosalad,grainbowl,pumpkinsoup'],
  icecream:['vanillacup','chocolatecup','strawberrycup','mintcup','mangosorbet','blueberrysorbet','greenteacup','cookiescup','vanillacone','chocolatecone',
    'strawberrycone,fruitpopsicle','swirlcone,icesandwich','vanillacup,chocolatecup','strawberrycup,mintcup','mangosorbet,blueberrysorbet','greenteacup,cookiescup','wafflesundae,fruitpopsicle','bananasplit,icesandwich','vanillacone,chocolatecone','strawberrycone,swirlcone',
    'vanillacup*2','chocolatecup,strawberrycup,fruitpopsicle','mintcup*2','mangosorbet,blueberrysorbet,icesandwich','greenteacup,cookiescup,vanillacone','wafflesundae,bananasplit,fruitpopsicle','swirlcone*2,fruitpopsicle','strawberrycone,vanillacone,chocolatecone','icesandwich*2,vanillacup','cookiescup,wafflesundae,fruitpopsicle']
};
const expandedMissionPlans={
  gimbap:['spicyroll','cheeseramyeon,gimbapwater','coldnoodles','kimchiudon,gimbapcola','currycutlet,gimbapjuice','cheesetteok,shrimpdumpling','teriyakibowl,gimbapwater','spicyroll*2,cheeseramyeon'],
  chinese:['spicyjajang','seafoodrice,cncola','shrimpdumplingcn','seafoodudon,cnwater','curryricecn,cnorange','sweetshrimp,cncoleslaw','spicyjajang*2','seafoodrice,shrimpdumplingcn,cncola'],
  cafe:['icedcoffee','grapeade,cookie','hotchocolate,brownie','peachsmoothie','strawberrycake,icedtea','mocha,plainyogurt','caramellatte,cookie','icedcoffee*2,brownie'],
  burger:['tenders','cheeseburger:단품,tenders','spicychickenburger:세트','hashbrown,burgerwater','eggcheeseburger:단품,coleslaw','tenders,cornsalad,burgericedtea','burgergarlicbread,burgerorange','tenders*2,burgercookie'],
  pizza:['hawaiianpizza','cheesecrustpizza,pizzawater','cheesegarlicbread','pizzasalad,pizzaorange','pizzatenders,pizzacola','hawaiianpizza,pizzabrownie','cheesecrustpizza*2','cheesegarlicbread,pizzasalad,pizzawater'],
  chicken:['chickentenders','spicyboneless,chickenwater','chickencoleslaw','honeychicken,chickenicedtea','chickencorn,chickenhash','chickentenders,chickenorange','spicyboneless*2','honeychicken,chickencoleslaw,chickenwater'],
  japanese:['eggsushi','salmonplate,jpwater','porkramen','teriyakidon,jpsalad','shrimpgyoza,jpicedtea','coldjpnoodles,jporange','eggsushi*2','salmonplate,shrimpgyoza,jpwater'],
  bakery:['cheesegarlictoast','bakerybrownie,bakeryicedcoffee','chickensandwich','bakeryyogurt,bakerywater','chococookiebread,bakeryicedtea','veggiesandwich,bakerybrownie','cheesegarlictoast*2','chickensandwich,bakeryyogurt,bakerywater'],
  salad:['salmonpoke','saladgrapeade,greenside','teriyakibowl','cornside,saladcookie','saladorange,hashside','salmonpoke,saladbrownie','teriyakibowl*2','greenside,saladicedtea,saladcookie'],
  icecream:['peachcup','mintcone,icewater','vanillayogurtcup','cookiescone,icecookie','icebrownie,iceicedtea','icestrawberrycake,icegrapeade','peachcup*2','icebrownie,cookiescone,icewater'],
  convenience:['icebar','fruitbar','icesandwich','icecone','chips','gummies','conwater','notebook','eraser','stickers','squishy','slime','pokemoncard','miniblocks',
    'icebar,conwater','fruitbar,gummies','icesandwich,chocobar','icecone,concola','chips,conicedtea','crackers,bananamilk','notebook,pencils','eraser,stickers','squishy,fruitjelly','pokemoncard,orangebox',
    'icebar*2','fruitbar*2,conwater','gummies,crackers,chocobar','icecone,icebar,conwater','notebook,pencils,eraser','stickers,slime,conicedtea','pokemoncard,miniblocks,icebar','chips,cookiepack,bananamilk','squishy*2','icesandwich,fruitjelly,orangebox','miniblocks,stickers,gummies','icebar,fruitbar,icesandwich']
};
const missions=Object.fromEntries(Object.keys(stores).map(store=>[store,[...(additionalStoreMissions[store]||[...(missionPlans[store]||[]),...(extraMissionPlans[store]||[]),...(newMenuMissions[store]||[])]),...(expandedMissionPlans[store]||[])].map((plan,index)=>{
  const items=plan.split(',').map(part=>{const [id,quantity]=part.split('*');return {id,qty:Number(quantity||1)}});
  const hasQuantity=items.some(item=>item.qty>1), optionCount=items.filter(item=>item.id.includes(':')).length;
  const level=items.length===1&&!hasQuantity&&!optionCount?'쉬움':items.length<=2&&!hasQuantity&&optionCount<=1?'보통':'도전';
  return {dining:store==='convenience'?'포장':index%2===0?'매장 식사':'포장',level,items};
})]));
let state={mode:'free',store:null,stage:'home',dining:null,category:null,cart:[],help:true,timer:false,seconds:120,timerId:null,option:null,call:false,notice:'',payment:null,cashPieces:[],missionIndex:{},difficulty:'전체',diningError:false};
function allItems(){return Object.values(stores[state.store]?.categories||{}).flat()}
function findItem(id){return allItems().find(x=>x.id===id)}
function foodArt(p,cls=''){
  if(p.cols===1&&p.rows===1)return `<span class="food-art single-art ${cls}" aria-hidden="true" style="--sheet:url('assets/${p.sheet}?v=17')"></span>`;
  const inset=p.cols===4&&p.rows===4?0.009:0;
  const scale=1+inset*2;
  const x=(p.col*scale+inset)/(p.cols*scale-1)*100;
  const y=(p.row*scale+inset)/(p.rows*scale-1)*100;
  return `<span class="food-art ${cls}" aria-hidden="true" style="--sheet:url('assets/${p.sheet}?v=11');--size-x:${p.cols*scale*100}%;--size-y:${p.rows*scale*100}%;--x:${x}%;--y:${y}%"></span>`;
}
function moneyInCart(){return state.cart.reduce((sum,x)=>sum+x.price*x.qty,0)}
function countInCart(){return state.cart.reduce((sum,x)=>sum+x.qty,0)}
function currentStore(){return stores[state.store]}
function diningName(value){return state.store==='convenience'&&value==='포장'?'가져가기':value}
function announce(message){$('#announcer').textContent='';setTimeout(()=>$('#announcer').textContent=message,10)}
function toast(message){document.querySelector('.toast')?.remove();const node=document.createElement('div');node.className='toast';node.textContent=message;document.body.append(node);announce(message);setTimeout(()=>node.remove(),3000)}
function resetPractice(keepStore=true){clearInterval(state.timerId);state={...state,store:keepStore?state.store:null,stage:keepStore?'welcome':'home',dining:keepStore&&state.store==='convenience'?'포장':null,diningError:false,category:null,cart:[],seconds:120,timerId:null,option:null,call:false,notice:'',payment:null,cashPieces:[]};render()}
function startTimer(){clearInterval(state.timerId);if(!state.timer)return;state.timerId=setInterval(()=>{if(['success','home','welcome','timeout'].includes(state.stage))return;state.seconds--;const time=$('#time-left');if(time)time.textContent=`${state.seconds}초`;if(state.seconds<=0){clearInterval(state.timerId);state.stage='timeout';render()}},1000)}
function setStage(stage){state.stage=stage;render();window.scrollTo({top:0,behavior:'smooth'})}
function missionNumber(){return state.missionIndex[state.store]||0}
function currentMission(){return missions[state.store][missionNumber()]}
function availableMissions(){return missions[state.store].map((mission,index)=>({mission,index})).filter(({mission})=>state.difficulty==='전체'||mission.level===state.difficulty).map(({index})=>index)}
function changeMission(step){const available=availableMissions();const position=available.indexOf(missionNumber());state.missionIndex[state.store]=available[(position+step+available.length)%available.length];resetPractice(true);announce(`미션 ${missionNumber()+1}번`)}
function selectDifficulty(level){state.difficulty=level;const available=availableMissions();if(!available.includes(missionNumber()))state.missionIndex[state.store]=available[0];resetPractice(true);announce(`${level} 난이도`)}
function missionText(){return currentMission().items.map(m=>{const [base,option]=m.id.split(':');return `${findItem(base)?.name||''}${option?` · ${option}`:''} ${m.qty}개`})}
function missionMatches(){const goal=currentMission();return state.dining===goal.dining&&state.cart.length===goal.items.length&&goal.items.every(m=>state.cart.some(x=>x.id===m.id&&x.qty===m.qty))}
function renderHome(){return `<section class="home-intro"><h1>어디에서 주문해 볼까요?</h1><p>가게를 고르고, 화면을 눌러 주문을 연습해요.</p></section><h2 class="section-label">1. 연습 방법</h2><div class="mode-grid"><button class="mode-card ${state.mode==='free'?'selected':''}" data-action="mode" data-value="free" aria-pressed="${state.mode==='free'}"><span class="mode-icon">▤</span><span><strong>자유 연습</strong><small>먹고 싶은 것을 마음대로 주문해요</small></span></button><button class="mode-card ${state.mode==='mission'?'selected':''}" data-action="mode" data-value="mission" aria-pressed="${state.mode==='mission'}"><span class="mode-icon">◎</span><span><strong>미션 연습</strong><small>미션에 적힌 것을 보고 주문해요</small></span></button></div><h2 class="section-label">2. 가게 고르기</h2><div class="store-grid">${Object.entries(stores).map(([id,s])=>`<button class="store-card" data-action="store" data-value="${id}" style="--accent:${s.color}"><span class="store-top"><span class="store-icon">${foodArt(s.preview[0])}</span><span><strong>${s.name}</strong><small>${s.type}</small></span></span><span class="store-body"><p>${s.description}</p><span class="preview-foods">${s.preview.map(p=>foodArt(p)).join('')}</span><span class="start-link">연습 시작 →</span></span></button>`).join('')}</div>`}
function guideText(){switch(state.stage){case'welcome':return state.store==='convenience'?'화면의 “상품 고르기”를 눌러요.':'화면의 “주문 시작”을 눌러요.';case'dining':return state.mode==='mission'?'미션에 적힌 식사 방법을 골라요.':'매장 식사 또는 포장을 골라요.';case'menu':return countInCart()?'더 고르거나 “주문 확인”을 눌러요.':state.store==='convenience'?'상품을 골라 눌러요.':'메뉴를 골라 눌러요.';case'confirm':return `${state.store==='convenience'?'상품과':'메뉴와'} 개수, 금액을 확인한 뒤 “결제하기”를 눌러요.`;case'pay':return'결제 방법을 하나 골라요.';case'card':return'연습용 카드를 투입구로 끌어 놓아요.';case'scan':return'화면의 QR 그림을 눌러요.';case'cash':return'지폐와 동전을 눌러 결제할 금액을 맞춰요.';case'processing':return'결제하는 중이에요. 잠시 기다려요.';case'success':return'주문이 끝났어요. 주문 번호를 확인해요.';case'timeout':return'시간이 끝났어요. 다시 연습할 수 있어요.';default:return''}}
function guide(){return `<aside class="guide"><div class="guide-card"><p class="guide-eyebrow">지금 할 일</p><p class="guide-text">${guideText()}</p>${state.mode==='mission'?`<div class="warning"><strong>미션 ${missionNumber()+1} / ${missions[state.store].length} · ${currentMission().level}</strong>${state.store==='convenience'?'':`<p class="mission-place">식사 방법: <b>${diningName(currentMission().dining)}</b></p>`}<ol class="mission-list">${missionText().map(s=>`<li>${s}</li>`).join('')}</ol>${state.stage==='welcome'?`<p class="difficulty-label">난이도 고르기</p><div class="difficulty-picker" aria-label="미션 난이도">${['전체','쉬움','보통','도전'].map(level=>`<button data-action="difficulty" data-value="${level}" aria-pressed="${state.difficulty===level}">${level}</button>`).join('')}</div><div class="mission-nav"><button class="outline-button" data-action="previous-mission">이전 미션</button><button class="outline-button" data-action="next-mission">다른 미션</button></div>`:''}</div>`:''}</div>${state.stage==='welcome'?`<div class="guide-card"><button class="toggle-row" data-action="help" aria-pressed="${state.help}"><span><strong>반짝이 도움</strong><small>다음에 누를 곳을 표시해요</small></span><span class="switch"></span></button><button class="toggle-row" data-action="timer" aria-pressed="${state.timer}"><span><strong>남은 시간</strong><small>켜면 120초 안에 주문해요</small></span><span class="switch"></span></button></div>`:''}</aside>`}
function stepBar(){const shop=state.store==='convenience';const n=shop?({menu:1,confirm:1,pay:2,card:2,scan:2,cash:2,processing:2,success:3}[state.stage]||0):({dining:1,menu:2,confirm:2,pay:3,card:3,scan:3,cash:3,processing:3,success:4}[state.stage]||0);const steps=shop?['상품 선택','결제','완료']:['매장/포장','메뉴 선택','결제','완료'];return `<div class="stepbar ${shop?'shop-steps':''}">${steps.map((x,i)=>`<span class="${n===i+1?'current':''}">${i+1}. ${x}</span>`).join('')}</div>`}
function kioskHead(){return `<div class="kiosk-top"><span class="kiosk-name">${currentStore().name}</span><span class="kiosk-top-actions"><span class="kiosk-mini" id="time-left">${state.timer?`${state.seconds}초`:'연습용 키오스크'}</span><button class="store-home-button" data-action="reset">매장 처음으로</button></span></div>`}
function welcome(){const s=currentStore();return `<div class="kiosk-home"><div><h2>어서 오세요!</h2><p>${state.store==='convenience'?'상품을 고르고 결제해요':'여기에서 주문하고 결제해요'}</p></div><div class="home-art">${s.preview.map(p=>foodArt(p)).join('')}</div><button class="home-touch ${state.help?'help-glow':''}" data-action="begin">☝ ${state.store==='convenience'?'상품 고르기':'주문 시작'}</button></div>`}
function dining(){return `<div class="screen-body"><h2>어디에서 드시나요?</h2><p class="subcopy">${state.mode==='mission'?'미션에 적힌 식사 방법을 골라요.':'식사할 장소를 골라요.'}</p><div class="big-choices"><button class="big-choice ${state.help&&(state.mode!=='mission'||currentMission().dining==='매장 식사')?'help-glow':''}" data-action="dining" data-value="매장 식사">${foodArt(dineInArt,'choice-art')}<strong>매장 식사</strong><small>가게 안에서 먹어요</small></button><button class="big-choice ${state.help&&(state.mode!=='mission'||currentMission().dining==='포장')?'help-glow':''}" data-action="dining" data-value="포장">${foodArt(takeoutArt,'choice-art')}<strong>포장</strong><small>가지고 가서 먹어요</small></button></div>${state.diningError?`<p class="dining-error" role="alert">이번 미션은 ${diningName(currentMission().dining)}입니다. 다시 골라요.</p>`:''}</div>${footer()}`}
function footer(extra=null){return `<div class="screen-footer"><small>※ 실제 결제는 이루어지지 않아요.</small>${extra===null?`<button class="outline-button" data-action="call">${state.store==='convenience'?'도움 요청':'직원 호출'}</button>`:extra}</div>`}
function menu(){const s=currentStore();const category=state.category||Object.keys(s.categories)[0];return `<div class="screen-body menu-layout"><div><div class="category-tabs" role="tablist" aria-label="${state.store==='convenience'?'상품 종류':'메뉴 종류'}">${Object.keys(s.categories).map(c=>`<button role="tab" aria-selected="${category===c}" data-action="category" data-value="${c}">${c}</button>`).join('')}</div><div class="food-grid">${s.categories[category].map(x=>`<button class="food-card" data-action="item" data-value="${x.id}" aria-label="${x.name} ${fmt(x.price)} 선택">${foodArt(x.picture)}<strong>${x.name}${x.best?'<em>인기</em>':''}</strong><small>${fmt(x.price)}${x.set?'부터':''}</small></button>`).join('')}</div></div><section class="cart" aria-label="주문 내역"><div class="cart-title"><span>주문 내역</span><span>${countInCart()}개</span></div>${state.cart.length?`<div class="cart-items">${state.cart.map(x=>`<div class="cart-item"><strong>${x.name}</strong><small>${fmt(x.price*x.qty)}</small><div class="quantity"><button data-action="minus" data-value="${x.id}" aria-label="${x.name} 한 개 빼기">−</button><b>${x.qty}</b><button data-action="plus" data-value="${x.id}" aria-label="${x.name} 한 개 더하기">+</button><button class="remove" data-action="remove" data-value="${x.id}" aria-label="${x.name} 삭제">삭제</button></div></div>`).join('')}</div>`:`<p class="cart-empty">${state.store==='convenience'?'상품을':'메뉴를'} 누르면<br>여기에 담겨요.</p>`}<div class="cart-bottom"><div class="cart-total"><span>총 금액</span><strong>${fmt(moneyInCart())}</strong></div><div class="cart-actions"><button class="primary-button ${state.help&&state.cart.length?'help-glow':''}" data-action="confirm" ${state.cart.length?'':'disabled'}>주문 확인</button><button class="outline-button" data-action="clear" ${state.cart.length?'':'disabled'}>전체 취소</button></div></div></section></div>${footer()}`}
function confirm(){return `<div class="screen-body"><h2>주문을 확인해 주세요</h2><p class="subcopy">${state.store==='convenience'?'상품과':'메뉴와'} 개수가 맞나요?</p><div class="review-box">${state.store==='convenience'?'':`<div class="review-row"><strong>식사 장소</strong><strong>${diningName(state.dining)}</strong></div>`}${state.cart.map(x=>`<div class="review-row"><span>${x.name} <small>${x.qty}개</small></span><strong>${fmt(x.price*x.qty)}</strong></div>`).join('')}<div class="review-row review-total"><span>총 결제 금액</span><strong>${fmt(moneyInCart())}</strong></div></div>${state.mode==='mission'&&!missionMatches()?`<div class="warning">미션에 적힌 ${state.store==='convenience'?'상품과':'메뉴와'} 주문 내역이 달라요. 다시 확인해요.</div>`:''}<div class="review-actions"><button class="outline-button" data-action="back-menu">${state.store==='convenience'?'상품':'메뉴'} 수정</button><button class="primary-button ${state.help?'help-glow':''}" data-action="pay-start">결제하기</button></div></div>${footer()}`}
function pay(){return `<div class="screen-body"><div class="pay-total"><span>결제할 금액</span><strong>${fmt(moneyInCart())}</strong></div><h2>결제 방법을 골라요</h2><p class="subcopy">연습용 결제예요.</p><div class="pay-choices payment-options"><button class="pay-choice ${state.help?'help-glow':''}" data-action="payment" data-value="카드">${foodArt(a(2,0),'payment-art')}<span><strong>카드</strong><small>카드를 투입구로 끌어요</small></span></button><button class="pay-choice" data-action="payment" data-value="간편결제">${foodArt(a(0,1),'payment-art')}<span><strong>간편결제</strong><small>QR 그림을 눌러요</small></span></button><button class="pay-choice" data-action="payment" data-value="현금">${foodArt(a(1,1),'payment-art')}<span><strong>현금</strong><small>지폐와 동전을 눌러 금액을 맞춰요</small></span></button></div></div>${footer('<button class="outline-button" data-action="back-confirm">이전</button>')}`}
function card(){return `<div class="screen-body"><div class="pay-total"><span>결제할 금액</span><strong>${fmt(moneyInCart())}</strong></div><div class="card-insert"><div><h2>카드를 끌어 넣어요</h2><p class="subcopy">연습용 카드를 잡고 투입구 안에 놓아요.</p></div><div class="card-workspace"><div class="card-source"><span class="card-area-label">① 카드를 잡아요</span><button class="fake-card ${state.help?'help-glow':''}" type="button" aria-label="연습용 카드. 투입구로 끌어 놓아요. 키보드는 엔터 키를 누르세요."><span>연습용 카드</span><small>1234 •••• •••• 5678</small></button></div><span class="card-direction" aria-hidden="true">➜</span><div class="card-target"><span class="card-area-label">② 여기에 놓아요</span><div class="card-dropzone ${state.help?'help-glow':''}" aria-label="카드 투입구"><div class="card-reader"><div class="reader-display">카드 투입구</div><div class="reader-slot"></div><div class="reader-light"></div></div></div></div></div><p class="card-feedback" id="card-feedback" role="status" aria-live="polite">카드를 투입구까지 끌어 주세요.</p></div></div>${footer('<button class="outline-button" data-action="back-pay">이전</button>')}`}
function paymentPractice(){return `<div class="screen-body"><div class="pay-total"><span>결제할 금액</span><strong>${fmt(moneyInCart())}</strong></div><div class="payment-practice"><h2>QR 그림을 눌러요</h2><p class="subcopy">QR을 기계에 보여 주는 연습이에요.</p><button class="illustrated-action ${state.help?'help-glow':''}" data-action="complete-payment" aria-label="QR 결제 연습 완료">${foodArt(a(0,1),'practice-art')}<strong>QR 보여 주기</strong></button></div></div>${footer('<button class="outline-button" data-action="back-pay">이전</button>')}`}
const cashDenominations=[{value:50000,label:'5만 원 지폐',kind:'note'},{value:10000,label:'만 원 지폐',kind:'note'},{value:5000,label:'5천 원 지폐',kind:'note'},{value:1000,label:'천 원 지폐',kind:'note'},{value:500,label:'500원 동전',kind:'coin'},{value:100,label:'100원 동전',kind:'coin'}];
function cashPaid(){return state.cashPieces.reduce((sum,value)=>sum+value,0)}
function cash(){const due=moneyInCart(),paid=cashPaid(),remaining=due-paid;return `<div class="screen-body cash-screen"><h2>지폐와 동전을 눌러요</h2><p class="subcopy">결제할 금액과 같은 금액을 만들어 주세요.</p><div class="cash-status" role="status" aria-live="polite"><div><span>결제할 금액</span><strong>${fmt(due)}</strong></div><div><span>낸 금액</span><strong>${fmt(paid)}</strong></div><div class="cash-remaining ${remaining===0?'cash-exact':''}"><span>남은 금액</span><strong>${fmt(remaining)}</strong></div></div><div class="cash-grid">${cashDenominations.map(({value,label,kind})=>`<button class="cash-choice ${kind==='note'?'cash-note':'cash-coin'} ${state.help&&remaining>0&&value<=remaining?'help-cash':''}" data-action="cash-add" data-value="${value}" aria-label="${label} 넣기" ${value>remaining?'disabled':''}><span class="cash-face cash-${value}" aria-hidden="true">${kind==='note'?`<small>연습용 지폐</small><strong>${value.toLocaleString('ko-KR')}</strong><i>₩</i>`:`<strong>${value}</strong><small>원</small>`}</span><span class="cash-label">${label}</span></button>`).join('')}</div><div class="cash-controls"><p>${remaining===0?'금액이 맞아요! 결제 완료를 눌러요.':paid===0?'지폐나 동전을 눌러 보세요.':`${fmt(remaining)} 더 내면 돼요.`}</p><div><button class="outline-button" data-action="cash-undo" ${state.cashPieces.length?'':'disabled'}>마지막 것 빼기</button><button class="outline-button" data-action="cash-clear" ${state.cashPieces.length?'':'disabled'}>처음부터</button></div></div><button class="primary-button cash-finish ${remaining===0&&state.help?'help-glow':''}" data-action="complete-payment" ${remaining===0?'':'disabled'}>결제 완료</button></div>${footer('<button class="outline-button" data-action="back-pay">이전</button>')}`}
function processing(){return `<div class="screen-body retry"><h2>결제하는 중이에요</h2><p>잠시 기다려 주세요.</p></div>${footer()}`}
function success(){return `<div class="screen-body success">${foodArt(a(2,1),'receipt-art')}<h2>${state.mode==='mission'?`미션 ${missionNumber()+1} 성공!`:'주문을 마쳤어요!'}</h2><p>영수증에서 주문 내용을 확인해요.</p><div class="ticket"><div class="review-row"><strong>${currentStore().name}</strong><span>주문 번호 014</span></div><div class="review-row"><span>${diningName(state.dining)} · ${state.payment}</span><span>연습용</span></div>${state.cart.map(x=>`<div class="review-row"><span>${x.name} ${x.qty}개</span><span>${fmt(x.price*x.qty)}</span></div>`).join('')}<div class="review-row review-total"><span>합계</span><strong>${fmt(moneyInCart())}</strong></div></div><div class="success-actions">${state.mode==='mission'?'<button class="primary-button" data-action="next-mission">다음 미션</button>':''}<button class="outline-button" data-action="again">${state.mode==='mission'?'같은 미션 다시 하기':'같은 가게 다시 하기'}</button><button class="outline-button" data-action="home">다른 가게 고르기</button></div></div>${footer('')}`}
function timeout(){return `<div class="screen-body retry"><h2>시간이 끝났어요</h2><p>괜찮아요. 다시 해 볼 수 있어요.<br>시간을 끄고 천천히 연습해도 좋아요.</p><button class="primary-button" data-action="again">다시 하기</button></div>${footer()}`}
function optionDialog(){if(!state.option)return'';const x=findItem(state.option);let options=x.temperature?[{label:'따뜻하게',price:x.price,picture:state.option==='americano'?b(1,0):b(3,0)},{label:'차갑게',price:x.price,picture:state.option==='americano'?b(0,0):b(2,0)}]:[{label:'단품',price:x.price,picture:x.picture},{label:'세트',price:x.price+3500,picture:x.picture}];return `<div class="callout"><div class="callout-box" role="dialog" aria-modal="true" aria-label="${x.name} 선택"><h3>${x.name}</h3><p>${x.temperature?'따뜻하게 또는 차갑게 골라요.':'단품 또는 세트를 골라요.'}</p><div class="pay-choices">${options.map(o=>`<button class="pay-choice" data-action="choose-option" data-value="${o.label}">${foodArt(o.picture,'option-art')}<span><strong>${o.label}</strong><small>${fmt(o.price)}</small></span></button>`).join('')}</div><button class="outline-button" data-action="close-option" style="margin-top:12px">취소</button></div></div>`}
function practice(){const s=currentStore();const content={welcome:welcome,dining,menu,confirm,pay,card,scan:paymentPractice,cash,processing,success,timeout}[state.stage]();return `<div class="practice-layout" style="--accent:${s.color}">${guide()}<div class="kiosk-frame"><div class="kiosk-screen">${state.stage==='welcome'?content:kioskHead()+stepBar()+content}${state.call?`<div class="callout"><div class="callout-box" role="dialog" aria-modal="true"><h3>${state.store==='convenience'?'도움을 요청했어요':'직원이 왔어요'}</h3><p>천천히 다시 해 보세요.<br>도움이 필요하면 선생님께 말해요.</p><button class="primary-button" data-action="close-call">확인</button></div></div>`:''}${optionDialog()}</div><div class="kiosk-hardware"><span><span class="hardware-slot"></span>영수증</span><span><span class="hardware-slot"></span>카드 투입구</span></div></div></div>`}
function render(){const app=$('#app');app.innerHTML=state.stage==='home'?renderHome():practice();$('#change-store').hidden=state.stage==='home';document.title=`키오스크 연습실${state.store?` · ${currentStore().name}`:''}`}
function add(item,option){const id=option?`${item.id}:${option.label}`:item.id;const name=option?`${item.name} · ${option.label}`:item.name;const price=option?option.price:item.price;const existing=state.cart.find(x=>x.id===id);if(existing)existing.qty++;else state.cart.push({id,name,price,qty:1});state.option=null;render();toast(`${name} 1개를 담았어요.`)}
function act(action,value){switch(action){case'mode':state.mode=value;render();break;case'store':state.store=value;state.category=Object.keys(currentStore().categories)[0];if(!availableMissions().includes(missionNumber()))state.missionIndex[value]=availableMissions()[0];resetPractice(true);break;case'home':resetPractice(false);break;case'reset':resetPractice(true);break;case'again':resetPractice(true);break;case'next-mission':changeMission(1);break;case'previous-mission':changeMission(-1);break;case'difficulty':selectDifficulty(value);break;case'help':state.help=!state.help;render();break;case'timer':state.timer=!state.timer;state.seconds=120;startTimer();render();break;case'begin':if(state.store==='convenience'){state.dining='포장';setStage('menu')}else setStage('dining');startTimer();break;case'dining':if(state.mode==='mission'&&value!==currentMission().dining){state.diningError=true;render();announce(`이번 미션은 ${diningName(currentMission().dining)}입니다. 다시 골라요.`);break}state.diningError=false;state.dining=value;setStage('menu');break;case'category':state.category=value;render();break;case'item':{const x=findItem(value);if(x.temperature||x.set){state.option=x.id;render()}else add(x);break}case'choose-option':{const x=findItem(state.option);const price=x.price+(value==='세트'?3500:0);add(x,{label:value,price});break}case'close-option':state.option=null;render();break;case'plus':state.cart.find(x=>x.id===value).qty++;render();break;case'minus':{const x=state.cart.find(x=>x.id===value);x.qty--;if(x.qty<=0)state.cart=state.cart.filter(y=>y.id!==value);render();break}case'remove':state.cart=state.cart.filter(x=>x.id!==value);render();break;case'clear':state.cart=[];render();toast('주문을 비웠어요. 다시 고를 수 있어요.');break;case'confirm':if(state.cart.length)setStage('confirm');break;case'back-menu':setStage('menu');break;case'back-confirm':setStage('confirm');break;case'pay-start':if(state.mode==='mission'&&!missionMatches()){toast(`미션 ${state.store==='convenience'?'상품을':'메뉴를'} 다시 확인해요.`);return}setStage('pay');break;case'payment':state.payment=value;state.cashPieces=[];setStage(value==='카드'?'card':value==='간편결제'?'scan':'cash');break;case'cash-add':{const amount=Number(value);if(state.stage==='cash'&&cashDenominations.some(x=>x.value===amount)&&amount<=moneyInCart()-cashPaid()){state.cashPieces.push(amount);render();announce(`${fmt(amount)} 넣었어요. 남은 금액은 ${fmt(moneyInCart()-cashPaid())}입니다.`)}break}case'cash-undo':if(state.stage==='cash'&&state.cashPieces.length){state.cashPieces.pop();render();announce(`남은 금액은 ${fmt(moneyInCart()-cashPaid())}입니다.`)}break;case'cash-clear':if(state.stage==='cash'){state.cashPieces=[];render();announce('현금을 다시 골라요.')}break;case'back-pay':setStage('pay');break;case'complete-payment':if(state.stage==='cash'&&cashPaid()!==moneyInCart())return;finishPayment();break;case'call':state.call=true;render();break;case'close-call':state.call=false;render();break}}
function finishPayment(){setStage('processing');clearInterval(state.timerId);setTimeout(()=>{if(state.stage==='processing')setStage('success')},900)}
let cardDrag=null;
function cardDropTarget(x,y){const zone=document.querySelector('.card-dropzone');if(!zone)return false;const r=zone.getBoundingClientRect();return x>=r.left&&x<=r.right&&y>=r.top&&y<=r.bottom}
document.addEventListener('pointerdown',e=>{const card=e.target.closest('.fake-card');if(state.stage!=='card'||!card||e.button!==0)return;cardDrag={card,id:e.pointerId,x:e.clientX,y:e.clientY,moved:false};card.setPointerCapture(e.pointerId);e.preventDefault()});
document.addEventListener('pointermove',e=>{if(!cardDrag||cardDrag.id!==e.pointerId||state.stage!=='card')return;const {card,x,y}=cardDrag;const dx=e.clientX-x,dy=e.clientY-y;if(Math.hypot(dx,dy)>6)cardDrag.moved=true;if(!cardDrag.moved)return;card.style.transform=`translate(${dx}px,${dy}px)`;card.classList.add('dragging');document.querySelector('.card-dropzone')?.classList.toggle('drop-ready',cardDropTarget(e.clientX,e.clientY))});
function endCardDrag(e){if(!cardDrag||cardDrag.id!==e.pointerId)return;const {card,moved}=cardDrag;const dropped=e.type==='pointerup'&&moved&&state.stage==='card'&&cardDropTarget(e.clientX,e.clientY);cardDrag=null;card.classList.remove('dragging');document.querySelector('.card-dropzone')?.classList.remove('drop-ready');if(dropped){finishPayment();return}card.style.transform='';const feedback=document.querySelector('#card-feedback');if(feedback)feedback.textContent=moved?'투입구 안에 놓아 주세요. 다시 해 볼까요?':'카드를 잡고 투입구로 끌어 주세요.'}
document.addEventListener('pointerup',endCardDrag);
document.addEventListener('pointercancel',endCardDrag);
document.addEventListener('keydown',e=>{if(state.stage==='card'&&e.target.closest('.fake-card')&&(e.key==='Enter'||e.key===' ')){e.preventDefault();finishPayment()}});
document.addEventListener('click',e=>{const button=e.target.closest('[data-action]');if(button&&!button.disabled)act(button.dataset.action,button.dataset.value)});
$('#change-store').addEventListener('click',()=>resetPractice(false));
render();
