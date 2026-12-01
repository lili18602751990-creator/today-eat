/* ===========================================================
   CARDS · 在国外
   -----------------------------------------------------------
   菜单看不懂，中餐要跑三条街。但总有一口能救你。
   =========================================================== */

const CARDS_ABROAD = [

  { id: 'pho', dish: '越南河粉', order: '在当地搜 Pho / 越南粉',
    type: '电影', title: '青木瓜之味', year: 1993, where: '西贡的宅子',
    hook: '她蹲在灶边，把青木瓜刨成丝，浇上鱼露。整部电影没什么台词，只有蝉声和切菜的声音。',
    link: '不用听懂旁边人在说什么，汤是热的就够了。',
    tags: ['abroad', 'soup', 'light', 'hot'], scenes: ['abroad', 'solo'] },

  { id: 'padthai', dish: '泰式炒河粉', order: '在当地搜 Pad Thai',
    type: '纪录片', title: '风味人间', year: 2018, where: '曼谷的夜市',
    hook: '一口铁锅，一把河粉，两个鸡蛋，几根豆芽。摊主一只手颠锅，另一只手还在收钱。',
    link: '酸甜辣一起上来，人就没空想家了。',
    tags: ['abroad', 'street', 'hot', 'sweet', 'spicy'], scenes: ['abroad', 'midnight'] },

  { id: 'tom-yum', dish: '冬阴功汤', order: '在当地搜 Tom Yum / 冬阴功',
    type: '纪录片', title: '风味人间', year: 2018, where: '湄南河边的排档',
    hook: '香茅、南姜、柠檬叶，三样东西一下锅，整条街都知道今晚吃这个。第一口酸得人皱眉。',
    link: '酸到皱眉的时候，反而最清醒。',
    tags: ['abroad', 'soup', 'spicy', 'hot'], scenes: ['abroad', 'solo'] },

  { id: 'boeuf', dish: '红酒炖牛肉', order: '在当地搜 Boeuf Bourguignon',
    type: '电影', title: '朱莉与朱莉娅', year: 2009, where: '巴黎的厨房',
    hook: '她照着书一样一样做，牛肉煎上色，红酒倒下去，烤箱门一关，整个屋子都是那个味。',
    link: '慢炖的东西最讲耐心，而你今天有的是时间。',
    tags: ['abroad', 'fancy', 'meat', 'hot', 'home'], scenes: ['abroad', 'solo'] },

  { id: 'ratatouille', dish: '普罗旺斯炖菜', order: '在当地搜 Ratatouille / 炖杂菜',
    type: '电影', title: '料理鼠王', year: 2007, where: '巴黎的后厨',
    hook: '茄子、西葫芦、番茄切成薄片，一片一片码成圈，烤到边上微焦。评论家吃下第一口，笔掉了。',
    link: '看起来朴素，其实最考手艺。人也一样。',
    tags: ['abroad', 'veg', 'gentle', 'hot', 'fancy'], scenes: ['abroad', 'solo'] },

  { id: 'croissant', dish: '可颂配咖啡', order: '在当地搜 Croissant / 可颂',
    type: '电影', title: '朱莉与朱莉娅', year: 2009, where: '巴黎街角的烘焙店',
    hook: '她第一次到巴黎，走进面包店，买了一个可颂站在门口吃，黄油顺着手指流下来。',
    link: '站在路边吃完一个，也算在这座城市落了脚。',
    tags: ['abroad', 'sweet', 'quick', 'gentle'], scenes: ['abroad', 'office'] },

  { id: 'puff', dish: '巧克力泡芙', order: '在当地搜 泡芙 / Choux',
    type: '电影', title: '布达佩斯大饭店', year: 2014, where: '粉色的大堂',
    hook: '粉色的盒子里装着一只泡芙，系着丝带。整部电影的颜色都像糖做的，甜得不真实。',
    link: '甜的东西不分国界，看不懂菜单也能点对。',
    tags: ['abroad', 'sweet', 'fancy', 'gentle'], scenes: ['abroad', 'solo'] },

  { id: 'shrimp', dish: '炸虾配薯条', order: '在当地搜 Fried Shrimp / 炸虾',
    type: '电影', title: '阿甘正传', year: 1994, where: '阿拉巴马的虾船',
    hook: '布巴一辈子只讲虾：烤虾、炸虾、虾汤、虾串、菠萝虾。后来阿甘真的开了虾公司。',
    link: '在一个陌生的地方，找到一样你确定不难吃的，就先吃它。',
    tags: ['abroad', 'fried', 'cheap', 'meat'], scenes: ['abroad', 'solo'] },

  { id: 'kebab', dish: '土耳其烤肉卷', order: '在当地搜 Kebab / 沙威玛',
    type: '电影', title: '柏林苍穹下', year: 1987, where: '柏林街头',
    hook: '街角的转炉上，肉一层层削下来，夹进饼里，抹蒜酱。这是这座城市最便宜的一顿热饭。',
    link: '便宜、热、能站着吃完，异乡的救命三件套。',
    tags: ['abroad', 'street', 'cheap', 'meat', 'quick'], scenes: ['abroad', 'midnight'] },

  { id: 'fishchips', dish: '炸鱼薯条', order: '在当地搜 Fish and Chips',
    type: '电影', title: '猜火车', year: 1996, where: '爱丁堡的街边',
    hook: '用报纸包着的一整条鱼，撒盐和醋，边走边吃。海风一吹，纸就软了。',
    link: '纸包着吃最有安全感，吃完手是油的，心是满的。',
    tags: ['abroad', 'fried', 'cheap', 'street'], scenes: ['abroad', 'midnight'] },

  { id: 'burrito', dish: '墨西哥卷饼', order: '在当地搜 Burrito / Taco',
    type: '电影', title: '落魄大厨', year: 2014, where: '迈阿密的餐车',
    hook: '他把米饭、豆子、肉、酸奶油一层层码进去，卷起来一切两半，切口整齐得像盖房子。',
    link: '一只手能拿稳的东西，在陌生城市最可靠。',
    tags: ['abroad', 'cheap', 'meat', 'carb', 'quick'], scenes: ['abroad', 'office'] },

  { id: 'chinese-takeout', dish: '左宗棠鸡配炒饭', order: '在当地搜 Chinese Takeout',
    type: '剧集', title: '生活大爆炸', year: 2007, where: '帕萨迪纳的客厅',
    hook: '四个人围着一堆白色纸盒，用筷子从盒子里直接夹。每周都这样，菜单从来没变过。',
    link: '这不是中餐，但它是你现在能吃到的最像中餐的东西。',
    tags: ['abroad', 'home', 'cheap', 'sweet'], scenes: ['abroad', 'solo'] },

  { id: 'hainanese', dish: '海南鸡饭', order: '在当地搜 Hainanese Chicken Rice',
    type: '电影', title: '海南鸡饭', year: 2001, where: '新加坡的熟食中心',
    hook: '妈妈教儿子做鸡饭，说这道菜要用心。米要用鸡油炒过，鸡要泡到刚熟，姜蓉要现捣。',
    link: '一道菜能让人想起家，那它就不只是菜了。',
    tags: ['abroad', 'home', 'gentle', 'carb', 'meat'], scenes: ['abroad', 'canteen'] },

  { id: 'bibim-soup', dish: '泡菜汤配米饭', order: '在当地搜 泡菜汤 / Kimchi Jjigae',
    type: '剧集', title: '请回答1988', year: 2015, where: '双门洞的厨房',
    hook: '锅里的泡菜汤咕嘟着，几个孩子端着碗等在旁边。有人问还有没有饭，妈妈说没有了，然后去盛了一碗。',
    link: '酸辣的汤泡饭，是最不需要解释的一顿。',
    tags: ['abroad', 'soup', 'spicy', 'home', 'hot'], scenes: ['abroad', 'solo', 'midnight'] },

  { id: 'cake', dish: '一块起司蛋糕', order: '在当地搜 Cheesecake / 起司蛋糕',
    type: '电影', title: '白日梦想家', year: 2013, where: '格陵兰的酒吧',
    hook: '他在吧台前，点了一块蛋糕，服务员端上来时他愣了一下，然后笑了。那一刻他才真的到了这里。',
    link: '在陌生的地方，一块蛋糕就能把你安顿下来。',
    tags: ['abroad', 'sweet', 'gentle', 'alone'], scenes: ['abroad', 'solo'] },

  { id: 'ramen-abroad', dish: '味噌拉面', order: '在当地搜 Ramen / 味噌拉面',
    type: '电影', title: '迷失东京', year: 2003, where: '东京的深夜面馆',
    hook: '两个睡不着的人在异国的夜里，各自坐在面馆的一角。汤很咸，但谁都没剩。',
    link: '时差调不过来的时候，先吃一碗热的，人会好一点。',
    tags: ['abroad', 'soup', 'hot', 'alone', 'night'], scenes: ['abroad', 'midnight'] }

];
