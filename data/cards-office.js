/* ===========================================================
   CARDS · 公司
   -----------------------------------------------------------
   工位就是餐桌。要快、要不吵、要不弄脏键盘。
   =========================================================== */

const CARDS_OFFICE = [

  { id: 'xiaolongbao', dish: '小笼包 六只', order: '外卖直接搜 小笼包 六只',
    type: '剧集', title: '我，到点下班', year: 2019, where: '公司楼下的中华料理店',
    hook: '六点整，她合上电脑就往楼下跑。一杯啤酒、一笼小笼包，咬开一个小口先吸汤，这是一天里最准时的时刻。',
    link: '下班那一口，是一天里唯一由你说了算的。',
    tags: ['office', 'hot', 'meat', 'gentle', 'quick'], scenes: ['office', 'solo'] },

  { id: 'teriyaki', dish: '照烧鸡排饭', order: '外卖直接搜 照烧鸡排饭',
    type: '剧集', title: '孤独的美食家', year: 2012, where: '街角的定食屋',
    hook: '五郎在门口站了三秒，闻到酱汁的甜味，推门进去，说「就这儿了」。鸡皮煎得焦，酱汁收得很稠。',
    link: '不用纠结，闻到什么就吃什么，这是最省力的决定。',
    tags: ['office', 'quick', 'meat', 'carb', 'hot'], scenes: ['office', 'solo', 'canteen'] },

  { id: 'katsu', dish: '炸猪排定食', order: '外卖直接搜 炸猪排 定食',
    type: '剧集', title: '孤独的美食家', year: 2013, where: '商店街的老店',
    hook: '猪排刚炸好，外皮还在响。五郎盯了三秒才下筷，第一口没蘸酱，说要先吃原味。',
    link: '下午还有硬仗，先给自己上一层壳。',
    tags: ['office', 'fried', 'meat', 'carb', 'hot'], scenes: ['office', 'canteen'] },

  { id: 'mixian', dish: '过桥米线', order: '外卖直接搜 过桥米线',
    type: '剧集', title: '去有风的地方', year: 2023, where: '大理的小院',
    hook: '汤端上来还在滚，配菜一样一样倒进去，最后才是米线。她说，这个是慢慢来的东西。',
    link: '再赶也值得花五分钟，一样一样放进去。',
    tags: ['office', 'soup', 'hot', 'carb'], scenes: ['office', 'solo', 'canteen'] },

  { id: 'zhengjiao', dish: '猪肉白菜蒸饺', order: '外卖直接搜 猪肉白菜蒸饺',
    type: '电影', title: '饺子', year: 2004, where: '香港的老楼',
    hook: '一屉饺子端上桌，白汽散开，露出里面透亮的皮。她坐在对面，看着人一口一口吃下去。',
    link: '不吵、不油、不脏手，工位上最体面的一顿。',
    tags: ['office', 'gentle', 'meat', 'carb', 'quick'], scenes: ['office', 'canteen'] },

  { id: 'chef-salad', dish: '主厨沙拉', order: '外卖直接搜 主厨沙拉 全素',
    type: '电影', title: '重庆森林', year: 1994, where: '午夜快餐厅',
    hook: '他每天宵夜都点一份厨师沙拉，老板问要不要换，他说不用。后来沙拉换了，他也换了。',
    link: '不变的东西越来越少，至少这一盒还是昨天那个味。',
    tags: ['light', 'cold', 'veg', 'gentle', 'alone'], scenes: ['office', 'solo', 'midnight'] },

  { id: 'gyudon', dish: '牛肉盖饭', order: '外卖直接搜 牛肉盖饭 / 牛丼',
    type: '剧集', title: '深夜食堂', year: 2009, where: '新宿的小店',
    hook: '老板在新宿开了几十年，菜单只有几样。有人进来只说两个字「老样子」，他就开始做。',
    link: '每天吃同一样不是没追求，是把选择留给更重要的事。',
    tags: ['office', 'quick', 'cheap', 'carb', 'meat'], scenes: ['office', 'solo', 'midnight'] },

  { id: 'bento', dish: '日式便当 三菜一饭', order: '外卖直接搜 日式便当',
    type: '电影', title: '小偷家族', year: 2018, where: '老房子的小桌',
    hook: '一家人围着一张小桌，吃的是超市打折的便当和可乐饼。谁也没说苦，只是吃得很认真。',
    link: '不体面也没关系，能一起吃就是好日子。',
    tags: ['office', 'cheap', 'home', 'gentle', 'carb'], scenes: ['office', 'canteen'] },

  { id: 'chaofan', dish: '扬州炒饭', order: '外卖直接搜 扬州炒饭',
    type: '电影', title: '食神', year: 1996, where: '庙街的摊子',
    hook: '他落魄到在街边炒饭，锅气一起来，围观的人越来越多。评委后来说，那碗饭里有火。',
    link: '一份炒饭能不能吃出火气，看你今天还想不想认真。',
    tags: ['office', 'quick', 'carb', 'cheap', 'hot'], scenes: ['office', 'solo', 'canteen'] },

  { id: 'hefen', dish: '干炒牛河', order: '外卖直接搜 干炒牛河',
    type: '电影', title: '食神', year: 1996, where: '大排档',
    hook: '河粉要不断不糊，牛肉要嫩，镬气要够。师傅说，这道菜最考功夫，因为太简单了。',
    link: '简单的东西做好了，比什么都管用。',
    tags: ['office', 'quick', 'carb', 'meat', 'hot'], scenes: ['office', 'canteen'] },

  { id: 'jianbing', dish: '加蛋加脆饼煎饼', order: '外卖直接搜 煎饼果子 加蛋',
    type: '纪录片', title: '早餐中国', year: 2019, where: '天津的早点摊',
    hook: '摊主把面糊一转，磕两个蛋，撒葱花，抹酱，折起来一切两半。整个过程不到一分钟。',
    link: '一分钟能做好的事，就别花一小时纠结。',
    tags: ['quick', 'cheap', 'carb', 'street', 'hot'], scenes: ['office', 'solo'] },

  { id: 'luwei', dish: '卤味拼盘', order: '外卖直接搜 卤味拼盘 卤蛋豆干',
    type: '剧集', title: '装台', year: 2020, where: '西安的城中村',
    hook: '装台的活儿干完，几个人蹲在路边，一份卤味一瓶酒，谁都不说话，吃完就散。',
    link: '不用坐下来正经吃，站着吃完也是一顿。',
    tags: ['cheap', 'meat', 'street', 'quick', 'office'], scenes: ['office', 'midnight'] },

  { id: 'shousi', dish: '寿司拼盘 八贯', order: '外卖直接搜 寿司拼盘 八贯',
    type: '纪录片', title: '寿司之神', year: 2011, where: '银座的地下小店',
    hook: '二郎捏一贯递一贯，客人要在几秒内吃掉。他说，米饭的温度是人的体温。',
    link: '不用摆盘拍照，趁热吃掉才是对的。',
    tags: ['fancy', 'office', 'cold', 'gentle'], scenes: ['office', 'abroad'] },

  { id: 'roujiamo', dish: '腊汁肉夹馍', order: '外卖直接搜 腊汁肉夹馍',
    type: '剧集', title: '装台', year: 2020, where: '西安的巷口',
    hook: '馍在炉子里烤得鼓起来，刀一划，肉剁碎塞进去，油顺着手指流下来。',
    link: '一只手能吃完的，最适合边干活边吃。',
    tags: ['cheap', 'meat', 'carb', 'street', 'quick'], scenes: ['office', 'solo', 'canteen'] },

  { id: 'shaguo', dish: '砂锅米线', order: '外卖直接搜 砂锅米线',
    type: '纪录片', title: '江湖菜馆', year: 2020, where: '昆明的夜市',
    hook: '砂锅端上来还在翻，老板说别搅，等三十秒。掀开盖子那一下，热气能糊住整张脸。',
    link: '等三十秒，让热气糊一下脸，人就好了。',
    tags: ['soup', 'hot', 'carb', 'cheap'], scenes: ['office', 'canteen', 'solo'] },

  { id: 'chicken-wrap', dish: '鸡肉卷饼', order: '外卖直接搜 鸡肉卷饼 / 墨西哥卷',
    type: '电影', title: '落魄大厨', year: 2014, where: '古巴三明治餐车',
    hook: '他被餐厅开除后，开着一辆餐车横穿美国。一份古巴三明治，从早上做到晚上，队伍排了整条街。',
    link: '纸包一裹，两只手都能拿稳，吃完继续干活。',
    tags: ['quick', 'meat', 'carb', 'cheap', 'hot'], scenes: ['office', 'solo', 'abroad'] }

];
