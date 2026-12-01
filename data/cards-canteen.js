/* ===========================================================
   CARDS · 食堂
   -----------------------------------------------------------
   端着盘子往前挪，阿姨在等你说下一个。
   =========================================================== */

const CARDS_CANTEEN = [

  { id: 'tudou-niu', dish: '土豆烧牛肉', order: '食堂 / 外卖搜 土豆烧牛肉',
    type: '电影', title: '你好，李焕英', year: 2021, where: '胜利化工厂食堂',
    hook: '她端着搪瓷碗排在队里，前面的人一个个往前挪。打饭的师傅手腕一抖，牛肉就少了两块。',
    link: '大锅菜就是这样，能吃上一块整的算运气好。',
    tags: ['canteen', 'meat', 'hot', 'cheap', 'carb'], scenes: ['canteen', 'office'] },

  { id: 'hongshaorou', dish: '红烧肉盖饭', order: '食堂 / 外卖搜 红烧肉盖饭',
    type: '电影', title: '芳华', year: 2017, where: '文工团食堂',
    hook: '食堂里排着长队，有人把肉夹给旁边的人，说我不爱吃肥的。其实谁都爱吃。',
    link: '今天不用让给谁，这一份全是你的。',
    tags: ['canteen', 'meat', 'hot', 'carb', 'fancy'], scenes: ['canteen', 'company'] },

  { id: 'dalu-mian', dish: '打卤面', order: '食堂 / 外卖搜 打卤面',
    type: '电影', title: '白鹿原', year: 2012, where: '白家的院子',
    hook: '一大碗面端上来，油泼辣子一浇，蹲在门槛上就吃。面条宽得像腰带，吃得满头是汗。',
    link: '面要宽，辣子要泼出声，吃完这碗才有力气。',
    tags: ['canteen', 'carb', 'spicy', 'hot', 'street'], scenes: ['canteen', 'solo'] },

  { id: 'chaobing', dish: '肉丝炒饼', order: '食堂 / 外卖搜 肉丝炒饼',
    type: '电影', title: '老师·好', year: 2019, where: '县中学的食堂',
    hook: '下课铃一响，整栋楼的人往食堂冲。炒饼是最快的，两分钟一盘，吃完还能打个球。',
    link: '快是唯一的优点，而今天你正好需要快。',
    tags: ['canteen', 'carb', 'quick', 'cheap', 'meat'], scenes: ['canteen', 'office'] },

  { id: 'mantou', dish: '馒头配咸菜', order: '食堂 / 外卖搜 馒头 咸菜',
    type: '剧集', title: '平凡的世界', year: 2015, where: '县高中的食堂',
    hook: '别人都走了，他才进来拿自己的两个黑馍。菜盆里只剩汤底，他舀了两勺，蹲在墙角吃完。',
    link: '吃得简单不丢人，饿着才难受。',
    tags: ['canteen', 'cheap', 'carb', 'gentle', 'alone'], scenes: ['canteen', 'solo'] },

  { id: 'danhua-tang', dish: '蛋花汤', order: '食堂 / 外卖搜 蛋花汤',
    type: '剧集', title: '山海情', year: 2021, where: '戈壁上的安置村',
    hook: '一锅水里打两个蛋，撒把盐，就是一顿汤。孩子们一人一碗，喝完把碗底舔干净。',
    link: '汤是免费的，多喝一碗也没人管你。',
    tags: ['canteen', 'soup', 'cheap', 'hot', 'gentle'], scenes: ['canteen', 'solo'] },

  { id: 'zhengdan', dish: '肉末蒸蛋', order: '食堂 / 外卖搜 肉末蒸蛋',
    type: '剧集', title: '大江大河', year: 2018, where: '化工厂的职工食堂',
    hook: '师傅把蒸蛋从笼里端出来，表面平得像镜子。有人专门等这一格，说这个下饭。',
    link: '滑的、软的、不用嚼的，最适合现在这个状态。',
    tags: ['canteen', 'gentle', 'hot', 'light', 'meat'], scenes: ['canteen', 'office'] },

  { id: 'mapo', dish: '麻婆豆腐盖饭', order: '食堂 / 外卖搜 麻婆豆腐盖饭',
    type: '纪录片', title: '舌尖上的中国', year: 2012, where: '成都的馆子',
    hook: '豆腐要嫩，豆瓣要炒出红油，最后撒一把花椒面。一勺浇在饭上，整碗饭就活了。',
    link: '一勺就能救活一碗白饭，这就够了。',
    tags: ['canteen', 'spicy', 'hot', 'cheap', 'carb'], scenes: ['canteen', 'office', 'solo'] },

  { id: 'tudousi', dish: '酸辣土豆丝', order: '食堂 / 外卖搜 酸辣土豆丝',
    type: '电影', title: '夏洛特烦恼', year: 2015, where: '学校食堂',
    hook: '食堂窗口前挤成一团，有人喊「给我来份土豆丝」，后面的人跟着喊了一遍。',
    link: '最不起眼的那道菜，往往是最先被抢光的。',
    tags: ['canteen', 'veg', 'spicy', 'cheap', 'quick'], scenes: ['canteen', 'office'] },

  { id: 'liangpi', dish: '麻酱凉皮', order: '食堂 / 外卖搜 麻酱凉皮',
    type: '剧集', title: '装台', year: 2020, where: '西安的街边',
    hook: '老板抓一把凉皮，浇麻酱、醋、辣油，最后撒一把黄瓜丝。夏天吃这个，比什么都痛快。',
    link: '不用热，不用等，拌开就吃。',
    tags: ['canteen', 'cold', 'cheap', 'spicy', 'street'], scenes: ['canteen', 'solo'] },

  { id: 'fenzhengrou', dish: '粉蒸肉', order: '食堂 / 外卖搜 粉蒸肉',
    type: '剧集', title: '人世间', year: 2022, where: '光字片的院子',
    hook: '笼屉一掀，米粉裹着肉，油亮亮的。一家人围上来，谁先动筷子都要被说一句。',
    link: '软烂的、咸香的，一口下去不用费劲。',
    tags: ['canteen', 'meat', 'hot', 'home', 'gentle'], scenes: ['canteen', 'company'] },

  { id: 'roumo-qiezi', dish: '肉末茄子', order: '食堂 / 外卖搜 肉末茄子',
    type: '剧集', title: '我在他乡挺好的', year: 2021, where: '北京的出租屋',
    hook: '四个人挤在一张桌上，点了一桌外卖。有人说这家茄子做得像家里，说完就没人接话了。',
    link: '像家里的味道不一定真像，但你会愿意这么想。',
    tags: ['home', 'cheap', 'hot', 'veg', 'gentle'], scenes: ['canteen', 'solo', 'company'] },

  { id: 'taocan', dish: '一荤两素套餐', order: '食堂直接打 一荤两素',
    type: '纪录片', title: '早餐中国', year: 2019, where: '各地的食堂窗口',
    hook: '隔着玻璃指，这个、这个、还有那个。阿姨的勺子在空中停半秒，看你是不是还要。',
    link: '三个格子，一荤两素，这是一天里最容易做的选择。',
    tags: ['canteen', 'cheap', 'quick', 'carb', 'veg'], scenes: ['canteen', 'office'] },

  { id: 'kele-jichi', dish: '可乐鸡翅', order: '食堂 / 外卖搜 可乐鸡翅',
    type: '电影', title: '阳光灿烂的日子', year: 1994, where: '部队大院的食堂',
    hook: '一群半大小子在食堂里闹，谁抢到鸡翅谁就笑。窗外的太阳白得晃眼，那年夏天特别长。',
    link: '甜的、油的、用手拿着吃，今天可以不用讲究。',
    tags: ['canteen', 'sweet', 'meat', 'lively', 'hot'], scenes: ['canteen', 'company'] },

  { id: 'zhajiang-mian', dish: '炸酱面', order: '食堂 / 外卖搜 老北京炸酱面',
    type: '电影', title: '邪不压正', year: 2018, where: '北平的屋顶下',
    hook: '面在碗里，酱在小碟里，菜码摆了七八样。他说，炸酱面得自己拌，别人拌的不香。',
    link: '自己的面自己拌，咸淡也自己定。',
    tags: ['canteen', 'carb', 'cheap', 'home', 'street'], scenes: ['canteen', 'office'] },

  { id: 'huntun', dish: '小馄饨', order: '食堂 / 外卖搜 小馄饨',
    type: '纪录片', title: '早餐中国', year: 2019, where: '江南的早点铺',
    hook: '一勺下去，馄饨皮在汤里飘着，像几片云。老板问要不要加辣，你说要一点点。',
    link: '皮薄汤清，胃不舒服的时候，就吃这个。',
    tags: ['canteen', 'soup', 'light', 'cheap', 'hot'], scenes: ['canteen', 'solo', 'midnight'] }

];
