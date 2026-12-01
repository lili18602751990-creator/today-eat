/* ===========================================================
   CARDS · 深夜
   -----------------------------------------------------------
   知道不该吃，但今天就算了。
   =========================================================== */

const CARDS_MIDNIGHT = [

  { id: 'shaguo-zhou', dish: '砂锅海鲜粥', order: '外卖直接搜 砂锅粥 海鲜',
    type: '纪录片', title: '宵夜江湖', year: 2019, where: '广州的深夜粥铺',
    hook: '米要熬到开花，蟹要最后放。凌晨两点，整条街只有这一家还亮着，锅里一直在冒泡。',
    link: '熬得越久越稠，人也是。',
    tags: ['midnight', 'soup', 'hot', 'gentle', 'seafood'], scenes: ['midnight', 'solo'] },

  { id: 'chaofen', dish: '干炒河粉 加蛋', order: '外卖直接搜 干炒河粉',
    type: '纪录片', title: '宵夜江湖', year: 2019, where: '潮汕的夜宵摊',
    hook: '铁锅烧到冒烟，河粉倒下去，铲子不停。一分钟后起锅，锅气糊住了整张脸。',
    link: '镬气一起，这个点还没睡就有了理由。',
    tags: ['midnight', 'carb', 'hot', 'street', 'quick'], scenes: ['midnight', 'solo'] },

  { id: 'kaoshengzhuang', dish: '炭烤生蚝 六只', order: '外卖直接搜 炭烤生蚝',
    type: '纪录片', title: '人生一串', year: 2018, where: '湛江的海边',
    hook: '生蚝摆在炭上，蒜蓉堆得满满的。壳一开口就可以吃了，烫得直吸气。',
    link: '烫嘴的那一下，是深夜最真实的触感。',
    tags: ['midnight', 'seafood', 'hot', 'street', 'lively'], scenes: ['midnight', 'company'] },

  { id: 'kaojiucai', dish: '烤韭菜 十串', order: '外卖直接搜 烤韭菜',
    type: '纪录片', title: '人生一串', year: 2018, where: '东北的烧烤摊',
    hook: '老板一把韭菜刷上油，撒孜然，两分钟就上桌。有人说这是素菜里最不素的。',
    link: '点十串，反正也没人管你吃多少。',
    tags: ['midnight', 'veg', 'street', 'cheap', 'lively'], scenes: ['midnight', 'company'] },

  { id: 'luzhu', dish: '老北京卤煮', order: '外卖直接搜 卤煮 小肠',
    type: '纪录片', title: '宵夜江湖', year: 2019, where: '北京的胡同',
    hook: '一大锅老汤从下午煮到半夜，肠、肺、豆腐、火烧，捞一样切一样。老板问要不要蒜。',
    link: '重口的、热的、管饱的，这个点只有它顶得住。',
    tags: ['midnight', 'meat', 'hot', 'street', 'heavy'], scenes: ['midnight', 'solo'] },

  { id: 'tangshui', dish: '双皮奶 冻的', order: '外卖直接搜 双皮奶 / 广式糖水',
    type: '纪录片', title: '宵夜江湖', year: 2019, where: '顺德的糖水铺',
    hook: '奶皮要结两层，糖要最后放。一碗端上来，勺子一放就陷下去。',
    link: '不想吃咸的时候，甜的一碗也能收尾。',
    tags: ['midnight', 'sweet', 'cold', 'gentle'], scenes: ['midnight', 'solo'] },

  { id: 'maodou', dish: '毛豆配啤酒', order: '外卖直接搜 卤毛豆 冰啤',
    type: '电影', title: '重庆森林', year: 1994, where: '深夜的快餐店',
    hook: '他每天凌晨来买宵夜，老板都记得他。有一天老板问，你还要一样的吗。他想了很久，说要。',
    link: '不饿也想坐着的时候，就点这个，能坐很久。',
    tags: ['midnight', 'cheap', 'street', 'alone', 'cold'], scenes: ['midnight', 'company'] },

  { id: 'noodle-night', dish: '阳春面 加个蛋', order: '外卖直接搜 阳春面 加蛋',
    type: '剧集', title: '深夜食堂', year: 2009, where: '新宿的小店',
    hook: '一碗清汤面，撒点葱花，卧一个蛋。老板说这是店里最便宜的一样，但点的人最多。',
    link: '最便宜的往往最稳，深夜不适合冒险。',
    tags: ['midnight', 'soup', 'cheap', 'hot', 'gentle'], scenes: ['midnight', 'solo'] },

  { id: 'kaolengmian', dish: '烤冷面', order: '外卖直接搜 烤冷面 加肠',
    type: '纪录片', title: '宵夜江湖', year: 2019, where: '东北的夜市',
    hook: '面饼在铁板上摊开，打一个蛋，刷酱，加肠，卷起来切段。三十秒一份，队伍一直排到路口。',
    link: '酸甜口的，吃完嘴里有事干，脑子就空了。',
    tags: ['midnight', 'street', 'cheap', 'carb', 'quick'], scenes: ['midnight', 'solo'] },

  { id: 'yexiao-chao', dish: '炒花甲', order: '外卖直接搜 爆炒花甲',
    type: '纪录片', title: '宵夜江湖', year: 2019, where: '厦门的海边排档',
    hook: '花甲吐了一下午沙，下锅三十秒就开口。辣椒和蒜一起爆，整锅都是汤。',
    link: '一边剥一边吃，手停了嘴就停了，正好不想别的。',
    tags: ['midnight', 'seafood', 'spicy', 'street', 'messy'], scenes: ['midnight', 'company'] },

  { id: 'zhajiang-ye', dish: '炒面 加辣', order: '外卖直接搜 炒面 加辣',
    type: '电影', title: '路边野餐', year: 2015, where: '凯里的路边',
    hook: '摩托车停在路边，一碗炒面，一瓶酒。远处的山是黑的，火车经过的时候整条路都在响。',
    link: '吃完这一碗，就该往回走了。',
    tags: ['midnight', 'carb', 'spicy', 'alone', 'street'], scenes: ['midnight', 'solo'] },

  { id: 'huajiao-jichi', dish: '花椒炸鸡', order: '外卖直接搜 炸鸡 麻椒味',
    type: '剧集', title: '来自星星的你', year: 2013, where: '初雪的客厅',
    hook: '她说下雪就要吃炸鸡配啤酒，这是规矩。他站在门口，雪落在肩上，手里提着纸盒。',
    link: '规矩今天可以自己定，反正没人管你。',
    tags: ['midnight', 'fried', 'spicy', 'alone', 'cold'], scenes: ['midnight', 'solo'] },

  { id: 'guandong-night', dish: '煮物拼盘', order: '外卖直接搜 关东煮 拼盘',
    type: '剧集', title: '深夜食堂', year: 2009, where: '新宿的小店',
    hook: '萝卜、魔芋、竹轮，在汤里泡了一整天。老板夹起来的时候，汤还在往下滴。',
    link: '泡久了的萝卜最好吃，人也是熬出来的。',
    tags: ['midnight', 'soup', 'light', 'gentle', 'cheap'], scenes: ['midnight', 'solo'] },

  { id: 'chaomian-ye', dish: '炒米粉 加蛋', order: '外卖直接搜 炒米粉',
    type: '纪录片', title: '宵夜江湖', year: 2019, where: '温州的夜市',
    hook: '米粉泡软，和豆芽、鸡蛋一起下锅，铲子翻得飞快。老板一边炒一边问，要不要辣。',
    link: '一把米粉能炒得很香，前提是火够大。',
    tags: ['midnight', 'carb', 'street', 'cheap', 'quick'], scenes: ['midnight', 'solo'] },

  { id: 'niurou-wan', dish: '牛肉丸汤', order: '外卖直接搜 潮汕牛肉丸汤',
    type: '纪录片', title: '宵夜江湖', year: 2019, where: '汕头的夜宵摊',
    hook: '牛肉丸在锅里弹起来，掉下去，又弹起来。老板说，能弹起来的才是好丸子。',
    link: '一碗热汤下肚，胃和情绪一起安静下来。',
    tags: ['midnight', 'soup', 'hot', 'meat', 'gentle'], scenes: ['midnight', 'solo'] },

  { id: 'pijiu-youyu', dish: '烤鱿鱼 一整只', order: '外卖直接搜 烤鱿鱼',
    type: '纪录片', title: '人生一串', year: 2018, where: '青岛的啤酒屋',
    hook: '鱿鱼刷上酱，在炭上翻几次，边缘卷起来。老板一刀切段，撒上辣椒面。',
    link: '一个人也能点一整只，反正没人抢。',
    tags: ['midnight', 'seafood', 'street', 'spicy', 'lively'], scenes: ['midnight', 'company'] }

];
