/* ===========================================================
   CARDS · 和朋友
   -----------------------------------------------------------
   有人一起吃，就得有人先开口点。
   =========================================================== */

const CARDS_COMPANY = [

  { id: 'kaoyu', dish: '万州烤鱼 双人份', order: '外卖直接搜 万州烤鱼',
    type: '剧集', title: '爱很美味', year: 2021, where: '上海的小馆子',
    hook: '三个女生坐在一张小桌前，一条烤鱼摆在中间。谁先说自己的事，另外两个就停下筷子。',
    link: '中间那道菜一直在煮，话就断不了。',
    tags: ['share', 'hot', 'spicy', 'lively'], scenes: ['company'] },

  { id: 'hanshi-kaorou', dish: '韩式烤肉 双人套餐', order: '外卖直接搜 韩式烤肉 双人',
    type: '剧集', title: '请回答1988', year: 2015, where: '双门洞的烤肉店',
    hook: '肉在烤盘上滋滋响，有人负责翻，有人负责剪，有人只顾着吃。最后一片总要推让半天。',
    link: '总得有个人负责翻肉，今天可以是你。',
    tags: ['share', 'meat', 'hot', 'lively'], scenes: ['company'] },

  { id: 'dapanji', dish: '新疆大盘鸡 中份', order: '外卖直接搜 新疆大盘鸡',
    type: '剧集', title: '山海情', year: 2021, where: '宁夏的镇上',
    hook: '一大盘端上来，鸡块、土豆、皮带面，几个人围着一盘吃。有人把最后的面条捞给了别人。',
    link: '盘子够大，谁都不用客气。',
    tags: ['share', 'meat', 'spicy', 'carb', 'lively'], scenes: ['company'] },

  { id: 'tieguo', dish: '东北铁锅炖', order: '外卖直接搜 铁锅炖 排骨',
    type: '剧集', title: '漫长的季节', year: 2023, where: '桦林的国营饭店',
    hook: '铁锅端上来，锅边贴一圈玉米饼。几个人坐着，谁也不先动，等锅开了才有人说话。',
    link: '锅边那圈饼，是给最后收尾的人留的。',
    tags: ['share', 'hot', 'meat', 'home', 'heavy'], scenes: ['company'] },

  { id: 'chuanchuan', dish: '串串香 自助', order: '外卖直接搜 串串香',
    type: '电影', title: '火锅英雄', year: 2016, where: '防空洞的洞子火锅',
    hook: '签子一把一把往锅里放，吃完数签子，谁也不知道自己吃了多少。',
    link: '数签子的时候最像朋友，谁都不肯承认自己吃得多。',
    tags: ['share', 'spicy', 'hot', 'messy', 'street'], scenes: ['company'] },

  { id: 'riliao', dish: '日料拼盘 双人', order: '外卖直接搜 日料拼盘 双人',
    type: '电影', title: '海街日记', year: 2015, where: '镰仓的老房子',
    hook: '四姐妹坐在廊下，桌上摆着寿司和梅酒。最小的那个说，今天可以喝一点吗。',
    link: '一样一样摆开，谁爱吃什么自己拿。',
    tags: ['share', 'gentle', 'cold', 'fancy'], scenes: ['company'] },

  { id: 'huiguorou', dish: '回锅肉', order: '外卖直接搜 回锅肉',
    type: '电影', title: '我不是药神', year: 2018, where: '上海的火锅店',
    hook: '几个人围着火锅，谁都没怎么动筷。有人把酒杯放下，说了一句让全桌安静的话。',
    link: '有的话得在饭桌上说，因为说完还能继续吃。',
    tags: ['share', 'meat', 'spicy', 'hot'], scenes: ['company'] },

  { id: 'paigu', dish: '红烧排骨', order: '外卖直接搜 红烧排骨',
    type: '剧集', title: '都挺好', year: 2019, where: '苏家的餐桌',
    hook: '一桌菜摆好了，人没到齐。有人一直在厨房忙，有人一直在看手机，最后谁也没吃好。',
    link: '今天不用等谁，菜上齐了就吃。',
    tags: ['share', 'home', 'meat', 'hot', 'gentle'], scenes: ['company'] },

  { id: 'kaoya', dish: '北京烤鸭 半只', order: '外卖直接搜 北京烤鸭 半只',
    type: '书', title: '四世同堂', year: 1944, where: '小羊圈的院子',
    hook: '老北京人讲究吃，一只鸭子片成薄片，配葱丝甜面酱，卷起来一口。日子再难，这一口不能将就。',
    link: '卷的时候慢一点，这是今天最讲究的一分钟。',
    tags: ['share', 'fancy', 'meat', 'home'], scenes: ['company'] },

  { id: 'zaocha', dish: '广式早茶 一桌', order: '外卖直接搜 广式早茶 点心',
    type: '电影', title: '饮食男女', year: 1994, where: '香港的茶楼',
    hook: '推车过来，一笼一笼揭开。有人要虾饺，有人要凤爪，最后桌上堆了十几个小蒸笼。',
    link: '一笼一笼点，谁也不用迁就谁。',
    tags: ['share', 'gentle', 'hot', 'lively'], scenes: ['company'] },

  { id: 'yangpai', dish: '炭烤羊排', order: '外卖直接搜 炭烤羊排',
    type: '纪录片', title: '人生一串', year: 2018, where: '内蒙的草原',
    hook: '整块羊排架在火上，外面焦了里面还嫩。一刀切下去，油顺着刀流。',
    link: '用手抓着吃，今天不用讲礼貌。',
    tags: ['share', 'meat', 'street', 'wild', 'hot'], scenes: ['company'] },

  { id: 'shiguoyu', dish: '石锅鱼', order: '外卖直接搜 石锅鱼',
    type: '纪录片', title: '江湖菜馆', year: 2020, where: '重庆的江边',
    hook: '石头锅烧到滚烫，鱼片倒进去，盖上盖子。几十秒后掀开，白汽冲上来，整桌人都往后退。',
    link: '等掀盖那一下，是这顿饭最好玩的时刻。',
    tags: ['share', 'hot', 'spicy', 'seafood'], scenes: ['company'] },

  { id: 'maocai', dish: '冒菜 大份', order: '外卖直接搜 冒菜 大份',
    type: '纪录片', title: '风味人间', year: 2018, where: '成都的街边',
    hook: '自己挑菜，装满一盆，老板浇上红汤。一个人吃是小份，几个人吃就是一盆。',
    link: '一盆端上来，谁都能从里面夹到自己想吃的。',
    tags: ['share', 'spicy', 'hot', 'cheap', 'messy'], scenes: ['company'] },

  { id: 'shanbei', dish: '蒜蓉粉丝扇贝', order: '外卖直接搜 蒜蓉粉丝扇贝',
    type: '纪录片', title: '风味人间', year: 2018, where: '大连的海边',
    hook: '扇贝摆在粉丝上，蒜蓉铺满，上锅一蒸。壳当碗，一口一个。',
    link: '一人一个，分得清，也不用客气。',
    tags: ['share', 'seafood', 'hot', 'lively'], scenes: ['company'] },

  { id: 'taiguo', dish: '泰式咖喱蟹', order: '外卖直接搜 咖喱蟹 / 泰式咖喱',
    type: '电影', title: '青木瓜之味', year: 1993, where: '西贡的厨房',
    hook: '咖喱和椰浆一起煮，蟹下锅前还是活的。端上桌时，整间屋子都是那股又甜又辣的味道。',
    link: '口味最重的那道，最适合有人一起分担。',
    tags: ['share', 'seafood', 'spicy', 'fancy'], scenes: ['company'] },

  { id: 'zizhucan', dish: '自助餐 一位', order: '本地搜 自助餐',
    type: '电影', title: '千与千寻', year: 2001, where: '汤屋的食街',
    hook: '整条街的摊子都没有人，食物却冒着热气。父母坐下就吃，怎么叫都不停，最后变成了猪。',
    link: '自助可以随便拿，但别吃到停不下来。',
    tags: ['share', 'lively', 'wild', 'hot'], scenes: ['company'] }

];
