/* ===========================================================
   CARDS · 一个人在家
   -----------------------------------------------------------
   外卖能直接点到的，锅还是那口锅，只是不用跟人分。
   =========================================================== */

const CARDS_SOLO = [

  { id: 'tomato-beef', dish: '番茄牛腩饭', order: '外卖直接搜 番茄牛腩饭',
    type: '电影', title: '小森林 夏秋篇', year: 2014, where: '小森的厨房',
    hook: '市子把夏天摘的番茄煮成一罐酱，冬天打开时，红得像一小块太阳。她一个人坐在木桌前，慢慢吃完。',
    link: '今天这罐，不用留到冬天。',
    tags: ['home', 'gentle', 'hot', 'carb', 'alone'], scenes: ['solo', 'office'] },

  { id: 'oyakodon', dish: '亲子丼', order: '外卖直接搜 亲子丼 / 滑蛋鸡肉饭',
    type: '剧集', title: '深夜食堂', year: 2009, where: '新宿的小店',
    hook: '老板把蛋液淋下去就关了火，半熟的蛋盖在饭上。客人低头吃，吃着吃着就不说话了。',
    link: '半熟的蛋盖住饭，也盖住今天那些没处放的事。',
    tags: ['night', 'gentle', 'hot', 'carb', 'alone'], scenes: ['solo', 'midnight'] },

  { id: 'chazuke', dish: '茶泡饭', order: '外卖直接搜 茶泡饭 / 梅子茶渍饭',
    type: '剧集', title: '深夜食堂', year: 2009, where: '三个女人的常坐位',
    hook: '三个女孩每次来都点茶泡饭，一个加梅子，一个加鲑鱼，一个加明太子。她们说，这叫清淡。',
    link: '不想吃太重的时候，一碗水泡饭就够收尾。',
    tags: ['light', 'night', 'gentle', 'carb', 'alone'], scenes: ['solo', 'midnight'] },

  { id: 'omurice', dish: '蛋包饭', orders: '外卖直接搜 蛋包饭',
    order: '外卖直接搜 蛋包饭 番茄酱',
    type: '电影', title: '南极料理人', year: 2009, where: '南极观测站的食堂',
    hook: '八个大男人在南极，最想念的是一份蛋包饭。厨师把番茄酱挤成字，端上桌时所有人都安静了。',
    link: '把蛋皮划开，让米饭露出来，今天就算有个像样的仪式。',
    tags: ['home', 'gentle', 'carb', 'hot', 'lively'], scenes: ['solo', 'canteen'] },

  { id: 'oden', dish: '关东煮', order: '外卖直接搜 关东煮 / 便利煮物',
    type: '电影', title: '海鸥食堂', year: 2006, where: '赫尔辛基的小店',
    hook: '幸江在芬兰开了一家日式食堂，第一年一个客人都没有。她还是每天把饭团捏好，摆在盘子里等。',
    link: '一个人也照常开火，锅里有东西，屋子就不算空。',
    tags: ['gentle', 'light', 'soup', 'warm', 'alone'], scenes: ['solo', 'midnight'] },

  { id: 'pasta', dish: '奶油培根意面', order: '外卖直接搜 奶油培根意面 / 卡邦尼',
    type: '电影', title: '美食、祈祷和恋爱', year: 2010, where: '那不勒斯的街边店',
    hook: '她一个人坐在小店里，面前一盘意面，吃着吃着就笑了，说「我恋爱了，跟这盘面」。',
    link: '一个人吃也不亏，这盘面值得认真对待。',
    tags: ['fancy', 'alone', 'gentle', 'hot'], scenes: ['solo', 'abroad'] },

  { id: 'pizza', dish: '玛格丽特披萨', order: '外卖直接搜 玛格丽特披萨 9 寸',
    type: '电影', title: '美食、祈祷和恋爱', year: 2010, where: '那不勒斯的披萨店',
    hook: '整张披萨端上来，她说「我吃不完」，然后吃完了。老板在旁边看着，笑得很得意。',
    link: '吃不完就先点一张，剩下的是明天的早饭。',
    tags: ['fancy', 'hot', 'carb', 'alone'], scenes: ['solo', 'abroad'] },

  { id: 'tiffin', dish: '印度咖喱套餐', order: '外卖直接搜 印度咖喱 配饼',
    type: '电影', title: '午餐盒', year: 2013, where: '孟买的送饭系统',
    hook: '一份午餐盒送错了人，两个陌生人就这么开始写信。她每天做的咖喱，成了另一个人一天里最期待的事。',
    link: '一个人吃也要好好装盘，总有人会看见。',
    tags: ['hot', 'spicy', 'home', 'gentle', 'alone'], scenes: ['solo', 'office'] },

  { id: 'bibimbap', dish: '石锅拌饭', order: '外卖直接搜 石锅拌饭',
    type: '剧集', title: '机智的医生生活', year: 2020, where: '医院的值班室',
    hook: '五个人挤在一张桌上，把各自的饭拌在一起。有人说先放辣酱，有人说先拌蛋，吵了整集也没定下来。',
    link: '拌之前先想清楚顺序，这顿饭就归你管。',
    tags: ['hot', 'carb', 'veg', 'lively'], scenes: ['solo', 'office', 'canteen'] },

  { id: 'beef-noodle', dish: '红烧牛肉面', order: '外卖直接搜 红烧牛肉面',
    type: '电影', title: '饮食男女', year: 1994, where: '老朱的厨房',
    hook: '开头那一段，鱼在案板上还在动，肉在锅里咕嘟。老朱一个人做了一桌子菜，最后只有他自己坐下。',
    link: '一个人的饭也要做得像回事，这是给自己看的。',
    tags: ['soup', 'hot', 'carb', 'meat', 'home'], scenes: ['solo', 'midnight', 'canteen'] },

  { id: 'onigiri', dish: '海苔饭团', order: '外卖直接搜 海苔饭团 / 三角饭团',
    type: '电影', title: '千与千寻', year: 2001, where: '花丛边的台阶',
    hook: '白龙把饭团塞到她手里，说吃吧。她咬了一口，眼泪就掉下来了，一边哭一边把整个吃完。',
    link: '饿到不行的时候，先吃一口，哭不丢人。',
    tags: ['gentle', 'carb', 'cheap', 'alone', 'home'], scenes: ['solo', 'midnight'] },

  { id: 'dorayaki', dish: '红豆铜锣烧', order: '外卖直接搜 铜锣烧 红豆',
    type: '电影', title: '澄沙之味', year: 2015, where: '街角的小店',
    hook: '老太太煮红豆的时候会停下来听，说豆子从地里来，要让它听见人的声音。',
    link: '甜的东西不用解释，吃完心情就自己好了。',
    tags: ['sweet', 'gentle', 'alone'], scenes: ['solo', 'midnight'] },

  { id: 'sandwich', dish: '鸡蛋三明治', order: '外卖直接搜 鸡蛋三明治',
    type: '剧集', title: '面包和汤和猫咪好天气', year: 2013, where: '亚纪子的小店',
    hook: '她辞职后开了一家只卖面包和汤的店。每天只做几份，卖完就关门，下午坐在门口晒太阳。',
    link: '不用做得很多，够今天吃就行。',
    tags: ['light', 'gentle', 'quick', 'cheap'], scenes: ['solo', 'office'] },

  { id: 'lurou', dish: '卤肉饭', order: '外卖直接搜 卤肉饭 加蛋',
    type: '电影', title: '一一', year: 2000, where: '台北的家里',
    hook: '一家人围在桌边吃饭，谁都不说话。洋洋看着大人，忽然说了一句让全桌停住的话。',
    link: '不说话也能吃得很饱，有时候这样最好。',
    tags: ['home', 'cheap', 'carb', 'meat', 'gentle'], scenes: ['solo', 'office', 'canteen'] },

  { id: 'suancaiyu', dish: '酸菜鱼 一人份', order: '外卖直接搜 酸菜鱼 单人份',
    type: '纪录片', title: '江湖菜馆', year: 2020, where: '重庆的街边馆子',
    hook: '一大盆端上来，鱼片铺在酸菜上，热油一浇，整个店的人都回头。老板说，一个人也做得，小份的。',
    link: '一个人吃也可以点一大盆，剩下的汤明天煮面。',
    tags: ['spicy', 'hot', 'soup', 'meat', 'alone'], scenes: ['solo', 'midnight'] },

  { id: 'xiangguo', dish: '麻辣香锅 单人份', order: '外卖直接搜 麻辣香锅 单人',
    type: '纪录片', title: '风味人间', year: 2018, where: '成都的巷子',
    hook: '自己拿盆挑菜，藕片、土豆、午餐肉，端去称重。老板问几度辣，你说随便，他就笑了。',
    link: '一个人的锅，想放什么就放什么，没人跟你争。',
    tags: ['spicy', 'hot', 'messy', 'lively'], scenes: ['solo', 'midnight'] }

];
