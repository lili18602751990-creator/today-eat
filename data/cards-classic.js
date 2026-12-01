/* ===========================================================
   CARDS · 经典 24 张
   -----------------------------------------------------------
   最早的这一批，全部是外卖平台销量最高的品类，
   也全部挂上了场景标签，可以和新增的卡一起参与匹配。
   =========================================================== */

const CARDS_CLASSIC = [

  /* ===== 销量最高的那一档 ===== */
  { id: 'huangmenji', dish: '黄焖鸡米饭', order: '外卖直接搜 黄焖鸡米饭',
    type: '电影', title: '饮食男女', year: 1994, where: '老朱的厨房',
    hook: '老朱把砂锅端上桌，盖子一掀，白汽糊了镜头。三个女儿低头吃饭，谁也不说话。',
    link: '一个人的午饭不用讲道理，汤汁拌进去，吃完就行。',
    tags: ['cheap', 'meat', 'hot', 'carb', 'tired', 'home'], scenes: ['solo', 'office'] },

  { id: 'malatang', dish: '麻辣烫', order: '外卖直接搜 麻辣烫 / 麻辣拌',
    type: '电影', title: '火锅英雄', year: 2016, where: '防空洞里的洞子火锅',
    hook: '防空洞改的火锅店里，红汤滚得正凶，几个老同学把二十年的话都涮进了锅。',
    link: '一个人吃不了火锅，但可以点一份麻辣烫——锅还是那口锅。',
    tags: ['spicy', 'hot', 'lively', 'messy', 'cheap', 'night'], scenes: ['solo', 'office', 'company'] },

  { id: 'luosifen', dish: '螺蛳粉', order: '外卖直接搜 螺蛳粉 加炸蛋',
    type: '纪录片', title: '江湖菜馆', year: 2020, where: '柳州的深夜粉摊',
    hook: '老板从锅里捞起一把粉，一勺酸笋压下去，整条街都知道今晚谁在吃螺蛳粉。',
    link: '关上门，开窗，一个人嗦完这碗，全世界都管不着。',
    tags: ['spicy', 'alone', 'night', 'messy', 'cheap', 'brave'], scenes: ['midnight', 'solo'] },

  { id: 'chicken', dish: '半只韩式炸鸡', order: '外卖直接搜 韩式炸鸡 半只',
    type: '剧集', title: '来自星星的你', year: 2013, where: '初雪那天的客厅',
    hook: '初雪那天她非要吃炸鸡配啤酒，说这是规矩。他愣了几秒，还是出了门。',
    link: '规矩今天可以自己定，反正没人管你。',
    tags: ['night', 'alone', 'fried', 'meat', 'sweet', 'lively'], scenes: ['midnight', 'company'] },

  { id: 'suanlafen', dish: '酸辣粉', order: '外卖直接搜 重庆酸辣粉',
    type: '纪录片', title: '早餐中国', year: 2019, where: '重庆的巷口',
    hook: '巷口支一张矮桌，红油浮在汤上，老板抓一把花生米撒下去，问要不要加个蛋。',
    link: '酸和辣一起上来的时候，人就腾不出脑子想别的了。',
    tags: ['spicy', 'alone', 'night', 'cheap', 'tired', 'hot'], scenes: ['midnight', 'solo'] },

  { id: 'baozaifan', dish: '腊味煲仔饭', order: '外卖直接搜 腊味煲仔饭',
    type: '电影', title: '岁月神偷', year: 2010, where: '永利街的唐楼',
    hook: '一家人围着一口砂锅，腊肠的油渗进米饭，锅底那层焦被刮得干干净净。',
    link: '送到手锅巴早就不脆了，但你其实要的是那一口咸香。',
    tags: ['home', 'hot', 'carb', 'meat', 'tired', 'gentle'], scenes: ['solo', 'office'] },

  { id: 'lanzhou', dish: '兰州牛肉面', order: '外卖直接搜 兰州牛肉面 / 拉面',
    type: '纪录片', title: '舌尖上的中国', year: 2012, where: '兰州的清晨面馆',
    hook: '天还没亮，师傅把面在案板上摔了三下，一拉一抖，细得能穿过针眼。',
    link: '面坨了也吃。深夜的出租屋里，汤至少还是热的。',
    tags: ['hot', 'soup', 'carb', 'night', 'alone', 'cheap'], scenes: ['solo', 'office', 'canteen'] },

  { id: 'dumpling', dish: '白菜猪肉饺子', order: '外卖直接搜 白菜猪肉水饺',
    type: '剧集', title: '人世间', year: 2022, where: '光字片的年三十',
    hook: '一家人围在炕桌上包饺子，皮厚皮薄吵了半辈子，下锅还是同一锅。',
    link: '一个人也要下一盘。热气起来，屋子就不算空。',
    tags: ['home', 'gentle', 'carb', 'meat', 'lively', 'cheap'], scenes: ['canteen', 'company', 'solo'] },

  { id: 'bbq', dish: '烤串 二十串起', order: '外卖直接搜 烤串 20 串起',
    type: '纪录片', title: '人生一串', year: 2018, where: '深夜的路边摊',
    hook: '炭火烧到没有明火，油滴下去腾地窜起一小簇。老板手不停，眼睛都不看。',
    link: '烟火一起来，人就不算孤单了。',
    tags: ['night', 'street', 'spicy', 'meat', 'lively', 'cheap'], scenes: ['midnight', 'company'] },

  { id: 'crayfish', dish: '十三香小龙虾', order: '外卖直接搜 十三香小龙虾',
    type: '纪录片', title: '风味人间', year: 2018, where: '夏夜的大排档',
    hook: '一大盆红亮亮地端上来，手套一戴，桌上没人再说话，只剩剥壳的声音。',
    link: '手弄脏了，心反而干净。',
    tags: ['night', 'lively', 'spicy', 'meat', 'street', 'messy'], scenes: ['company', 'midnight'] },

  /* ===== 影视里真有那一幕的 ===== */
  { id: 'zhujiao', dish: '猪脚面', order: '外卖直接搜 猪脚面 / 隆江猪脚饭',
    type: '剧集', title: '狂飙', year: 2023, where: '旧厂街的小面馆',
    hook: '他把猪脚啃得干干净净，汤都喝了。那碗面才几块钱，但他吃得很认真。',
    link: '那就吃点扎实的。手上有活干，心里就不慌了。',
    tags: ['street', 'cheap', 'meat', 'soup', 'tired', 'stubborn'], scenes: ['canteen', 'office'] },

  { id: 'chashiu', dish: '黯然销魂饭', order: '外卖直接搜 叉烧饭 / 烧腊双拼',
    type: '电影', title: '食神', year: 1996, where: '庙街的摊子',
    hook: '叉烧要肥瘦相间，蛋要溏心，米饭要粒粒分开。评委吃下第一口，整个人向后倒。',
    link: '不用体面，一口肥一口瘦，先把自己喂饱。',
    tags: ['cheap', 'street', 'hot', 'meat', 'carb', 'fancy'], scenes: ['canteen', 'office', 'abroad'] },

  { id: 'hotpot', dish: '牛油火锅 双人份', order: '外卖直接搜 牛油火锅 双人份',
    type: '电影', title: '让子弹飞', year: 2010, where: '鹅城的鸿门宴',
    hook: '三个人围着一口大锅，谁都不先动筷子。锅在滚，话在绕，杀气比辣气还重。',
    link: '有些话憋着不如烧开。锅一滚，人就松了。',
    tags: ['lively', 'spicy', 'hot', 'meat', 'street'], scenes: ['company'] },

  { id: 'tomato-egg', dish: '番茄炒蛋盖饭', order: '外卖直接搜 番茄炒蛋盖饭',
    type: '剧集', title: '父母爱情', year: 2014, where: '岛上的家属院',
    hook: '番茄刚出汁，蛋液一倒，滋啦一声。孩子在门口喊饿，她把火关小了一点。',
    link: '不用说什么，吃一口家里的味道就够了。',
    tags: ['home', 'gentle', 'hot', 'carb', 'veg', 'tired'], scenes: ['solo', 'canteen'] },

  { id: 'wonton', dish: '鲜虾云吞面', order: '外卖直接搜 鲜虾云吞面',
    type: '电影', title: '花样年华', year: 2000, where: '楼梯口的摊子',
    hook: '他拎着保温桶下楼买一碗云吞面。楼梯很窄，两个人侧身让了一下，谁也没说话。',
    link: '那就慢一点。汤是热的，别人看不出来。',
    tags: ['rain', 'alone', 'night', 'gentle', 'soup', 'shy'], scenes: ['solo', 'abroad', 'midnight'] },

  { id: 'ramen', dish: '豚骨拉面', order: '外卖直接搜 豚骨拉面',
    type: '电影', title: '蒲公英', year: 1985, where: '路边的拉面摊',
    hook: '师父说，先喝一口汤，再看面。那人低头吸了一口，眼泪就下来了。',
    link: '一个人也值得一碗认真熬出来的汤。',
    tags: ['rain', 'night', 'alone', 'soup', 'hot', 'carb'], scenes: ['solo', 'abroad', 'midnight'] },

  { id: 'friedchicken', dish: '炸鸡桶', order: '外卖直接搜 炸鸡桶',
    type: '电影', title: '绿皮书', year: 2018, where: '公路上的那辆车',
    hook: '他一边开车一边把炸鸡塞给后座的人，说这个你必须用手吃。纸桶搁在腿上，油渗了出来。',
    link: '规矩今天放假，用手抓。',
    tags: ['street', 'cheap', 'fried', 'meat', 'brave', 'lively'], scenes: ['company', 'abroad'] },

  { id: 'burger', dish: '双层牛肉汉堡', order: '外卖直接搜 双层牛肉堡',
    type: '电影', title: '低俗小说', year: 1994, where: '车里的后座',
    hook: '他咬了一大口，酱从嘴角流下来，含混地说这才叫汉堡。',
    link: '什么都不用想，咬下去就对了。',
    tags: ['cheap', 'meat', 'cold', 'wild', 'lively'], scenes: ['office', 'abroad', 'solo'] },

  { id: 'ramyeon', dish: '泡菜拉面', order: '外卖直接搜 泡菜拉面 / 部队锅',
    type: '剧集', title: '请回答1988', year: 2015, where: '双门洞的屋塔房',
    hook: '四个人围着一口小锅，用锅盖当碗，面条一挑起来就抢。谁多夹一筷子都要吵。',
    link: '热闹一点，一个人也当几个人过。',
    tags: ['home', 'night', 'cheap', 'hot', 'carb', 'lively'], scenes: ['solo', 'midnight'] },

  { id: 'jajang', dish: '韩式炸酱面', order: '外卖直接搜 韩式炸酱面',
    type: '电影', title: '寄生虫', year: 2019, where: '半地下室',
    hook: '四个人围着桌子，把炸酱面和辣面拌在一起，说这是最好吃的东西。窗外有人在撒药。',
    link: '狼狈就狼狈，糊一嘴黑也没人看见。',
    tags: ['home', 'cheap', 'carb', 'tired', 'messy'], scenes: ['solo', 'abroad'] },

  { id: 'liver', dish: '小炒猪肝盖饭', order: '外卖直接搜 小炒猪肝盖饭',
    type: '书', title: '许三观卖血记', year: 1995, where: '县城的小酒馆',
    hook: '一盘炒猪肝，二两黄酒，黄酒给我温一温。他说完这句，把手在裤子上擦了擦。',
    link: '得给自己补点什么，才有力气再来一次。',
    tags: ['cheap', 'meat', 'hot', 'brave', 'stubborn', 'street'], scenes: ['office', 'canteen'] },

  { id: 'changfen', dish: '加蛋加肉肠粉', order: '外卖直接搜 加蛋加肉肠粉',
    type: '纪录片', title: '早餐中国', year: 2019, where: '广东的早餐铺',
    hook: '蒸屉一掀，白雾整个扑到镜头上。老板拿刮板一卷，淋两勺酱油，递过来还是烫手的。',
    link: '起早点，日子就有个像样的开头。',
    tags: ['hot', 'cheap', 'gentle', 'carb', 'street'], scenes: ['canteen', 'solo'] },

  { id: 'congee', dish: '皮蛋瘦肉粥', order: '外卖直接搜 皮蛋瘦肉粥',
    type: '电影', title: '桃姐', year: 2011, where: '香港的老公寓',
    hook: '她把粥熬到米开花，一勺一勺喂过去。他说不用你喂，她说你吃你的。',
    link: '先把胃焐热，别的慢慢来。',
    tags: ['rain', 'home', 'gentle', 'hot', 'cheap', 'tired'], scenes: ['solo', 'canteen'] },

  { id: 'curry', dish: '日式咖喱饭', order: '外卖直接搜 日式咖喱饭',
    type: '电影', title: '海街日记', year: 2015, where: '镰仓的老房子',
    hook: '四姐妹围着桌子，锅里的咖喱咕嘟咕嘟，最小的那个说今天想多吃一碗。',
    link: '桌上多几双筷子，事就好办。',
    tags: ['home', 'gentle', 'hot', 'carb', 'lively'], scenes: ['solo', 'office', 'abroad'] }

];
