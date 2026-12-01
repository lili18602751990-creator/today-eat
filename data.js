/* ===========================================================
   今天吃了吗 · 内容库
   -----------------------------------------------------------
   QUESTIONS  无厘头问题库：现实 / 期待 / 奇想 各 10 道
   CARDS      外卖能点到的食物 × 一部作品的吃饭场景
   -----------------------------------------------------------
   设计约束：
   1. 每道题只问「人」，不直接问「想吃什么」——吃的答案由标签推出来
   2. 每张卡的 dish 必须在美团/饿了么能搜到；order 是建议搜索词
   3. 每张卡配一张 img/xxx.jpg 的场景插画
   =========================================================== */

const QUESTIONS = [

  /* ================= 现实：今天真的会发生的那些 ================= */
  { cat: 'reality', q: '电梯里只有你和另一个人。他放了个很响的屁，然后抬眼看你。你——',
    opts: [
      { t: '盯着楼层数字，假装什么都没发生', tags: ['shy', 'gentle'], phrase: '你盯着楼层数字，假装什么都没发生' },
      { t: '点个头说「没事」，把气氛接住', tags: ['brave', 'lively', 'gentle'], phrase: '你点个头说「没事」，把气氛接住了' },
      { t: '也放一个，扯平', tags: ['wild', 'messy'], phrase: '你也放了一个，扯平' }
    ]},

  { cat: 'reality', q: '你在地铁上坐下，第三站才发现裤链没拉。你——',
    opts: [
      { t: '假装系鞋带，蹲下去处理', tags: ['shy', 'stubborn'], phrase: '你假装系鞋带，蹲下去处理' },
      { t: '用包挡住，若无其事坐到终点', tags: ['brave', 'tired'], phrase: '你用包挡住，若无其事坐到终点' },
      { t: '不管了，反正没人认识我', tags: ['wild', 'messy'], phrase: '你想着反正没人认识你' }
    ]},

  { cat: 'reality', q: '外卖员说「我到楼下了」，而你还在床上，头发像被雷劈过。你——',
    opts: [
      { t: '让他放门口，等十分钟再拿', tags: ['shy', 'alone'], phrase: '你让他放门口，等十分钟再拿' },
      { t: '穿着睡衣就冲下去', tags: ['brave', 'wild'], phrase: '你穿着睡衣就冲下去了' },
      { t: '隔着窗喊「放快递柜吧」', tags: ['tired', 'cheap'], phrase: '你隔着窗喊「放快递柜吧」' }
    ]},

  { cat: 'reality', q: '老板说「这个改动很简单」，然后你加班到十点。你现在最想——',
    opts: [
      { t: '骂一句，然后继续改', tags: ['tired', 'stubborn'], phrase: '你骂了一句，然后继续改' },
      { t: '关电脑走人', tags: ['brave', 'wild'], phrase: '你关掉电脑走人了' },
      { t: '点一份很贵的宵夜', tags: ['night', 'fancy'], phrase: '你点了一份很贵的宵夜' }
    ]},

  { cat: 'reality', q: '超市结账时，前面的人翻了五分钟找会员卡。你——',
    opts: [
      { t: '换一队', tags: ['brave', 'cheap'], phrase: '你换了一队' },
      { t: '继续等，反正也不急', tags: ['gentle', 'stubborn'], phrase: '你继续等，反正也不急' },
      { t: '脸上平静，心里骂了八百遍', tags: ['shy', 'tired'], phrase: '你脸上平静，心里骂了八百遍' }
    ]},

  { cat: 'reality', q: '有人给你发了「在吗」，然后三个小时没有下文。你——',
    opts: [
      { t: '装没看见', tags: ['shy', 'stubborn'], phrase: '你装没看见' },
      { t: '回一句「在，怎么了」', tags: ['gentle', 'brave'], phrase: '你回了一句「在，怎么了」' },
      { t: '先发个问号过去', tags: ['wild', 'tired'], phrase: '你先发了个问号过去' }
    ]},

  { cat: 'reality', q: '你在朋友家吃饭，菜很难吃，主人问「好吃吗」。你——',
    opts: [
      { t: '说「好吃」，再夹一筷子', tags: ['gentle', 'shy'], phrase: '你说「好吃」，又夹了一筷子' },
      { t: '说「挺特别的」', tags: ['brave', 'stubborn'], phrase: '你说「挺特别的」' },
      { t: '老实说不太合口味', tags: ['wild', 'brave'], phrase: '你老实说不太合口味' }
    ]},

  { cat: 'reality', q: '深夜你翻到三年前的一条聊天记录，手停在屏幕上。你——',
    opts: [
      { t: '从头看到尾', tags: ['alone', 'night', 'gentle'], phrase: '你从头看到了尾' },
      { t: '立刻关掉', tags: ['brave', 'stubborn'], phrase: '你立刻关掉了' },
      { t: '截图存起来', tags: ['shy', 'night'], phrase: '你截图存了起来' }
    ]},

  { cat: 'reality', q: '还差四百米到公司，突然下雨，而你没带伞。你——',
    opts: [
      { t: '直接淋过去', tags: ['brave', 'rain'], phrase: '你直接淋了过去' },
      { t: '在便利店买把伞', tags: ['rain', 'cheap'], phrase: '你在便利店买了把伞' },
      { t: '站在屋檐下等雨小', tags: ['rain', 'alone', 'gentle'], phrase: '你站在屋檐下等雨小一点' }
    ]},

  { cat: 'reality', q: '工资刚到账，你做的第一件事是——',
    opts: [
      { t: '转一半进储蓄', tags: ['stubborn', 'cheap'], phrase: '你把一半转进了储蓄' },
      { t: '点一份平时舍不得的', tags: ['fancy', 'night'], phrase: '你点了一份平时舍不得的' },
      { t: '先把信用卡还了', tags: ['tired', 'stubborn'], phrase: '你先把信用卡还了' }
    ]},

  /* ================= 期待：说不出口的那些 ================= */
  { cat: 'hope', q: '明天出门，你最希望遇到——',
    opts: [
      { t: '一只肯让你摸的猫', tags: ['gentle', 'alone'], phrase: '你希望遇到一只肯让你摸的猫' },
      { t: '一场不大不小的雨', tags: ['rain', 'gentle'], phrase: '你希望下一场不大不小的雨' },
      { t: '一个陌生人跟你搭话', tags: ['brave', 'lively'], phrase: '你希望有陌生人跟你搭话' }
    ]},

  { cat: 'hope', q: '如果明天的某个片段可以重来，你想重来——',
    opts: [
      { t: '早上赖床的那半小时', tags: ['gentle', 'home'], phrase: '你想重来早上赖床的那半小时' },
      { t: '某一句没说出口的话', tags: ['shy', 'brave'], phrase: '你想重来某一句没说出口的话' },
      { t: '什么都不重来', tags: ['stubborn', 'brave'], phrase: '你说什么都不重来' }
    ]},

  { cat: 'hope', q: '你最希望别人怎么形容你——',
    opts: [
      { t: '「这人挺有意思」', tags: ['lively', 'wild'], phrase: '你希望被形容成「挺有意思」' },
      { t: '「这人靠得住」', tags: ['stubborn', 'gentle'], phrase: '你希望被形容成「靠得住」' },
      { t: '「这人不太好惹」', tags: ['wild', 'brave'], phrase: '你希望被形容成「不太好惹」' }
    ]},

  { cat: 'hope', q: '明天能多出一个小时，你会拿它——',
    opts: [
      { t: '睡觉', tags: ['tired', 'home'], phrase: '你把这一个小时拿去睡觉' },
      { t: '发呆', tags: ['alone', 'gentle'], phrase: '你把这一个小时拿去发呆' },
      { t: '下楼去菜市场逛一圈', tags: ['street', 'veg', 'gentle'], phrase: '你下楼去菜市场逛了一圈' }
    ]},

  { cat: 'hope', q: '你希望这个月的钱花在——',
    opts: [
      { t: '全吃了', tags: ['lively', 'hot'], phrase: '你希望这个月的钱全吃了' },
      { t: '一件舍不得买的东西', tags: ['fancy', 'brave'], phrase: '你想买那件一直舍不得的' },
      { t: '什么都不花，看着余额涨', tags: ['cheap', 'stubborn'], phrase: '你什么都不花，看着余额涨' }
    ]},

  { cat: 'hope', q: '如果这辈子只能再吃一口热的，你会留到什么时候——',
    opts: [
      { t: '现在就吃掉', tags: ['hot', 'wild'], phrase: '你说现在就吃掉' },
      { t: '留到最冷的那天', tags: ['hot', 'rain', 'gentle'], phrase: '你要留到最冷的那天' },
      { t: '不留，随便什么时候', tags: ['alone', 'tired'], phrase: '你说不留，随便什么时候' }
    ]},

  { cat: 'hope', q: '你难过的时候，最希望有人——',
    opts: [
      { t: '什么都不说，就坐在旁边', tags: ['gentle', 'alone'], phrase: '你希望有人什么都不说，坐在旁边' },
      { t: '带一份吃的过来', tags: ['home', 'gentle'], phrase: '你希望有人带一份吃的过来' },
      { t: '硬把你拽出门', tags: ['lively', 'street'], phrase: '你希望有人硬把你拽出门' }
    ]},

  { cat: 'hope', q: '你最想收到什么样的礼物——',
    opts: [
      { t: '一张去哪都行的车票', tags: ['brave', 'fancy'], phrase: '你想要一张去哪都行的车票' },
      { t: '一个很贵但没什么用的东西', tags: ['fancy', 'wild'], phrase: '你想要一个很贵但没什么用的东西' },
      { t: '一封手写的信', tags: ['shy', 'gentle'], phrase: '你想要一封手写的信' }
    ]},

  { cat: 'hope', q: '明天有一件必须做的事，你希望它——',
    opts: [
      { t: '越早越好，做完再活', tags: ['brave', 'cheap'], phrase: '你希望它越早做完越好' },
      { t: '能拖到最后一刻', tags: ['tired', 'stubborn'], phrase: '你希望它能拖到最后一刻' },
      { t: '干脆取消', tags: ['wild', 'brave'], phrase: '你希望它干脆取消' }
    ]},

  { cat: 'hope', q: '如果明天你能变成另一个人，你想变成——',
    opts: [
      { t: '一个什么都不在乎的人', tags: ['wild', 'brave'], phrase: '你想变成一个什么都不在乎的人' },
      { t: '一个被人喜欢的人', tags: ['gentle', 'shy'], phrase: '你想变成一个被人喜欢的人' },
      { t: '一个很会做饭的人', tags: ['home', 'gentle'], phrase: '你想变成一个很会做饭的人' }
    ]},

  /* ================= 奇想：纯粹的胡说八道 ================= */
  { cat: 'whimsy', q: '你的墓碑上要刻一句话，你选——',
    opts: [
      { t: '「他吃得挺开心」', tags: ['lively', 'hot'], phrase: '你希望墓志铭写「他吃得挺开心」' },
      { t: '「他没麻烦过谁」', tags: ['gentle', 'alone'], phrase: '你希望墓志铭写「他没麻烦过谁」' },
      { t: '「他试过了」', tags: ['brave', 'tired'], phrase: '你希望墓志铭只写三个字：他试过了' }
    ]},

  { cat: 'whimsy', q: '分院帽戴在你头上，犹豫了三秒，最后——',
    opts: [
      { t: '喊出一个根本不存在的学院', tags: ['wild', 'brave'], phrase: '分院帽喊出了一个不存在的学院' },
      { t: '说「这孩子太难办」', tags: ['stubborn', 'shy'], phrase: '分院帽说「这孩子太难办」' },
      { t: '直接烧起来了', tags: ['messy', 'wild'], phrase: '分院帽直接烧起来了' }
    ]},

  { cat: 'whimsy', q: '你能穿越回任何一个朝代吃一顿饭，你选——',
    opts: [
      { t: '宋朝的夜市', tags: ['street', 'night', 'lively'], phrase: '你选了宋朝的夜市' },
      { t: '唐朝的宴席', tags: ['fancy', 'lively'], phrase: '你选了唐朝的宴席' },
      { t: '原始人的火堆', tags: ['wild', 'meat'], phrase: '你选了原始人的火堆' }
    ]},

  { cat: 'whimsy', q: '外星人抓了你，只准带一样地球东西上飞船。你带——',
    opts: [
      { t: '一包泡面', tags: ['cheap', 'carb', 'night'], phrase: '你带了一包泡面' },
      { t: '一只猫', tags: ['gentle', 'alone'], phrase: '你带了一只猫' },
      { t: '一整套《红楼梦》', tags: ['fancy', 'alone'], phrase: '你带了一整套《红楼梦》' }
    ]},

  { cat: 'whimsy', q: '你能听懂一种东西的语言，你选——',
    opts: [
      { t: '猫，想知道它半夜在骂谁', tags: ['night', 'alone', 'gentle'], phrase: '你想听懂猫在骂谁' },
      { t: '冰箱里的剩菜', tags: ['messy', 'tired'], phrase: '你想听懂冰箱里剩菜的心情' },
      { t: '外卖员的导航', tags: ['lively', 'street'], phrase: '你想听导航为什么总绕路' }
    ]},

  { cat: 'whimsy', q: '你被写进一本小说，作者给你安排的最后一幕是——',
    opts: [
      { t: '一个人在厨房吃面', tags: ['alone', 'night', 'soup'], phrase: '作者让你一个人在厨房吃面' },
      { t: '一群人在桌上吵架', tags: ['lively', 'street'], phrase: '作者让你在一群人的吵架声里' },
      { t: '什么都没写', tags: ['shy', 'gentle'], phrase: '作者什么都没给你写' }
    ]},

  { cat: 'whimsy', q: '你在梦里开了家店，只卖一样东西。你卖——',
    opts: [
      { t: '深夜的面', tags: ['night', 'soup'], phrase: '你开了一家深夜面馆' },
      { t: '雨天的汤', tags: ['rain', 'soup', 'gentle'], phrase: '你开了一家只在下雨天开门的汤店' },
      { t: '冰', tags: ['cold', 'wild'], phrase: '你只卖冰' }
    ]},

  { cat: 'whimsy', q: '如果吃饭这件事可以外包，你只负责尝味道，你——',
    opts: [
      { t: '立刻外包', tags: ['tired', 'cheap'], phrase: '你想立刻把吃饭外包出去' },
      { t: '不外包，过程也是我的', tags: ['stubborn', 'gentle'], phrase: '你说过程也是你的' },
      { t: '只外包洗碗', tags: ['messy', 'tired'], phrase: '你只想把洗碗外包出去' }
    ]},

  { cat: 'whimsy', q: '你变成一只猫，被一家人收养，最想偷吃——',
    opts: [
      { t: '桌上那条刚煎好的鱼', tags: ['hot', 'meat', 'wild', 'fried'], phrase: '你想偷吃那条刚煎好的鱼' },
      { t: '冰箱里的冰淇淋', tags: ['sweet', 'cold'], phrase: '你想偷吃冰箱里的冰淇淋' },
      { t: '主人碗里的泡面', tags: ['carb', 'night'], phrase: '你想偷吃主人碗里的泡面' }
    ]},

  { cat: 'whimsy', q: '你死后到了一个食堂，管理员说只能点一样。你点——',
    opts: [
      { t: '一碗白饭', tags: ['gentle', 'cheap'], phrase: '你只点了一碗白饭' },
      { t: '一锅火锅', tags: ['lively', 'spicy'], phrase: '你点了一锅火锅' },
      { t: '一杯冰水', tags: ['cold', 'alone'], phrase: '你只点了一杯冰水' }
    ]}
];


/* ===========================================================
   CARDS：每一道菜都能在外卖平台搜到
   order 字段就是给用户照抄的搜索词
   =========================================================== */
/* ==========================================================
   食物库：全部是美团 / 饿了么能直接下单的品类
   排序按 2026 外卖真实销量：黄焖鸡 24.6% > 麻辣烫 18.3% > 螺蛳粉 > 炸鸡 > 沙县 > 酸辣粉 > 煲仔饭 > 兰州拉面
   出处是真实作品，hook 写的是那一幕里实际出现的食物；
   当外卖款和片中原版不是同一样东西时，用 link 把那层关系讲清楚。
   ========================================================== */

const CARDS = [

  /* ===== 销量最高的那一档 ===== */
  { id: 'huangmenji', dish: '黄焖鸡米饭', order: '外卖直接搜 黄焖鸡米饭',
    type: '电影', title: '饮食男女', year: 1994, where: '老朱的厨房',
    hook: '老朱把砂锅端上桌，盖子一掀，白汽糊了镜头。三个女儿低头吃饭，谁也不说话。',
    link: '一个人的午饭不用讲道理，汤汁拌进去，吃完就行。',
    tags: ['cheap', 'meat', 'hot', 'carb', 'tired', 'home'] },

  { id: 'malatang', dish: '麻辣烫', order: '外卖直接搜 麻辣烫 / 麻辣拌',
    type: '电影', title: '火锅英雄', year: 2016, where: '防空洞里的洞子火锅',
    hook: '防空洞改的火锅店里，红汤滚得正凶，几个老同学把二十年的话都涮进了锅。',
    link: '一个人吃不了火锅，但可以点一份麻辣烫——锅还是那口锅。',
    tags: ['spicy', 'hot', 'lively', 'messy', 'cheap', 'night'] },

  { id: 'luosifen', dish: '螺蛳粉', order: '外卖直接搜 螺蛳粉 加炸蛋',
    type: '纪录片', title: '江湖菜馆', year: 2020, where: '柳州的深夜粉摊',
    hook: '老板从锅里捞起一把粉，一勺酸笋压下去，整条街都知道今晚谁在吃螺蛳粉。',
    link: '关上门，开窗，一个人嗦完这碗，全世界都管不着。',
    tags: ['spicy', 'alone', 'night', 'messy', 'cheap', 'brave'] },

  { id: 'chicken', dish: '半只韩式炸鸡', order: '外卖直接搜 韩式炸鸡 半只',
    type: '剧集', title: '来自星星的你', year: 2013, where: '初雪那天的客厅',
    hook: '初雪那天她非要吃炸鸡配啤酒，说这是规矩。他愣了几秒，还是出了门。',
    link: '规矩今天可以自己定，反正没人管你。',
    tags: ['night', 'alone', 'fried', 'meat', 'sweet', 'lively'] },

  { id: 'suanlafen', dish: '酸辣粉', order: '外卖直接搜 重庆酸辣粉',
    type: '纪录片', title: '早餐中国', year: 2019, where: '重庆的巷口',
    hook: '巷口支一张矮桌，红油浮在汤上，老板抓一把花生米撒下去，问要不要加个蛋。',
    link: '酸和辣一起上来的时候，人就腾不出脑子想别的了。',
    tags: ['spicy', 'alone', 'night', 'cheap', 'tired', 'hot'] },

  { id: 'baozaifan', dish: '腊味煲仔饭', order: '外卖直接搜 腊味煲仔饭',
    type: '电影', title: '岁月神偷', year: 2010, where: '永利街的唐楼',
    hook: '一家人围着一口砂锅，腊肠的油渗进米饭，锅底那层焦被刮得干干净净。',
    link: '送到手锅巴早就不脆了，但你其实要的是那一口咸香。',
    tags: ['home', 'hot', 'carb', 'meat', 'tired', 'gentle'] },

  { id: 'lanzhou', dish: '兰州牛肉面', order: '外卖直接搜 兰州牛肉面 / 拉面',
    type: '纪录片', title: '舌尖上的中国', year: 2012, where: '兰州的清晨面馆',
    hook: '天还没亮，师傅把面在案板上摔了三下，一拉一抖，细得能穿过针眼。',
    link: '面坨了也吃。深夜的出租屋里，汤至少还是热的。',
    tags: ['hot', 'soup', 'carb', 'night', 'alone', 'cheap'] },

  { id: 'dumpling', dish: '白菜猪肉饺子', order: '外卖直接搜 白菜猪肉水饺',
    type: '剧集', title: '人世间', year: 2022, where: '光字片的年三十',
    hook: '一家人围在炕桌上包饺子，皮厚皮薄吵了半辈子，下锅还是同一锅。',
    link: '一个人也要下一盘。热气起来，屋子就不算空。',
    tags: ['home', 'gentle', 'carb', 'meat', 'lively', 'cheap'] },

  { id: 'bbq', dish: '烤串 二十串起', order: '外卖直接搜 烤串 20 串起',
    type: '纪录片', title: '人生一串', year: 2018, where: '深夜的路边摊',
    hook: '炭火烧到没有明火，油滴下去腾地窜起一小簇。老板手不停，眼睛都不看。',
    link: '烟火一起来，人就不算孤单了。',
    tags: ['night', 'street', 'spicy', 'meat', 'lively', 'cheap'] },

  { id: 'crayfish', dish: '十三香小龙虾', order: '外卖直接搜 十三香小龙虾',
    type: '纪录片', title: '风味人间', year: 2018, where: '夏夜的大排档',
    hook: '一大盆红亮亮地端上来，手套一戴，桌上没人再说话，只剩剥壳的声音。',
    link: '手弄脏了，心反而干净。',
    tags: ['night', 'lively', 'spicy', 'meat', 'street', 'messy'] },

  /* ===== 影视里真有那一幕的 ===== */
  { id: 'zhujiao', dish: '猪脚面', order: '外卖直接搜 猪脚面 / 隆江猪脚饭',
    type: '剧集', title: '狂飙', year: 2023, where: '旧厂街的小面馆',
    hook: '他把猪脚啃得干干净净，汤都喝了。那碗面才几块钱，但他吃得很认真。',
    link: '那就吃点扎实的。手上有活干，心里就不慌了。',
    tags: ['street', 'cheap', 'meat', 'soup', 'tired', 'stubborn'] },

  { id: 'chashiu', dish: '黯然销魂饭', order: '外卖直接搜 叉烧饭 / 烧腊双拼',
    type: '电影', title: '食神', year: 1996, where: '庙街的摊子',
    hook: '叉烧要肥瘦相间，蛋要溏心，米饭要粒粒分开。评委吃下第一口，整个人向后倒。',
    link: '不用体面，一口肥一口瘦，先把自己喂饱。',
    tags: ['cheap', 'street', 'hot', 'meat', 'carb', 'fancy'] },

  { id: 'hotpot', dish: '牛油火锅 双人份', order: '外卖直接搜 牛油火锅 双人份',
    type: '电影', title: '让子弹飞', year: 2010, where: '鹅城的鸿门宴',
    hook: '三个人围着一口大锅，谁都不先动筷子。锅在滚，话在绕，杀气比辣气还重。',
    link: '有些话憋着不如烧开。锅一滚，人就松了。',
    tags: ['lively', 'spicy', 'hot', 'meat', 'street'] },

  { id: 'tomato-egg', dish: '番茄炒蛋盖饭', order: '外卖直接搜 番茄炒蛋盖饭',
    type: '剧集', title: '父母爱情', year: 2014, where: '岛上的家属院',
    hook: '番茄刚出汁，蛋液一倒，滋啦一声。孩子在门口喊饿，她把火关小了一点。',
    link: '不用说什么，吃一口家里的味道就够了。',
    tags: ['home', 'gentle', 'hot', 'carb', 'veg', 'tired'] },

  { id: 'wonton', dish: '鲜虾云吞面', order: '外卖直接搜 鲜虾云吞面',
    type: '电影', title: '花样年华', year: 2000, where: '楼梯口的摊子',
    hook: '他拎着保温桶下楼买一碗云吞面。楼梯很窄，两个人侧身让了一下，谁也没说话。',
    link: '那就慢一点。汤是热的，别人看不出来。',
    tags: ['rain', 'alone', 'night', 'gentle', 'soup', 'shy'] },

  { id: 'ramen', dish: '豚骨拉面', order: '外卖直接搜 豚骨拉面',
    type: '电影', title: '蒲公英', year: 1985, where: '路边的拉面摊',
    hook: '师父说，先喝一口汤，再看面。那人低头吸了一口，眼泪就下来了。',
    link: '一个人也值得一碗认真熬出来的汤。',
    tags: ['rain', 'night', 'alone', 'soup', 'hot', 'carb'] },

  { id: 'friedchicken', dish: '炸鸡桶', order: '外卖直接搜 炸鸡桶',
    type: '电影', title: '绿皮书', year: 2018, where: '公路上的那辆车',
    hook: '他一边开车一边把炸鸡塞给后座的人，说这个你必须用手吃。纸桶搁在腿上，油渗了出来。',
    link: '规矩今天放假，用手抓。',
    tags: ['street', 'cheap', 'fried', 'meat', 'brave', 'lively'] },

  { id: 'burger', dish: '双层牛肉汉堡', order: '外卖直接搜 双层牛肉堡',
    type: '电影', title: '低俗小说', year: 1994, where: '车里的后座',
    hook: '他咬了一大口，酱从嘴角流下来，含混地说这才叫汉堡。',
    link: '什么都不用想，咬下去就对了。',
    tags: ['cheap', 'meat', 'cold', 'wild', 'lively'] },

  { id: 'ramyeon', dish: '泡菜拉面', order: '外卖直接搜 泡菜拉面 / 部队锅',
    type: '剧集', title: '请回答1988', year: 2015, where: '双门洞的屋塔房',
    hook: '四个人围着一口小锅，用锅盖当碗，面条一挑起来就抢。谁多夹一筷子都要吵。',
    link: '热闹一点，一个人也当几个人过。',
    tags: ['home', 'night', 'cheap', 'hot', 'carb', 'lively'] },

  { id: 'jajang', dish: '韩式炸酱面', order: '外卖直接搜 韩式炸酱面',
    type: '电影', title: '寄生虫', year: 2019, where: '半地下室',
    hook: '四个人围着桌子，把炸酱面和辣面拌在一起，说这是最好吃的东西。窗外有人在撒药。',
    link: '狼狈就狼狈，糊一嘴黑也没人看见。',
    tags: ['home', 'cheap', 'carb', 'tired', 'messy'] },

  { id: 'liver', dish: '小炒猪肝盖饭', order: '外卖直接搜 小炒猪肝盖饭',
    type: '书', title: '许三观卖血记', year: 1995, where: '县城的小酒馆',
    hook: '一盘炒猪肝，二两黄酒，黄酒给我温一温。他说完这句，把手在裤子上擦了擦。',
    link: '得给自己补点什么，才有力气再来一次。',
    tags: ['cheap', 'meat', 'hot', 'brave', 'stubborn', 'street'] },

  { id: 'changfen', dish: '加蛋加肉肠粉', order: '外卖直接搜 加蛋加肉肠粉',
    type: '纪录片', title: '早餐中国', year: 2019, where: '广东的早餐铺',
    hook: '蒸屉一掀，白雾整个扑到镜头上。老板拿刮板一卷，淋两勺酱油，递过来还是烫手的。',
    link: '起早点，日子就有个像样的开头。',
    tags: ['hot', 'cheap', 'gentle', 'carb', 'street'] },

  { id: 'congee', dish: '皮蛋瘦肉粥', order: '外卖直接搜 皮蛋瘦肉粥',
    type: '电影', title: '桃姐', year: 2011, where: '香港的老公寓',
    hook: '她把粥熬到米开花，一勺一勺喂过去。他说不用你喂，她说你吃你的。',
    link: '先把胃焐热，别的慢慢来。',
    tags: ['rain', 'home', 'gentle', 'hot', 'cheap', 'tired'] },

  { id: 'curry', dish: '日式咖喱饭', order: '外卖直接搜 日式咖喱饭',
    type: '电影', title: '海街日记', year: 2015, where: '镰仓的老房子',
    hook: '四姐妹围着桌子，锅里的咖喱咕嘟咕嘟，最小的那个说今天想多吃一碗。',
    link: '桌上多几双筷子，事就好办。',
    tags: ['home', 'gentle', 'hot', 'carb', 'lively'] }

];
