/* ===========================================================
   场景库
   -----------------------------------------------------------
   为什么要有场景：同样一个人，在公司工位和深夜出租屋里，
   需要的那顿饭完全不是一回事。先问「你现在在哪」，
   再问三个问题，最后推出来的东西才对得上。
   -----------------------------------------------------------
   每个场景带一个 cardPool 之外的语义：
   - tail  结果页顶部那句话的补充口吻
   - ask   进入场景后的一句小字
   =========================================================== */

const SCENES = [
  {
    id: 'solo',
    name: '一个人在家',
    sub: '外卖送到门口',
    icon: 'ic-scene-solo',
    tail: '门一关，这顿饭不用跟任何人交代。'
  },
  {
    id: 'office',
    name: '公司',
    sub: '午休四十分钟',
    icon: 'ic-scene-office',
    tail: '下午还有会，得快，但不能太糊弄。'
  },
  {
    id: 'canteen',
    name: '食堂',
    sub: '端着盘子排队',
    icon: 'ic-scene-canteen',
    tail: '阿姨在等你说下一个，你只有三秒。'
  },
  {
    id: 'abroad',
    name: '在国外',
    sub: '菜单看不懂',
    icon: 'ic-scene-abroad',
    tail: '中餐要跑三条街，本地菜又认不全。'
  },
  {
    id: 'midnight',
    name: '深夜',
    sub: '这个点还醒着',
    icon: 'ic-scene-midnight',
    tail: '知道不该吃，但今天就算了。'
  },
  {
    id: 'company',
    name: '和朋友',
    sub: '有人一起吃',
    icon: 'ic-scene-company',
    tail: '得照顾口味，也得有人先开口点。'
  }
];

/* ===========================================================
   现实题 100 道
   -----------------------------------------------------------
   写的都是今天真的会发生的事，只是被推到有点荒诞的位置。
   规则：只问人怎么反应，绝口不提吃什么。
   =========================================================== */

const Q_REALITY = [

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

  { cat: 'reality', q: '开会时你走神，忽然被叫到名字。你——',
    opts: [
      { t: '说「我同意刚才那个」', tags: ['office', 'brave', 'quick'], phrase: '你说「我同意刚才那个」' },
      { t: '老实说没听清，能再说一遍吗', tags: ['office', 'gentle', 'brave'], phrase: '你老实说没听清' },
      { t: '沉默两秒，等别人接话', tags: ['office', 'shy'], phrase: '你沉默了两秒，等别人接话' }
    ]},

  { cat: 'reality', q: '同事在群里发「中午一起点外卖吗」，你其实想一个人吃。你——',
    opts: [
      { t: '回复「好呀」，然后继续点', tags: ['office', 'gentle', 'share'], phrase: '你回复「好呀」，然后继续点' },
      { t: '说「我今天自己吃点」', tags: ['office', 'brave', 'alone'], phrase: '你说「我今天自己吃点」' },
      { t: '装没看到，过十分钟再回', tags: ['office', 'shy', 'alone'], phrase: '你装没看到，过十分钟才回' }
    ]},

  { cat: 'reality', q: '食堂窗口前排了二十个人，你最爱的那道菜只剩两份。你——',
    opts: [
      { t: '往前挪半步，假装没插队', tags: ['canteen', 'wild', 'hot'], phrase: '你往前挪了半步' },
      { t: '算了，换个窗口', tags: ['canteen', 'gentle', 'tired'], phrase: '你换了个窗口' },
      { t: '盯着那两份，一路跟到窗口', tags: ['canteen', 'stubborn', 'cheap'], phrase: '你盯着那两份，一路跟到窗口' }
    ]},

  { cat: 'reality', q: '阿姨舀了一勺，手一抖，肉掉回去了一半。你——',
    opts: [
      { t: '笑着说「够了够了」', tags: ['canteen', 'shy', 'cheap'], phrase: '你笑着说「够了够了」' },
      { t: '小声说「再来一点」', tags: ['canteen', 'brave', 'meat'], phrase: '你小声说「再来一点」' },
      { t: '什么也没说，端着走了', tags: ['canteen', 'tired', 'gentle'], phrase: '你什么也没说，端着走了' }
    ]},

  { cat: 'reality', q: '你端着餐盘找座位，发现每张桌子都坐了一个人。你——',
    opts: [
      { t: '挑个看起来最不会说话的坐过去', tags: ['canteen', 'shy', 'alone'], phrase: '你挑了个最不会说话的坐过去' },
      { t: '直接坐到熟人旁边', tags: ['canteen', 'lively', 'share'], phrase: '你直接坐到了熟人旁边' },
      { t: '端着盘子去外面吃', tags: ['canteen', 'alone', 'brave'], phrase: '你端着盘子去了外面' }
    ]},

  { cat: 'reality', q: '在国外，菜单全是外文，服务员站在旁边等你。你——',
    opts: [
      { t: '指邻桌那盘，「跟他一样」', tags: ['abroad', 'brave', 'quick'], phrase: '你指着邻桌说「跟他一样」' },
      { t: '打开翻译软件，一个字一个字对', tags: ['abroad', 'stubborn', 'gentle'], phrase: '你打开翻译软件一个字一个字对' },
      { t: '点最便宜的那个，赌一把', tags: ['abroad', 'cheap', 'wild'], phrase: '你点了最便宜的那个，赌一把' }
    ]},

  { cat: 'reality', q: '你在国外待了十天，第一次看见「中餐」两个字。你——',
    opts: [
      { t: '不管多贵都要进去', tags: ['abroad', 'home', 'fancy'], phrase: '你不管多贵都要进去' },
      { t: '忍住，说好的要体验当地', tags: ['abroad', 'stubborn', 'brave'], phrase: '你忍住了，说要体验当地' },
      { t: '站在门口看了五分钟菜单', tags: ['abroad', 'shy', 'home'], phrase: '你站在门口看了五分钟菜单' }
    ]},

  { cat: 'reality', q: '凌晨一点，你已经刷完牙躺下了，肚子忽然叫了一声。你——',
    opts: [
      { t: '翻身继续睡', tags: ['midnight', 'stubborn', 'alone'], phrase: '你翻身继续睡' },
      { t: '起来煮点什么', tags: ['midnight', 'home', 'carb'], phrase: '你起来煮了点什么' },
      { t: '打开外卖软件，看一眼就关', tags: ['midnight', 'cheap', 'tired'], phrase: '你打开外卖软件，看了一眼又关掉' }
    ]},

  { cat: 'reality', q: '朋友问「你想吃什么」，你说「都行」。第六遍之后他有点急了。你——',
    opts: [
      { t: '还是说「都行」', tags: ['share', 'gentle', 'shy'], phrase: '你还是说「都行」' },
      { t: '随口报了一个', tags: ['share', 'quick', 'lively'], phrase: '你随口报了一个' },
      { t: '说「那你说，我跟着」', tags: ['share', 'gentle', 'cheap'], phrase: '你说「那你说，我跟着」' }
    ]},

  { cat: 'reality', q: '一群人吃饭，菜单传到你手上，所有人都看着你。你——',
    opts: [
      { t: '点一个最稳的，然后传下去', tags: ['share', 'gentle', 'home'], phrase: '你点了一个最稳的，然后传下去' },
      { t: '点一个自己想吃但没人爱的', tags: ['share', 'brave', 'wild'], phrase: '你点了一个自己想吃但没人爱的' },
      { t: '直接传给下一个人', tags: ['share', 'shy', 'quick'], phrase: '你直接传给了下一个人' }
    ]},

  { cat: 'reality', q: '你点的菜上错了，服务员已经走远。你——',
    opts: [
      { t: '算了，吃这个也行', tags: ['gentle', 'cheap'], phrase: '你说算了，吃这个也行' },
      { t: '追上去说清楚', tags: ['brave', 'stubborn'], phrase: '你追上去说清楚了' },
      { t: '吃两口再叫人', tags: ['messy', 'wild'], phrase: '你吃两口才叫人' }
    ]},

  { cat: 'reality', q: '你的饭在微波炉里热着，同事在旁边等。你——',
    opts: [
      { t: '说「马上就好」，其实还要三分钟', tags: ['office', 'shy', 'cheap'], phrase: '你说「马上就好」，其实还要三分钟' },
      { t: '提前拿出来，中间还是凉的', tags: ['office', 'gentle', 'quick'], phrase: '你提前拿出来，中间还是凉的' },
      { t: '让他先热，自己再等一轮', tags: ['office', 'gentle', 'tired'], phrase: '你让他先热，自己又等了一轮' }
    ]},

  { cat: 'reality', q: '午休只剩十五分钟，你还没吃。你——',
    opts: [
      { t: '楼下便利店抓两个包子', tags: ['office', 'quick', 'cheap'], phrase: '你抓了两个包子' },
      { t: '不吃了，晚上补回来', tags: ['office', 'tired', 'stubborn'], phrase: '你说不吃了，晚上补回来' },
      { t: '点个能五分钟吃完的', tags: ['office', 'quick', 'carb'], phrase: '你点了个五分钟能吃完的' }
    ]},

  { cat: 'reality', q: '你在国外超市，货架上全是没见过的调料。你——',
    opts: [
      { t: '每样拿一瓶，回家慢慢试', tags: ['abroad', 'brave', 'fancy'], phrase: '你每样拿一瓶，回家慢慢试' },
      { t: '只买认识的', tags: ['abroad', 'stubborn', 'cheap'], phrase: '你只买认识的' },
      { t: '问旁边的老太太', tags: ['abroad', 'lively', 'brave'], phrase: '你问了旁边的老太太' }
    ]},

  { cat: 'reality', q: '你的外卖在楼下被偷了。你——',
    opts: [
      { t: '再点一份，认了', tags: ['cheap', 'tired'], phrase: '你又点了一份，认了' },
      { t: '去物业查监控', tags: ['brave', 'stubborn'], phrase: '你去物业查了监控' },
      { t: '在群里骂了半小时', tags: ['wild', 'lively'], phrase: '你在群里骂了半小时' }
    ]},

  { cat: 'reality', q: '饭点到了，但你手上这个活儿还差十分钟。你——',
    opts: [
      { t: '先做完，饿着', tags: ['office', 'stubborn', 'tired'], phrase: '你决定先做完，饿着' },
      { t: '边吃边做', tags: ['office', 'messy', 'quick'], phrase: '你边吃边做' },
      { t: '关了电脑就走', tags: ['office', 'brave', 'wild'], phrase: '你关了电脑就走' }
    ]},

  { cat: 'reality', q: '你妈打电话问「今天吃的什么」，而你在吃泡面。你——',
    opts: [
      { t: '说「自己做了两个菜」', tags: ['home', 'shy', 'gentle'], phrase: '你说「自己做了两个菜」' },
      { t: '老实说「泡面」', tags: ['home', 'brave', 'tired'], phrase: '你老实说「泡面」' },
      { t: '转开话题', tags: ['home', 'shy', 'quick'], phrase: '你转开了话题' }
    ]},

  { cat: 'reality', q: '菜市场老板说「这个给你便宜两块」，多塞了一把葱。你——',
    opts: [
      { t: '连声道谢，下次还来', tags: ['street', 'gentle', 'veg'], phrase: '你连声道谢，说下次还来' },
      { t: '又买了一斤别的', tags: ['street', 'lively', 'veg'], phrase: '你又买了一斤别的' },
      { t: '心里算了一下是不是给多了', tags: ['street', 'cheap', 'stubborn'], phrase: '你心里算了一下是不是给多了' }
    ]},

  { cat: 'reality', q: '同事说「我请客」，结账时却一直在看手机。你——',
    opts: [
      { t: '主动把单买了', tags: ['office', 'gentle', 'fancy'], phrase: '你主动把单买了' },
      { t: '等着，看他什么时候动', tags: ['office', 'stubborn', 'brave'], phrase: '你等着，看他什么时候动' },
      { t: '说「我们 AA 吧」', tags: ['office', 'brave', 'cheap'], phrase: '你说「我们 AA 吧」' }
    ]},

  { cat: 'reality', q: '你在国外住了三个月，第一次做出跟家里一个味道的菜。你——',
    opts: [
      { t: '拍照发给了三个人', tags: ['abroad', 'home', 'lively'], phrase: '你拍照发给了三个人' },
      { t: '一个人吃完，没说话', tags: ['abroad', 'alone', 'gentle'], phrase: '你一个人吃完，没说话' },
      { t: '第二天又做了一遍', tags: ['abroad', 'home', 'stubborn'], phrase: '你第二天又做了一遍' }
    ]},

  { cat: 'reality', q: '深夜的外卖要等四十分钟，你已经饿到看什么都香。你——',
    opts: [
      { t: '下单，等着', tags: ['midnight', 'stubborn', 'hot'], phrase: '你下了单，等着' },
      { t: '翻出冰箱里的剩菜', tags: ['midnight', 'messy', 'cheap'], phrase: '你翻出了冰箱里的剩菜' },
      { t: '喝口水睡了', tags: ['midnight', 'tired', 'alone'], phrase: '你喝了口水睡了' }
    ]},

  { cat: 'reality', q: '食堂的汤是免费的，但今天的汤看起来像水。你——',
    opts: [
      { t: '还是打了一碗', tags: ['canteen', 'cheap', 'hot'], phrase: '你还是打了一碗' },
      { t: '跳过，只打菜', tags: ['canteen', 'stubborn', 'gentle'], phrase: '你跳过了，只打菜' },
      { t: '打两碗，配着饭吃', tags: ['canteen', 'wild', 'carb'], phrase: '你打了两碗，配着饭吃' }
    ]},

  { cat: 'reality', q: '朋友点了一桌子菜，最后剩下一半。他说「打包吧」。你——',
    opts: [
      { t: '说「我来提」', tags: ['share', 'gentle', 'cheap'], phrase: '你说「我来提」' },
      { t: '说「别浪费」，先夹一筷子', tags: ['share', 'lively', 'cheap'], phrase: '你说「别浪费」，又夹了一筷子' },
      { t: '假装没听见', tags: ['share', 'shy', 'fancy'], phrase: '你假装没听见' }
    ]},

  { cat: 'reality', q: '你在便利店站着吃完了一个饭团，店员看了你一眼。你——',
    opts: [
      { t: '把包装折好再扔', tags: ['quick', 'gentle', 'cheap'], phrase: '你把包装折好再扔' },
      { t: '又买了一个', tags: ['quick', 'lively', 'carb'], phrase: '你又买了一个' },
      { t: '加快速度，赶紧走', tags: ['quick', 'shy', 'alone'], phrase: '你加快速度，赶紧走' }
    ]},

  { cat: 'reality', q: '公司团建，所有人都举起了酒杯，而你想回家。你——',
    opts: [
      { t: '举杯，喝一口就放下', tags: ['office', 'gentle', 'shy'], phrase: '你举杯，喝一口就放下' },
      { t: '找个借口先走', tags: ['office', 'brave', 'alone'], phrase: '你找了个借口先走' },
      { t: '坐下来，喝到最后', tags: ['office', 'wild', 'lively'], phrase: '你坐下来，喝到了最后' }
    ]},

  { cat: 'reality', q: '你在食堂遇到领导，他端着盘子站在你旁边。你——',
    opts: [
      { t: '打个招呼，赶紧找座位', tags: ['canteen', 'office', 'shy'], phrase: '你打了个招呼，赶紧找座位' },
      { t: '问「一起吃吗」', tags: ['canteen', 'office', 'brave'], phrase: '你问「一起吃吗」' },
      { t: '假装在看手机', tags: ['canteen', 'office', 'shy'], phrase: '你假装在看手机' }
    ]},

  { cat: 'reality', q: '你在国外点了一份「招牌」，端上来是凉的。你——',
    opts: [
      { t: '入乡随俗，吃了', tags: ['abroad', 'brave', 'cold'], phrase: '你入乡随俗，吃了' },
      { t: '问能不能加热', tags: ['abroad', 'brave', 'hot'], phrase: '你问能不能加热' },
      { t: '拍了张照，慢慢吃', tags: ['abroad', 'gentle', 'alone'], phrase: '你拍了张照，慢慢吃' }
    ]},

  { cat: 'reality', q: '凌晨两点，你刷到一个吃播，声音开得很小。你——',
    opts: [
      { t: '看完再睡', tags: ['midnight', 'stubborn', 'hot'], phrase: '你看完再睡' },
      { t: '划走，怕自己撑不住', tags: ['midnight', 'brave', 'tired'], phrase: '你划走了，怕自己撑不住' },
      { t: '越看越饿，起来找吃的', tags: ['midnight', 'wild', 'hot'], phrase: '你越看越饿，起来找吃的' }
    ]},

  { cat: 'reality', q: '你去朋友家吃饭，他妈妈一直给你夹菜。你——',
    opts: [
      { t: '全都吃了，撑着也吃', tags: ['home', 'gentle', 'share'], phrase: '你全吃了，撑着也吃' },
      { t: '说「真的吃不下了」', tags: ['home', 'brave', 'gentle'], phrase: '你说「真的吃不下了」' },
      { t: '偷偷夹给他', tags: ['home', 'wild', 'share'], phrase: '你偷偷夹给了他' }
    ]},

  { cat: 'reality', q: '你的工位上有一盒别人放的零食，没人说是谁的。你——',
    opts: [
      { t: '不问，吃一个', tags: ['office', 'wild', 'cheap'], phrase: '你不问，吃了一个' },
      { t: '在群里问一句', tags: ['office', 'gentle', 'brave'], phrase: '你在群里问了一句' },
      { t: '放着，等它消失', tags: ['office', 'shy', 'stubborn'], phrase: '你放着，等它消失' }
    ]},

  { cat: 'reality', q: '地铁上有人在你旁边吃韭菜盒子，整节车厢都是那个味。你——',
    opts: [
      { t: '戴起耳机，屏住呼吸', tags: ['shy', 'tired'], phrase: '你戴起耳机，屏住呼吸' },
      { t: '换一个车厢', tags: ['brave', 'quick'], phrase: '你换了一个车厢' },
      { t: '盯着他，希望他能感觉到', tags: ['stubborn', 'shy'], phrase: '你盯着他，希望他能感觉到' }
    ]},

  { cat: 'reality', q: '你煮面的时候接了个电话，回来汤已经烧干了。你——',
    opts: [
      { t: '加点水，继续', tags: ['home', 'messy', 'carb'], phrase: '你加了点水，继续' },
      { t: '倒了重煮', tags: ['home', 'stubborn', 'carb'], phrase: '你倒了重新煮' },
      { t: '就这么吃，糊的也香', tags: ['home', 'wild', 'carb'], phrase: '你就这么吃，糊的也香' }
    ]},

  { cat: 'reality', q: '你和同事一起点外卖，凑满减差了六块钱。你——',
    opts: [
      { t: '加一份小菜，自己吃', tags: ['office', 'cheap', 'lively'], phrase: '你加了一份小菜，自己吃' },
      { t: '问谁要加个饮料', tags: ['office', 'share', 'gentle'], phrase: '你问谁要加个饮料' },
      { t: '不凑了，直接下单', tags: ['office', 'brave', 'quick'], phrase: '你不凑了，直接下单' }
    ]},

  { cat: 'reality', q: '你妈给你寄了一箱老家的东西，快递费比东西贵。你——',
    opts: [
      { t: '说「下次别寄了」', tags: ['home', 'gentle', 'cheap'], phrase: '你说「下次别寄了」' },
      { t: '说「收到了，特别好吃」', tags: ['home', 'gentle', 'shy'], phrase: '你说「收到了，特别好吃」' },
      { t: '默默吃完，又让她寄一次', tags: ['home', 'stubborn', 'lively'], phrase: '你默默吃完，又让她寄了一次' }
    ]},

  { cat: 'reality', q: '食堂的自助区写着「请勿外带」，你还是拿了两个馒头。你——',
    opts: [
      { t: '大大方方装进包里', tags: ['canteen', 'wild', 'cheap'], phrase: '你大大方方装进了包里' },
      { t: '放回去一个', tags: ['canteen', 'gentle', 'shy'], phrase: '你放回去一个' },
      { t: '站在那儿吃完了', tags: ['canteen', 'stubborn', 'carb'], phrase: '你站在那儿吃完了' }
    ]},

  { cat: 'reality', q: '在国外，有人问你「你们真的吃狗肉吗」。你——',
    opts: [
      { t: '认真解释十分钟', tags: ['abroad', 'brave', 'gentle'], phrase: '你认真解释了十分钟' },
      { t: '笑一下，说「不」', tags: ['abroad', 'shy', 'quick'], phrase: '你笑了一下，说「不」' },
      { t: '反问「你们真的天天吃汉堡吗」', tags: ['abroad', 'wild', 'lively'], phrase: '你反问「你们真的天天吃汉堡吗」' }
    ]},

  { cat: 'reality', q: '你发现自己一周点了五次同一家店。你——',
    opts: [
      { t: '继续点，稳定就好', tags: ['stubborn', 'cheap', 'home'], phrase: '你继续点，稳定就好' },
      { t: '强逼自己换一家', tags: ['brave', 'quick'], phrase: '你强逼自己换了一家' },
      { t: '把这家列入「以后少吃」', tags: ['gentle', 'tired'], phrase: '你把这家列进了「以后少吃」' }
    ]},

  { cat: 'reality', q: '深夜你听见邻居在炒菜，油锅的声音清清楚楚。你——',
    opts: [
      { t: '躺着听，越听越饿', tags: ['midnight', 'alone', 'hot'], phrase: '你躺着听，越听越饿' },
      { t: '起来给自己弄点', tags: ['midnight', 'home', 'hot'], phrase: '你起来给自己弄了点' },
      { t: '把被子蒙在头上', tags: ['midnight', 'tired', 'stubborn'], phrase: '你把被子蒙在了头上' }
    ]},

  { cat: 'reality', q: '公司楼下新开了一家店，排队要四十分钟。你——',
    opts: [
      { t: '排了，就为尝一次', tags: ['office', 'brave', 'fancy'], phrase: '你排了，就为尝一次' },
      { t: '等人少了再去', tags: ['office', 'gentle', 'stubborn'], phrase: '你说等人少了再去' },
      { t: '点了外卖送上来', tags: ['office', 'quick', 'cheap'], phrase: '你点了外卖送上来' }
    ]},

  { cat: 'reality', q: '朋友说「这家我熟，我来点」，然后点了你不吃的香菜。你——',
    opts: [
      { t: '一根一根挑出来', tags: ['share', 'stubborn', 'gentle'], phrase: '你一根一根挑出来' },
      { t: '说「我不吃香菜」', tags: ['share', 'brave', 'quick'], phrase: '你说「我不吃香菜」' },
      { t: '闭着眼吃下去', tags: ['share', 'wild', 'brave'], phrase: '你闭着眼吃了下去' }
    ]},

  { cat: 'reality', q: '你出差到一个陌生城市，晚上一个人在酒店。你——',
    opts: [
      { t: '点外卖，不出门', tags: ['alone', 'night', 'cheap'], phrase: '你点了外卖，不出门' },
      { t: '下楼找当地人多的店', tags: ['alone', 'brave', 'street'], phrase: '你下楼找了家当地人多的店' },
      { t: '在便利店买点就算了', tags: ['alone', 'quick', 'cheap'], phrase: '你在便利店买了点就算了' }
    ]},

  { cat: 'reality', q: '你把最后一口留给了别人，他一口吃掉了。你——',
    opts: [
      { t: '心里疼了一下，但没说', tags: ['share', 'gentle', 'shy'], phrase: '你心里疼了一下，但没说' },
      { t: '说「那是我的」', tags: ['share', 'brave', 'wild'], phrase: '你说「那是我的」' },
      { t: '笑了一下，又点了一份', tags: ['share', 'lively', 'fancy'], phrase: '你笑了一下，又点了一份' }
    ]},

  { cat: 'reality', q: '你的食堂饭卡只剩三块钱。你——',
    opts: [
      { t: '买两个馒头，够了', tags: ['canteen', 'cheap', 'carb'], phrase: '你买了两个馒头，够了' },
      { t: '问同事借一下', tags: ['canteen', 'office', 'brave'], phrase: '你问同事借了一下' },
      { t: '不吃了，下午再说', tags: ['canteen', 'tired', 'stubborn'], phrase: '你说不吃了，下午再说' }
    ]},

  { cat: 'reality', q: '你在国外第一次自己做饭，油烟触发了火警。你——',
    opts: [
      { t: '开窗扇风，假装没事', tags: ['abroad', 'wild', 'messy'], phrase: '你开窗扇风，假装没事' },
      { t: '跑到楼下等它停', tags: ['abroad', 'shy', 'quick'], phrase: '你跑到楼下等它停' },
      { t: '给房东发消息道歉', tags: ['abroad', 'gentle', 'brave'], phrase: '你给房东发消息道歉' }
    ]},

  { cat: 'reality', q: '你答应了自己「今天不吃夜宵」，现在十一点半。你——',
    opts: [
      { t: '喝一大杯水，上床', tags: ['midnight', 'stubborn', 'brave'], phrase: '你喝了一大杯水，上床' },
      { t: '吃了，明天再说', tags: ['midnight', 'wild', 'hot'], phrase: '你吃了，明天再说' },
      { t: '吃一半，留一半', tags: ['midnight', 'messy', 'hot'], phrase: '你吃了一半，留了一半' }
    ]},

  { cat: 'reality', q: '同事把他的饭分了一半给你，说是「点多了」。你——',
    opts: [
      { t: '收下，说下次我请', tags: ['office', 'gentle', 'share'], phrase: '你收下，说下次你请' },
      { t: '说不用，我自己有', tags: ['office', 'stubborn', 'shy'], phrase: '你说不用，自己有' },
      { t: '收下，第二天带了一份还他', tags: ['office', 'gentle', 'home'], phrase: '你收下，第二天带了一份还他' }
    ]},

  { cat: 'reality', q: '食堂的菜太咸，你已经喝了两碗汤。你——',
    opts: [
      { t: '再喝一碗', tags: ['canteen', 'hot', 'messy'], phrase: '你又喝了一碗' },
      { t: '剩下不吃了', tags: ['canteen', 'brave', 'stubborn'], phrase: '你剩下不吃了' },
      { t: '拌点饭压一压', tags: ['canteen', 'carb', 'cheap'], phrase: '你拌了点饭压一压' }
    ]},

  { cat: 'reality', q: '朋友聚会结束，大家在门口站着，谁也不想先说走。你——',
    opts: [
      { t: '说「那我先走了」', tags: ['share', 'brave', 'quick'], phrase: '你说「那我先走了」' },
      { t: '再站二十分钟', tags: ['share', 'gentle', 'tired'], phrase: '你又站了二十分钟' },
      { t: '提议「再去喝一杯」', tags: ['share', 'lively', 'wild'], phrase: '你提议「再去喝一杯」' }
    ]},

  { cat: 'reality', q: '你打开冰箱，里面只有一瓶酱油和半个洋葱。你——',
    opts: [
      { t: '关上门，点外卖', tags: ['home', 'quick', 'cheap'], phrase: '你关上门，点了外卖' },
      { t: '把洋葱炒了', tags: ['home', 'veg', 'stubborn'], phrase: '你把洋葱炒了' },
      { t: '又打开一次，希望有变化', tags: ['home', 'messy', 'wild'], phrase: '你又打开了一次，希望有变化' }
    ]},

  { cat: 'reality', q: '你在国外超市看到一包标着「亚洲风味」的零食。你——',
    opts: [
      { t: '买下来，试试有多不像', tags: ['abroad', 'lively', 'brave'], phrase: '你买下来，试试有多不像' },
      { t: '看一眼，放回去', tags: ['abroad', 'stubborn', 'cheap'], phrase: '你看了一眼，放回去' },
      { t: '拍照发给朋友吐槽', tags: ['abroad', 'lively', 'share'], phrase: '你拍照发给朋友吐槽' }
    ]},

  { cat: 'reality', q: '你已经连续三天吃同一家，老板开始记住你了。你——',
    opts: [
      { t: '跟老板聊起来', tags: ['street', 'lively', 'brave'], phrase: '你跟老板聊了起来' },
      { t: '换一家，别被记住', tags: ['shy', 'quick'], phrase: '你换了一家，别被记住' },
      { t: '继续，反正省事', tags: ['stubborn', 'cheap', 'home'], phrase: '你继续，反正省事' }
    ]},

  { cat: 'reality', q: '会议室里只剩你和一份没人认领的下午茶。你——',
    opts: [
      { t: '拿一份，反正要扔', tags: ['office', 'wild', 'cheap'], phrase: '你拿了一份，反正要扔' },
      { t: '在群里问是谁的', tags: ['office', 'gentle', 'brave'], phrase: '你在群里问是谁的' },
      { t: '等十分钟，再拿', tags: ['office', 'shy', 'stubborn'], phrase: '你等了十分钟才拿' }
    ]},

  { cat: 'reality', q: '你在食堂打了一荤两素，坐下发现荤菜只有三块。你——',
    opts: [
      { t: '数了一遍，确认是三块', tags: ['canteen', 'stubborn', 'meat'], phrase: '你数了一遍，确认是三块' },
      { t: '回去再要一勺汤浇上', tags: ['canteen', 'cheap', 'hot'], phrase: '你回去要了一勺汤浇上' },
      { t: '算了，反正也不饿', tags: ['canteen', 'gentle', 'tired'], phrase: '你说算了，反正也不饿' }
    ]},

  { cat: 'reality', q: '你和朋友约好七点，现在七点四十，他还在路上。你——',
    opts: [
      { t: '先点了一份自己吃', tags: ['share', 'brave', 'hot'], phrase: '你先点了一份自己吃' },
      { t: '继续等，菜都没点', tags: ['share', 'gentle', 'stubborn'], phrase: '你继续等，菜都没点' },
      { t: '点了满桌，他来了正好', tags: ['share', 'lively', 'fancy'], phrase: '你点了满桌，他来了正好' }
    ]},

  { cat: 'reality', q: '你发现公司茶水间的咖啡机被人按坏了。你——',
    opts: [
      { t: '自己修一下', tags: ['office', 'brave', 'stubborn'], phrase: '你自己修了一下' },
      { t: '贴张纸条提醒', tags: ['office', 'gentle', 'shy'], phrase: '你贴了张纸条提醒' },
      { t: '下楼买一杯', tags: ['office', 'quick', 'cheap'], phrase: '你下楼买了一杯' }
    ]},

  { cat: 'reality', q: '深夜的外卖小哥打电话说「不好意思，洒了一点」。你——',
    opts: [
      { t: '说没事，能吃就行', tags: ['midnight', 'gentle', 'cheap'], phrase: '你说没事，能吃就行' },
      { t: '让他重新送一份', tags: ['midnight', 'brave', 'stubborn'], phrase: '你让他重新送一份' },
      { t: '下楼接一下，帮他省点时间', tags: ['midnight', 'gentle', 'brave'], phrase: '你下楼接了一下' }
    ]},

  { cat: 'reality', q: '你在国外参加一次家庭聚餐，主人一直往你盘子里添。你——',
    opts: [
      { t: '吃到撑，表示尊重', tags: ['abroad', 'gentle', 'share'], phrase: '你吃到撑，表示尊重' },
      { t: '说「太多了」，但没停', tags: ['abroad', 'shy', 'share'], phrase: '你说「太多了」，但没停' },
      { t: '直接说饱了', tags: ['abroad', 'brave', 'quick'], phrase: '你直接说饱了' }
    ]},

  { cat: 'reality', q: '你点的外卖备注「多放辣」，结果一点都不辣。你——',
    opts: [
      { t: '自己加了两勺辣酱', tags: ['spicy', 'stubborn', 'hot'], phrase: '你自己加了两勺辣酱' },
      { t: '给了个差评', tags: ['spicy', 'brave', 'wild'], phrase: '你给了个差评' },
      { t: '吃了，下次再备注', tags: ['spicy', 'gentle', 'tired'], phrase: '你吃了，下次再备注' }
    ]},

  { cat: 'reality', q: '朋友问你「这家好吃吗」，其实你觉得一般。你——',
    opts: [
      { t: '说「还行」', tags: ['share', 'gentle', 'shy'], phrase: '你说「还行」' },
      { t: '说「我觉得一般」', tags: ['share', 'brave', 'stubborn'], phrase: '你说「我觉得一般」' },
      { t: '说「你尝尝就知道了」', tags: ['share', 'lively', 'quick'], phrase: '你说「你尝尝就知道了」' }
    ]},

  { cat: 'reality', q: '你加班到十点，公司只剩你一个人。你——',
    opts: [
      { t: '点一份热的，吃完再走', tags: ['office', 'night', 'hot'], phrase: '你点了一份热的，吃完再走' },
      { t: '关灯就走，回家再说', tags: ['office', 'tired', 'quick'], phrase: '你关灯就走' },
      { t: '在工位上趴一会儿', tags: ['office', 'tired', 'alone'], phrase: '你在工位上趴了一会儿' }
    ]},

  { cat: 'reality', q: '食堂阿姨问你「要哪个」，后面还有十个人。你——',
    opts: [
      { t: '随便指一个', tags: ['canteen', 'quick', 'wild'], phrase: '你随便指了一个' },
      { t: '快速扫一眼，挑最熟的', tags: ['canteen', 'quick', 'stubborn'], phrase: '你快速扫了一眼，挑了最熟的' },
      { t: '说「都要」', tags: ['canteen', 'lively', 'messy'], phrase: '你说「都要」' }
    ]},

  { cat: 'reality', q: '你在国外收到家里寄的辣酱，快递箱被压扁了。你——',
    opts: [
      { t: '先检查瓶有没有破', tags: ['abroad', 'home', 'stubborn'], phrase: '你先检查瓶有没有破' },
      { t: '拍照发群里报平安', tags: ['abroad', 'home', 'lively'], phrase: '你拍照发群里报平安' },
      { t: '当场拧开尝一口', tags: ['abroad', 'home', 'wild'], phrase: '你当场拧开尝了一口' }
    ]},

  { cat: 'reality', q: '你和一个不太熟的人拼桌，他一直在跟你说话。你——',
    opts: [
      { t: '一边吃一边接话', tags: ['lively', 'brave', 'share'], phrase: '你一边吃一边接话' },
      { t: '点头，但不接', tags: ['shy', 'gentle'], phrase: '你点头，但不接' },
      { t: '吃完赶紧走', tags: ['shy', 'quick'], phrase: '你吃完赶紧走' }
    ]},

  { cat: 'reality', q: '你发现楼下那家小店明天就要关了。你——',
    opts: [
      { t: '今天再去吃一次', tags: ['street', 'gentle', 'home'], phrase: '你今天再去吃了一次' },
      { t: '叫上朋友一起去', tags: ['street', 'share', 'lively'], phrase: '你叫上朋友一起去了' },
      { t: '算了，反正也就那样', tags: ['street', 'stubborn', 'tired'], phrase: '你说算了，反正也就那样' }
    ]},

  { cat: 'reality', q: '你热饭的时候，微波炉里前一人的饭洒了。你——',
    opts: [
      { t: '擦干净再用', tags: ['office', 'gentle', 'clean'], phrase: '你擦干净再用' },
      { t: '换一台', tags: ['office', 'quick', 'shy'], phrase: '你换了一台' },
      { t: '直接用，反正隔着盒子', tags: ['office', 'wild', 'messy'], phrase: '你直接用了，反正隔着盒子' }
    ]},

  { cat: 'reality', q: '你饿到胃疼，但手边只有一包过期的饼干。你——',
    opts: [
      { t: '检查一下日期，还是吃了', tags: ['cheap', 'wild', 'stubborn'], phrase: '你检查了日期，还是吃了' },
      { t: '扔掉，出去买', tags: ['brave', 'quick'], phrase: '你扔掉，出去买' },
      { t: '先喝点热水顶一下', tags: ['tired', 'gentle', 'hot'], phrase: '你先喝了点热水顶一下' }
    ]},

  { cat: 'reality', q: '你在国外被人夸「你英语真好」。你——',
    opts: [
      { t: '说「谢谢，还在学」', tags: ['abroad', 'gentle', 'shy'], phrase: '你说「谢谢，还在学」' },
      { t: '顺势聊下去', tags: ['abroad', 'lively', 'brave'], phrase: '你顺势聊了下去' },
      { t: '心里想「那你听听我点菜」', tags: ['abroad', 'wild', 'stubborn'], phrase: '你心里想「那你听听我点菜」' }
    ]},

  { cat: 'reality', q: '你一个人吃饭，隔壁桌一直在看你。你——',
    opts: [
      { t: '吃得更慢，装作很享受', tags: ['alone', 'brave', 'fancy'], phrase: '你吃得更慢，装作很享受' },
      { t: '加快速度吃完', tags: ['alone', 'shy', 'quick'], phrase: '你加快速度吃完' },
      { t: '看回去', tags: ['alone', 'wild', 'brave'], phrase: '你看回去了' }
    ]},

  { cat: 'reality', q: '深夜你决定煮一碗面，水开了才发现没有面。你——',
    opts: [
      { t: '煮个蛋，也算吃了', tags: ['midnight', 'home', 'cheap'], phrase: '你煮了个蛋，也算吃了' },
      { t: '穿衣服下楼买', tags: ['midnight', 'brave', 'quick'], phrase: '你穿衣服下楼买' },
      { t: '关火，喝水睡觉', tags: ['midnight', 'tired', 'alone'], phrase: '你关火，喝水睡觉' }
    ]},

  { cat: 'reality', q: '你的同事每天中午都问你「吃什么」，从来不自己决定。你——',
    opts: [
      { t: '每天帮他决定', tags: ['office', 'gentle', 'stubborn'], phrase: '你每天帮他决定' },
      { t: '说「你自己想」', tags: ['office', 'brave', 'quick'], phrase: '你说「你自己想」' },
      { t: '拉一个群投票', tags: ['office', 'lively', 'share'], phrase: '你拉了一个群投票' }
    ]},

  { cat: 'reality', q: '你在食堂排到了最后一个鸡腿。你——',
    opts: [
      { t: '拿了，走得很快', tags: ['canteen', 'quick', 'meat'], phrase: '你拿了，走得很快' },
      { t: '问后面的人要不要', tags: ['canteen', 'gentle', 'share'], phrase: '你问了后面的人要不要' },
      { t: '假装犹豫一下再拿', tags: ['canteen', 'shy', 'meat'], phrase: '你假装犹豫了一下，再拿' }
    ]},

  { cat: 'reality', q: '你已经躺下了，朋友发来一张烧烤的照片。你——',
    opts: [
      { t: '回一个「过分了」', tags: ['midnight', 'share', 'lively'], phrase: '你回了一个「过分了」' },
      { t: '问他「在哪」', tags: ['midnight', 'wild', 'street'], phrase: '你问他「在哪」' },
      { t: '关掉手机', tags: ['midnight', 'brave', 'stubborn'], phrase: '你关掉了手机' }
    ]},

  { cat: 'reality', q: '你在国外第一次点外卖，发现没有「准时」这回事。你——',
    opts: [
      { t: '等，等到天荒地老', tags: ['abroad', 'stubborn', 'tired'], phrase: '你等，等到天荒地老' },
      { t: '自己下楼买', tags: ['abroad', 'quick', 'brave'], phrase: '你自己下楼买' },
      { t: '先吃点别的垫垫', tags: ['abroad', 'cheap', 'quick'], phrase: '你先吃了点别的垫垫' }
    ]},

  { cat: 'reality', q: '你今天什么都不想决定，包括吃什么。你——',
    opts: [
      { t: '闭眼点一个', tags: ['wild', 'quick', 'brave'], phrase: '你闭眼点了一个' },
      { t: '让人替你决定', tags: ['gentle', 'share', 'shy'], phrase: '你让人替你决定' },
      { t: '不吃，等饿到受不了', tags: ['tired', 'stubborn', 'alone'], phrase: '你不吃，等饿到受不了' }
    ]},

  { cat: 'reality', q: '你在公司冰箱里的酸奶不见了，你的名字还在上面。你——',
    opts: [
      { t: '在群里发一句', tags: ['office', 'brave', 'stubborn'], phrase: '你在群里发了一句' },
      { t: '算了，再买一瓶', tags: ['office', 'gentle', 'cheap'], phrase: '你说算了，再买一瓶' },
      { t: '以后不放冰箱了', tags: ['office', 'stubborn', 'alone'], phrase: '你以后不放冰箱了' }
    ]},

  { cat: 'reality', q: '朋友说「随便点，我什么都吃」，然后把你点的每一样都否了。你——',
    opts: [
      { t: '一个个念，直到他点头', tags: ['share', 'stubborn', 'tired'], phrase: '你一个个念，直到他点头' },
      { t: '把菜单推给他', tags: ['share', 'brave', 'quick'], phrase: '你把菜单推给他' },
      { t: '自己点自己的', tags: ['share', 'wild', 'brave'], phrase: '你自己点自己的' }
    ]},

  { cat: 'reality', q: '你在食堂看见有人把餐盘留在了桌上就走了。你——',
    opts: [
      { t: '顺手收了', tags: ['canteen', 'gentle', 'clean'], phrase: '你顺手收了' },
      { t: '看着，心里不舒服', tags: ['canteen', 'stubborn', 'shy'], phrase: '你看着，心里不舒服' },
      { t: '叫住他', tags: ['canteen', 'brave', 'wild'], phrase: '你叫住了他' }
    ]},

  { cat: 'reality', q: '你的外卖备注写了一百字，结果还是错的。你——',
    opts: [
      { t: '吃，不折腾了', tags: ['gentle', 'tired', 'cheap'], phrase: '你吃了，不折腾了' },
      { t: '申请退款', tags: ['brave', 'stubborn', 'quick'], phrase: '你申请了退款' },
      { t: '写个更长的备注，下次', tags: ['stubborn', 'wild', 'messy'], phrase: '你写了个更长的备注' }
    ]},

  { cat: 'reality', q: '你在国外想家，打开外卖软件搜了半小时中餐。你——',
    opts: [
      { t: '点最像家里那道菜的', tags: ['abroad', 'home', 'gentle'], phrase: '你点了最像家里那道菜的' },
      { t: '关了，自己煮', tags: ['abroad', 'home', 'stubborn'], phrase: '你关了，自己煮' },
      { t: '看着图片看到饱', tags: ['abroad', 'alone', 'shy'], phrase: '你看着图片看到饱' }
    ]},

  { cat: 'reality', q: '你今天走了一万八千步，回到住处只想躺下。你——',
    opts: [
      { t: '点外卖，不动了', tags: ['tired', 'quick', 'cheap'], phrase: '你点了外卖，不动了' },
      { t: '煮点简单的', tags: ['tired', 'home', 'carb'], phrase: '你煮了点简单的' },
      { t: '先洗个澡再说', tags: ['tired', 'gentle', 'alone'], phrase: '你先洗了个澡' }
    ]},

  { cat: 'reality', q: '一天结束，你回想今天吃了什么，居然想不起来。你——',
    opts: [
      { t: '觉得有点可惜', tags: ['gentle', 'tired'], phrase: '你觉得有点可惜' },
      { t: '决定明天好好吃一顿', tags: ['brave', 'fancy', 'hot'], phrase: '你决定明天好好吃一顿' },
      { t: '无所谓，反正吃了', tags: ['tired', 'cheap', 'stubborn'], phrase: '你觉得无所谓，反正吃了' }
    ]},

  { cat: 'reality', q: '你在国外被人邀请去家里吃饭，到了才发现只有一道菜。你——',
    opts: [
      { t: '认真吃完，说很好吃', tags: ['abroad', 'gentle', 'share'], phrase: '你认真吃完，说很好吃' },
      { t: '心里有点空，但没说', tags: ['abroad', 'shy', 'gentle'], phrase: '你心里有点空，但没说' },
      { t: '夸得很具体，主人很高兴', tags: ['abroad', 'lively', 'brave'], phrase: '你夸得很具体，主人很高兴' }
    ]},

  { cat: 'reality', q: '你排了二十分钟队，轮到你时刚好卖完。你——',
    opts: [
      { t: '站了两秒，走了', tags: ['tired', 'quick'], phrase: '你站了两秒，走了' },
      { t: '问「明天几点开始卖」', tags: ['stubborn', 'brave'], phrase: '你问「明天几点开始卖」' },
      { t: '在旁边买点别的', tags: ['cheap', 'quick'], phrase: '你在旁边买点别的' }
    ]},

  { cat: 'reality', q: '你点的汤洒了一半在袋子里。你——',
    opts: [
      { t: '把袋子里的倒回碗里', tags: ['wild', 'messy', 'soup'], phrase: '你把袋子里的倒回碗里' },
      { t: '拍照找客服', tags: ['brave', 'stubborn'], phrase: '你拍照找客服' },
      { t: '就这么吃，能怎样', tags: ['tired', 'cheap', 'messy'], phrase: '你就这么吃，能怎样' }
    ]},

  { cat: 'reality', q: '你同事带了自己做的菜，分了你一点。味道一般。你——',
    opts: [
      { t: '说「你手艺真好」', tags: ['office', 'gentle', 'shy'], phrase: '你说「你手艺真好」' },
      { t: '说「有点咸」，然后吃完', tags: ['office', 'brave', 'gentle'], phrase: '你说「有点咸」，然后吃完' },
      { t: '问「怎么做的」', tags: ['office', 'lively', 'gentle'], phrase: '你问「怎么做的」' }
    ]},

  { cat: 'reality', q: '食堂只剩最后一份饭，你和另一个人同时伸手。你——',
    opts: [
      { t: '让给他', tags: ['canteen', 'gentle'], phrase: '你让给了他' },
      { t: '先拿到手再说', tags: ['canteen', 'quick', 'wild'], phrase: '你先拿到手再说' },
      { t: '问「要不分一半」', tags: ['canteen', 'share', 'lively'], phrase: '你问「要不分一半」' }
    ]},

  { cat: 'reality', q: '你在国外待久了，开始觉得当地菜也挺好吃。你——',
    opts: [
      { t: '有点愧疚', tags: ['abroad', 'home', 'shy'], phrase: '你有点愧疚' },
      { t: '挺高兴，算是融进去了', tags: ['abroad', 'brave', 'lively'], phrase: '你挺高兴，算是融进去了' },
      { t: '赶紧去吃一顿中餐压压惊', tags: ['abroad', 'home', 'lively'], phrase: '你赶紧去吃一顿中餐压压惊' }
    ]},

  { cat: 'reality', q: '深夜你想吃的那家已经打烊了。你——',
    opts: [
      { t: '看看还有哪家开着', tags: ['midnight', 'stubborn', 'quick'], phrase: '你看看还有哪家开着' },
      { t: '泡个面算了', tags: ['midnight', 'carb', 'cheap'], phrase: '你泡了个面算了' },
      { t: '喝水，睡了', tags: ['midnight', 'tired', 'brave'], phrase: '你喝了水，睡了' }
    ]},

  { cat: 'reality', q: '你朋友说「我认识一家特别好吃的」，走了二十分钟还没到。你——',
    opts: [
      { t: '问「还有多远」', tags: ['share', 'quick', 'brave'], phrase: '你问「还有多远」' },
      { t: '跟着走，不说了', tags: ['share', 'gentle', 'tired'], phrase: '你跟着走，不说了' },
      { t: '说「随便找一家吧」', tags: ['share', 'brave', 'quick'], phrase: '你说「随便找一家吧」' }
    ]}
,

  { cat: 'reality', q: '你发现自己常点的那家换了老板，味道变了。你——',
    opts: [
      { t: '还是点，念旧', tags: ['stubborn', 'home', 'gentle'], phrase: '你还是点，念旧' },
      { t: '换一家，别破坏记忆', tags: ['brave', 'quick'], phrase: '你换了一家，别破坏记忆' },
      { t: '去店里问问老板去哪了', tags: ['lively', 'brave', 'street'], phrase: '你去店里问老板去哪了' }
    ]}
];

/* ===========================================================
   期待题 100 道
   -----------------------------------------------------------
   问的是「你希望」，答案往往比现实题更诚实一点。
   =========================================================== */

const Q_HOPE = [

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

  { cat: 'hope', q: '你希望午休的那四十分钟是——',
    opts: [
      { t: '安安静静一个人的', tags: ['office', 'alone', 'gentle'], phrase: '你希望午休是安安静静一个人的' },
      { t: '和同事聊到笑出来的', tags: ['office', 'lively', 'share'], phrase: '你希望午休聊到笑出来' },
      { t: '能真的睡着的', tags: ['office', 'tired', 'home'], phrase: '你希望午休能真的睡着' }
    ]},

  { cat: 'hope', q: '你最希望公司附近有什么——',
    opts: [
      { t: '一家便宜又干净的小馆', tags: ['office', 'cheap', 'street'], phrase: '你希望有一家便宜又干净的小馆' },
      { t: '一家能坐很久的咖啡店', tags: ['office', 'fancy', 'alone'], phrase: '你希望有一家能坐很久的咖啡店' },
      { t: '一个不用排队的食堂', tags: ['office', 'canteen', 'quick'], phrase: '你希望有一个不用排队的食堂' }
    ]},

  { cat: 'hope', q: '你希望食堂的阿姨记住你吗——',
    opts: [
      { t: '希望，最好多给一勺', tags: ['canteen', 'lively', 'meat'], phrase: '你希望她记住你，最好多给一勺' },
      { t: '不希望，别认出我', tags: ['canteen', 'shy', 'alone'], phrase: '你不希望她认出你' },
      { t: '无所谓，反正每天一样', tags: ['canteen', 'tired', 'stubborn'], phrase: '你觉得无所谓，反正每天一样' }
    ]},

  { cat: 'hope', q: '如果食堂只准你选一样菜，永远，你希望是——',
    opts: [
      { t: '一个不会出错的荤菜', tags: ['canteen', 'meat', 'stubborn'], phrase: '你希望是一个不会出错的荤菜' },
      { t: '一个清淡的青菜', tags: ['canteen', 'veg', 'gentle'], phrase: '你希望是一个清淡的青菜' },
      { t: '一个辣的，永远不腻', tags: ['canteen', 'spicy', 'hot'], phrase: '你希望是一个辣的，永远不腻' }
    ]},

  { cat: 'hope', q: '你在国外最想念国内的——',
    opts: [
      { t: '半夜还能点到的东西', tags: ['abroad', 'midnight', 'hot'], phrase: '你想念半夜还能点到的东西' },
      { t: '楼下那家吃了十年的店', tags: ['abroad', 'home', 'street'], phrase: '你想念楼下那家吃了十年的店' },
      { t: '外卖半小时就到', tags: ['abroad', 'quick', 'cheap'], phrase: '你想念外卖半小时就到' }
    ]},

  { cat: 'hope', q: '你希望有一天能在国外吃到——',
    opts: [
      { t: '跟家里一个味道的菜', tags: ['abroad', 'home', 'gentle'], phrase: '你希望能吃到跟家里一个味道的菜' },
      { t: '比当地还正宗的当地菜', tags: ['abroad', 'brave', 'fancy'], phrase: '你希望能吃到比当地还正宗的当地菜' },
      { t: '一顿不用看菜单的饭', tags: ['abroad', 'quick', 'gentle'], phrase: '你希望能吃一顿不用看菜单的饭' }
    ]},

  { cat: 'hope', q: '你希望深夜的自己——',
    opts: [
      { t: '能忍住不吃', tags: ['midnight', 'stubborn', 'brave'], phrase: '你希望自己能忍住不吃' },
      { t: '想吃就吃，不愧疚', tags: ['midnight', 'wild', 'hot'], phrase: '你希望自己想吃就吃，不愧疚' },
      { t: '早就睡着了', tags: ['midnight', 'tired', 'home'], phrase: '你希望自己早就睡着了' }
    ]},

  { cat: 'hope', q: '你希望和朋友吃饭的时候——',
    opts: [
      { t: '有人先开口点菜', tags: ['share', 'quick', 'gentle'], phrase: '你希望有人先开口点菜' },
      { t: '大家都随意，不客气', tags: ['share', 'lively', 'wild'], phrase: '你希望大家都随意，不客气' },
      { t: '吃完各付各的，干脆', tags: ['share', 'brave', 'cheap'], phrase: '你希望吃完各付各的' }
    ]},

  { cat: 'hope', q: '你希望自己的冰箱里永远有——',
    opts: [
      { t: '一样能立刻吃的', tags: ['home', 'quick', 'carb'], phrase: '你希望冰箱里永远有一样能立刻吃的' },
      { t: '一瓶冰的饮料', tags: ['home', 'cold'], phrase: '你希望冰箱里永远有一瓶冰的饮料' },
      { t: '别人送的东西', tags: ['home', 'gentle', 'share'], phrase: '你希望冰箱里永远有别人送的东西' }
    ]},

  { cat: 'hope', q: '你最希望哪一顿饭可以重来一次——',
    opts: [
      { t: '和某个人吃的最后一顿', tags: ['gentle', 'alone', 'home'], phrase: '你想重来和某个人吃的最后一顿' },
      { t: '第一次自己做饭那顿', tags: ['home', 'brave', 'messy'], phrase: '你想重来第一次自己做饭那顿' },
      { t: '一顿什么都没发生的普通晚饭', tags: ['gentle', 'home', 'tired'], phrase: '你想重来一顿什么都没发生的普通晚饭' }
    ]},

  { cat: 'hope', q: '你希望明天早上叫醒你的是——',
    opts: [
      { t: '阳光', tags: ['gentle', 'home'], phrase: '你希望是阳光叫醒你' },
      { t: '香味', tags: ['home', 'hot'], phrase: '你希望是香味叫醒你' },
      { t: '没人，自然醒', tags: ['alone', 'tired'], phrase: '你希望没人叫，自然醒' }
    ]},

  { cat: 'hope', q: '你希望自己吃饭的时候——',
    opts: [
      { t: '不看手机', tags: ['gentle', 'brave'], phrase: '你希望吃饭时不看手机' },
      { t: '有个下饭的视频', tags: ['alone', 'lively'], phrase: '你希望有个下饭的视频' },
      { t: '有人一起吃', tags: ['share', 'gentle'], phrase: '你希望有人一起吃' }
    ]},

  { cat: 'hope', q: '如果可以在公司楼下开一家店，你希望是——',
    opts: [
      { t: '五分钟能吃完的', tags: ['office', 'quick', 'carb'], phrase: '你希望是一家五分钟能吃完的' },
      { t: '能坐着发呆的', tags: ['office', 'alone', 'gentle'], phrase: '你希望是一家能坐着发呆的' },
      { t: '每天都换菜色的', tags: ['office', 'lively', 'brave'], phrase: '你希望是一家每天换菜色的' }
    ]},

  { cat: 'hope', q: '你希望同事中午——',
    opts: [
      { t: '别叫我，我自己吃', tags: ['office', 'alone', 'shy'], phrase: '你希望同事中午别叫你' },
      { t: '叫上我，但别问我吃什么', tags: ['office', 'gentle', 'share'], phrase: '你希望他们叫上你，但别问你吃什么' },
      { t: '一起吃，热闹点', tags: ['office', 'lively', 'share'], phrase: '你希望一起吃，热闹点' }
    ]},

  { cat: 'hope', q: '你最希望食堂的哪一点改掉——',
    opts: [
      { t: '排队太久', tags: ['canteen', 'quick', 'tired'], phrase: '你希望食堂别排那么久' },
      { t: '菜太咸太油', tags: ['canteen', 'light', 'gentle'], phrase: '你希望食堂别那么咸那么油' },
      { t: '分量太少', tags: ['canteen', 'meat', 'cheap'], phrase: '你希望食堂分量多给一点' }
    ]},

  { cat: 'hope', q: '你希望自己在国外——',
    opts: [
      { t: '更敢开口点菜', tags: ['abroad', 'brave', 'lively'], phrase: '你希望自己更敢开口点菜' },
      { t: '更习惯一个人吃', tags: ['abroad', 'alone', 'gentle'], phrase: '你希望自己更习惯一个人吃' },
      { t: '更会做家乡菜', tags: ['abroad', 'home', 'stubborn'], phrase: '你希望自己更会做家乡菜' }
    ]},

  { cat: 'hope', q: '你希望今晚——',
    opts: [
      { t: '十一点前睡着', tags: ['midnight', 'home', 'gentle'], phrase: '你希望今晚十一点前睡着' },
      { t: '有人陪你聊到很晚', tags: ['midnight', 'share', 'gentle'], phrase: '你希望有人陪你聊到很晚' },
      { t: '干脆通宵一次', tags: ['midnight', 'wild', 'brave'], phrase: '你希望干脆通宵一次' }
    ]},

  { cat: 'hope', q: '如果只能记住一种味道，你希望是——',
    opts: [
      { t: '家里厨房的味道', tags: ['home', 'gentle'], phrase: '你希望记住家里厨房的味道' },
      { t: '某条街的烟火味', tags: ['street', 'night', 'lively'], phrase: '你希望记住某条街的烟火味' },
      { t: '一碗热汤的味道', tags: ['hot', 'soup', 'gentle'], phrase: '你希望记住一碗热汤的味道' }
    ]},

  { cat: 'hope', q: '你希望别人请你吃饭的时候——',
    opts: [
      { t: '随便点，别客气', tags: ['share', 'fancy', 'lively'], phrase: '你希望他随便点，别客气' },
      { t: '点贵的', tags: ['share', 'fancy', 'wild'], phrase: '你希望他点贵的' },
      { t: '点我平时舍不得的', tags: ['share', 'fancy', 'shy'], phrase: '你希望他点你平时舍不得的' }
    ]},

  { cat: 'hope', q: '你希望楼下便利店的店员——',
    opts: [
      { t: '认识我，见面点头', tags: ['street', 'lively', 'gentle'], phrase: '你希望他认识你，见面点个头' },
      { t: '什么都别说', tags: ['street', 'shy', 'alone'], phrase: '你希望他什么都别说' },
      { t: '推荐点什么给我', tags: ['street', 'brave', 'lively'], phrase: '你希望他推荐点什么给你' }
    ]},

  { cat: 'hope', q: '你希望这顿饭之后——',
    opts: [
      { t: '有力气继续干活', tags: ['office', 'quick', 'carb'], phrase: '你希望吃完有力气继续干活' },
      { t: '能睡个好觉', tags: ['midnight', 'home', 'gentle'], phrase: '你希望吃完能睡个好觉' },
      { t: '什么也不想', tags: ['alone', 'tired', 'gentle'], phrase: '你希望吃完什么也不想' }
    ]},

  { cat: 'hope', q: '你最希望哪一样东西永远不涨价——',
    opts: [
      { t: '楼下那碗面', tags: ['cheap', 'street', 'carb'], phrase: '你希望楼下那碗面永远不涨价' },
      { t: '便利店的饭团', tags: ['cheap', 'quick', 'carb'], phrase: '你希望便利店的饭团永远不涨价' },
      { t: '外卖的配送费', tags: ['cheap', 'quick'], phrase: '你希望外卖的配送费永远不涨价' }
    ]},

  { cat: 'hope', q: '你希望有人给你留一盏灯，还是留一碗饭——',
    opts: [
      { t: '一盏灯', tags: ['home', 'gentle', 'alone'], phrase: '你希望有人给你留一盏灯' },
      { t: '一碗饭', tags: ['home', 'hot', 'gentle'], phrase: '你希望有人给你留一碗饭' },
      { t: '都不用，我自己来', tags: ['alone', 'brave', 'stubborn'], phrase: '你说都不用，你自己来' }
    ]},

  { cat: 'hope', q: '你希望这个城市的哪一点——',
    opts: [
      { t: '晚上也有地方吃', tags: ['midnight', 'street', 'hot'], phrase: '你希望这个城市晚上也有地方吃' },
      { t: '便宜的地方多一点', tags: ['cheap', 'street'], phrase: '你希望这个城市便宜的地方多一点' },
      { t: '一个人吃不会尴尬', tags: ['alone', 'gentle', 'street'], phrase: '你希望一个人吃不会尴尬' }
    ]},

  { cat: 'hope', q: '如果明天公司食堂换成你最喜欢的菜，你希望——',
    opts: [
      { t: '多给我一勺', tags: ['canteen', 'meat', 'cheap'], phrase: '你希望多给你一勺' },
      { t: '别排队', tags: ['canteen', 'quick', 'tired'], phrase: '你希望别排队' },
      { t: '有人一起吃', tags: ['canteen', 'share', 'lively'], phrase: '你希望有人一起吃' }
    ]},

  { cat: 'hope', q: '你最想在什么时候吃到一顿好的——',
    opts: [
      { t: '累到不行的那天', tags: ['tired', 'hot', 'gentle'], phrase: '你想在累到不行的那天吃一顿好的' },
      { t: '没什么理由的那天', tags: ['lively', 'fancy'], phrase: '你想在没什么理由的那天吃一顿好的' },
      { t: '有人陪着的那天', tags: ['share', 'gentle'], phrase: '你想在有人陪着的那天吃一顿好的' }
    ]},

  { cat: 'hope', q: '你希望自己能对着菜单——',
    opts: [
      { t: '三秒决定', tags: ['quick', 'brave'], phrase: '你希望自己三秒就能决定' },
      { t: '慢慢看，不着急', tags: ['gentle', 'alone'], phrase: '你希望自己慢慢看，不着急' },
      { t: '全都想试一遍', tags: ['lively', 'wild', 'fancy'], phrase: '你希望自己全都想试一遍' }
    ]},

  { cat: 'hope', q: '你希望这周剩下的日子里，有一顿饭是——',
    opts: [
      { t: '别人做的', tags: ['home', 'gentle', 'share'], phrase: '你希望有一顿是别人做的' },
      { t: '自己认真做的', tags: ['home', 'brave', 'stubborn'], phrase: '你希望有一顿是自己认真做的' },
      { t: '在外面吃的', tags: ['street', 'lively'], phrase: '你希望有一顿是在外面吃的' }
    ]},

  { cat: 'hope', q: '如果吃饭能带给你一种超能力，你希望是——',
    opts: [
      { t: '吃完就不困', tags: ['office', 'quick', 'carb'], phrase: '你希望吃完就不困' },
      { t: '吃完就不难过', tags: ['gentle', 'hot'], phrase: '你希望吃完就不难过' },
      { t: '吃完就拥有好心情', tags: ['lively', 'sweet'], phrase: '你希望吃完就拥有好心情' }
    ]},

  { cat: 'hope', q: '你希望深夜的外卖——',
    opts: [
      { t: '再便宜一点', tags: ['midnight', 'cheap'], phrase: '你希望深夜的外卖再便宜一点' },
      { t: '再快一点', tags: ['midnight', 'quick'], phrase: '你希望深夜的外卖再快一点' },
      { t: '别让我看见热量', tags: ['midnight', 'wild', 'hot'], phrase: '你希望别让你看见热量' }
    ]},

  { cat: 'hope', q: '你希望和谁一起吃饭的时候不用装——',
    opts: [
      { t: '家里人', tags: ['home', 'gentle'], phrase: '你和家里人吃饭时不用装' },
      { t: '最熟的那几个朋友', tags: ['share', 'lively'], phrase: '你和最熟的那几个朋友吃饭时不用装' },
      { t: '谁都不用，一个人最好', tags: ['alone', 'gentle'], phrase: '你觉得一个人最好，谁都不用装' }
    ]},

  { cat: 'hope', q: '你希望自己吃饭的样子——',
    opts: [
      { t: '被人看见也不尴尬', tags: ['brave', 'lively'], phrase: '你希望自己吃饭的样子被人看见也不尴尬' },
      { t: '最好没人看见', tags: ['shy', 'alone'], phrase: '你希望自己吃饭的样子最好没人看见' },
      { t: '能吃得香一点', tags: ['hot', 'lively'], phrase: '你希望自己能吃得香一点' }
    ]},

  { cat: 'hope', q: '如果每个中午都有人问你「吃什么」，你希望——',
    opts: [
      { t: '有人替你做决定', tags: ['office', 'gentle', 'quick'], phrase: '你希望有人替你做决定' },
      { t: '有个固定答案', tags: ['office', 'stubborn', 'cheap'], phrase: '你希望有个固定答案' },
      { t: '每天都不一样', tags: ['office', 'lively', 'brave'], phrase: '你希望每天都不一样' }
    ]},

  { cat: 'hope', q: '你希望自己在食堂能——',
    opts: [
      { t: '一眼看出哪个好吃', tags: ['canteen', 'quick', 'brave'], phrase: '你希望一眼看出哪个好吃' },
      { t: '不被后面的人催', tags: ['canteen', 'gentle', 'shy'], phrase: '你希望不被后面的人催' },
      { t: '打到最多的那一勺', tags: ['canteen', 'meat', 'lucky'], phrase: '你希望打到最多的那一勺' }
    ]},

  { cat: 'hope', q: '你在国外最希望听到的一句话是——',
    opts: [
      { t: '「有中餐，很近」', tags: ['abroad', 'home', 'quick'], phrase: '你希望听到「有中餐，很近」' },
      { t: '「我请你」', tags: ['abroad', 'share', 'fancy'], phrase: '你希望听到「我请你」' },
      { t: '「随便点，我熟」', tags: ['abroad', 'brave', 'gentle'], phrase: '你希望听到「随便点，我熟」' }
    ]},

  { cat: 'hope', q: '你希望自己饿的时候——',
    opts: [
      { t: '能忍到饭点', tags: ['stubborn', 'office', 'quick'], phrase: '你希望自己能忍到饭点' },
      { t: '手边正好有吃的', tags: ['home', 'quick', 'lucky'], phrase: '你希望手边正好有吃的' },
      { t: '有人递过来一份', tags: ['share', 'gentle'], phrase: '你希望有人递过来一份' }
    ]},

  { cat: 'hope', q: '你最希望这顿饭是——',
    opts: [
      { t: '热的', tags: ['hot', 'gentle'], phrase: '你希望这顿饭是热的' },
      { t: '快的', tags: ['quick', 'office'], phrase: '你希望这顿饭是快的' },
      { t: '有人一起吃的', tags: ['share', 'gentle'], phrase: '你希望这顿饭是有人一起吃的' }
    ]},

  { cat: 'hope', q: '你希望明天的第一口是——',
    opts: [
      { t: '甜的', tags: ['sweet', 'gentle'], phrase: '你希望明天的第一口是甜的' },
      { t: '烫的', tags: ['hot', 'soup'], phrase: '你希望明天的第一口是烫的' },
      { t: '随便，能填就行', tags: ['cheap', 'tired', 'quick'], phrase: '你说随便，能填就行' }
    ]},

  { cat: 'hope', q: '你希望自己在这个城市——',
    opts: [
      { t: '有一家常去的店', tags: ['street', 'home', 'gentle'], phrase: '你希望有一家常去的店' },
      { t: '有一群能约饭的人', tags: ['share', 'lively'], phrase: '你希望有一群能约饭的人' },
      { t: '一个人也过得下去', tags: ['alone', 'brave', 'stubborn'], phrase: '你希望一个人也过得下去' }
    ]},

  { cat: 'hope', q: '如果只能在一种情境下吃饭，你希望是——',
    opts: [
      { t: '窗边，下着雨', tags: ['rain', 'alone', 'gentle'], phrase: '你希望是窗边，下着雨' },
      { t: '热闹的街边', tags: ['street', 'lively'], phrase: '你希望是热闹的街边' },
      { t: '自己家的沙发上', tags: ['home', 'alone', 'gentle'], phrase: '你希望是自己家的沙发上' }
    ]},

  { cat: 'hope', q: '你希望公司有——',
    opts: [
      { t: '一个能躺的沙发', tags: ['office', 'tired', 'home'], phrase: '你希望公司有一个能躺的沙发' },
      { t: '免费的零食柜', tags: ['office', 'cheap', 'lively'], phrase: '你希望公司有免费的零食柜' },
      { t: '一个不被打扰的角落', tags: ['office', 'alone', 'gentle'], phrase: '你希望公司有一个不被打扰的角落' }
    ]},

  { cat: 'hope', q: '你希望自己在点外卖的时候——',
    opts: [
      { t: '别算那么久', tags: ['quick', 'brave'], phrase: '你希望自己别算那么久' },
      { t: '别心疼配送费', tags: ['fancy', 'wild'], phrase: '你希望自己别心疼配送费' },
      { t: '别在最后一步放弃', tags: ['stubborn', 'tired'], phrase: '你希望自己别在最后一步放弃' }
    ]},

  { cat: 'hope', q: '你最希望谁给你做一顿饭——',
    opts: [
      { t: '妈妈', tags: ['home', 'gentle'], phrase: '你希望妈妈给你做一顿饭' },
      { t: '一个很会做饭的朋友', tags: ['share', 'home', 'lively'], phrase: '你希望一个很会做饭的朋友给你做一顿' },
      { t: '未来的自己', tags: ['home', 'brave', 'fancy'], phrase: '你希望未来的自己做给你吃' }
    ]},

  { cat: 'hope', q: '你希望这一顿吃完之后——',
    opts: [
      { t: '什么都不用想', tags: ['alone', 'gentle', 'tired'], phrase: '你希望吃完什么都不用想' },
      { t: '有个人聊两句', tags: ['share', 'lively'], phrase: '你希望吃完有个人聊两句' },
      { t: '马上开始下一件事', tags: ['office', 'quick', 'brave'], phrase: '你希望吃完马上开始下一件事' }
    ]},

  { cat: 'hope', q: '如果食堂能有一个特权，你希望是——',
    opts: [
      { t: '插队一次', tags: ['canteen', 'quick', 'wild'], phrase: '你希望可以插队一次' },
      { t: '免费加一次菜', tags: ['canteen', 'cheap', 'meat'], phrase: '你希望可以免费加一次菜' },
      { t: '带一个人进来', tags: ['canteen', 'share', 'gentle'], phrase: '你希望可以带一个人进来' }
    ]},

  { cat: 'hope', q: '你希望这碗面——',
    opts: [
      { t: '多一点汤', tags: ['soup', 'hot', 'gentle'], phrase: '你希望这碗面多一点汤' },
      { t: '多一点肉', tags: ['meat', 'cheap'], phrase: '你希望这碗面多一点肉' },
      { t: '凉得慢一点', tags: ['hot', 'gentle'], phrase: '你希望这碗面凉得慢一点' }
    ]},

  { cat: 'hope', q: '你希望自己的深夜——',
    opts: [
      { t: '安静一点', tags: ['midnight', 'alone', 'gentle'], phrase: '你希望自己的深夜安静一点' },
      { t: '热闹一点', tags: ['midnight', 'lively', 'street'], phrase: '你希望自己的深夜热闹一点' },
      { t: '短一点', tags: ['midnight', 'tired', 'home'], phrase: '你希望自己的深夜短一点' }
    ]},

  { cat: 'hope', q: '你希望下次有人问你「吃了吗」的时候——',
    opts: [
      { t: '你能说「吃了，很好」', tags: ['gentle', 'hot'], phrase: '你希望能说「吃了，很好」' },
      { t: '你能说「还没，一起」', tags: ['share', 'lively'], phrase: '你希望能说「还没，一起」' },
      { t: '你能说「关你什么事」', tags: ['wild', 'brave'], phrase: '你希望能说「关你什么事」' }
    ]},

  { cat: 'hope', q: '如果这顿饭能换一个东西，你希望换——',
    opts: [
      { t: '一个好觉', tags: ['tired', 'home'], phrase: '你希望换一个好觉' },
      { t: '一个不用早起', tags: ['tired', 'gentle'], phrase: '你希望换一个不用早起' },
      { t: '一顿更好的', tags: ['fancy', 'hot'], phrase: '你希望换一顿更好的' }
    ]},

  { cat: 'hope', q: '你希望自己在国外的时候——',
    opts: [
      { t: '有人一起过节', tags: ['abroad', 'share', 'home'], phrase: '你希望有人一起过节' },
      { t: '能吃上一口熟悉的', tags: ['abroad', 'home', 'hot'], phrase: '你希望能吃上一口熟悉的' },
      { t: '什么都不想家', tags: ['abroad', 'brave', 'stubborn'], phrase: '你希望什么都不想家' }
    ]},

  { cat: 'hope', q: '你希望外卖小哥——',
    opts: [
      { t: '别打电话，放门口就行', tags: ['shy', 'quick'], phrase: '你希望他别打电话，放门口就行' },
      { t: '打个电话说到了', tags: ['gentle', 'brave'], phrase: '你希望他打个电话说到了' },
      { t: '顺路帮我带瓶水', tags: ['lively', 'share'], phrase: '你希望他顺路帮你带瓶水' }
    ]},

  { cat: 'hope', q: '你希望这顿饭的账单——',
    opts: [
      { t: '便宜一点', tags: ['cheap', 'quick'], phrase: '你希望账单便宜一点' },
      { t: '正好是我能承受的', tags: ['cheap', 'gentle'], phrase: '你希望账单正好是你能承受的' },
      { t: '有人跟我分摊', tags: ['share', 'cheap'], phrase: '你希望有人跟你分摊' }
    ]},

  { cat: 'hope', q: '你希望自己的工位上永远有——',
    opts: [
      { t: '一杯水', tags: ['office', 'gentle'], phrase: '你希望工位上永远有一杯水' },
      { t: '一包能垫肚子的', tags: ['office', 'cheap', 'quick'], phrase: '你希望工位上永远有一包能垫肚子的' },
      { t: '一张家人的照片', tags: ['office', 'home', 'gentle'], phrase: '你希望工位上永远有一张家人的照片' }
    ]},

  { cat: 'hope', q: '你希望明天的午饭是——',
    opts: [
      { t: '昨天吃过的那家', tags: ['stubborn', 'cheap', 'quick'], phrase: '你希望明天的午饭还是昨天那家' },
      { t: '完全不同的一类', tags: ['brave', 'lively'], phrase: '你希望明天的午饭是完全不同的一类' },
      { t: '不用花钱的', tags: ['cheap', 'lucky'], phrase: '你希望明天的午饭不用花钱' }
    ]},

  { cat: 'hope', q: '如果有一顿饭能一直热着等你，你希望它在——',
    opts: [
      { t: '厨房的锅里', tags: ['home', 'hot', 'gentle'], phrase: '你希望它在厨房的锅里' },
      { t: '楼下的店里', tags: ['street', 'hot'], phrase: '你希望它在楼下的店里' },
      { t: '谁都找不到的地方', tags: ['alone', 'shy', 'gentle'], phrase: '你希望它在谁都找不到的地方' }
    ]},

  { cat: 'hope', q: '你希望自己吃饭的速度——',
    opts: [
      { t: '慢一点', tags: ['gentle', 'alone'], phrase: '你希望自己吃慢一点' },
      { t: '快一点', tags: ['office', 'quick'], phrase: '你希望自己吃快一点' },
      { t: '跟旁边的人一样', tags: ['share', 'gentle'], phrase: '你希望自己跟旁边的人吃得一样快' }
    ]},

  { cat: 'hope', q: '你希望有一天能——',
    opts: [
      { t: '不看价格点菜', tags: ['fancy', 'brave'], phrase: '你希望有一天能不看价格点菜' },
      { t: '不看时间吃饭', tags: ['gentle', 'tired'], phrase: '你希望有一天能不看时间吃饭' },
      { t: '不看任何人的脸色', tags: ['wild', 'brave'], phrase: '你希望有一天不看任何人的脸色' }
    ]},

  { cat: 'hope', q: '你希望这顿饭能让你想起——',
    opts: [
      { t: '某个夏天', tags: ['gentle', 'sweet'], phrase: '你希望这顿饭让你想起某个夏天' },
      { t: '某个地方', tags: ['gentle', 'street'], phrase: '你希望这顿饭让你想起某个地方' },
      { t: '某个人', tags: ['gentle', 'alone'], phrase: '你希望这顿饭让你想起某个人' }
    ]},

  { cat: 'hope', q: '你希望食堂的窗口——',
    opts: [
      { t: '多一个卖面食的', tags: ['canteen', 'carb', 'soup'], phrase: '你希望多一个卖面食的窗口' },
      { t: '多一个卖水果的', tags: ['canteen', 'veg', 'cold'], phrase: '你希望多一个卖水果的窗口' },
      { t: '少一个，别让我选', tags: ['canteen', 'quick', 'gentle'], phrase: '你希望少一个，别让你选' }
    ]},

  { cat: 'hope', q: '你希望自己在深夜能做到——',
    opts: [
      { t: '关掉外卖软件', tags: ['midnight', 'stubborn', 'brave'], phrase: '你希望自己能关掉外卖软件' },
      { t: '吃完就睡', tags: ['midnight', 'hot', 'quick'], phrase: '你希望自己吃完就睡' },
      { t: '找个人说说话', tags: ['midnight', 'share', 'gentle'], phrase: '你希望自己找个人说说话' }
    ]},

  { cat: 'hope', q: '你最希望哪一样东西可以无限续——',
    opts: [
      { t: '米饭', tags: ['carb', 'cheap', 'hot'], phrase: '你希望米饭可以无限续' },
      { t: '汤', tags: ['soup', 'hot', 'cheap'], phrase: '你希望汤可以无限续' },
      { t: '不用续，一次就够', tags: ['gentle', 'light'], phrase: '你说不用续，一次就够' }
    ]},

  { cat: 'hope', q: '你希望吃饭这件事——',
    opts: [
      { t: '简单就好', tags: ['quick', 'gentle'], phrase: '你希望吃饭这件事简单就好' },
      { t: '每天都有点期待', tags: ['lively', 'hot'], phrase: '你希望吃饭这件事每天都有点期待' },
      { t: '最好不用我做决定', tags: ['quick', 'gentle', 'office'], phrase: '你希望吃饭这件事最好不用你做决定' }
    ]},

  { cat: 'hope', q: '如果能在公司组织一次团建，你希望是——',
    opts: [
      { t: '一起吃饭，别搞项目', tags: ['office', 'share', 'hot'], phrase: '你希望是一起吃饭，别搞项目' },
      { t: '干脆放假', tags: ['office', 'alone', 'brave'], phrase: '你希望干脆放假' },
      { t: '吃饭，然后各回各家', tags: ['office', 'share', 'quick'], phrase: '你希望吃饭然后各回各家' }
    ]},

  { cat: 'hope', q: '你希望有人在你吃饭的时候——',
    opts: [
      { t: '讲点好笑的', tags: ['share', 'lively'], phrase: '你希望有人讲点好笑的' },
      { t: '安安静静', tags: ['alone', 'gentle'], phrase: '你希望安安静静' },
      { t: '帮你把菜夹好', tags: ['home', 'gentle', 'share'], phrase: '你希望有人帮你把菜夹好' }
    ]},

  { cat: 'hope', q: '你希望自己能承认——',
    opts: [
      { t: '我就是想吃那个', tags: ['brave', 'hot'], phrase: '你希望自己能承认「我就是想吃那个」' },
      { t: '我其实不饿', tags: ['gentle', 'stubborn'], phrase: '你希望自己能承认「我其实不饿」' },
      { t: '我就是想有人陪', tags: ['share', 'gentle', 'brave'], phrase: '你希望自己能承认「我就是想有人陪」' }
    ]},

  { cat: 'hope', q: '你希望这周能有一顿饭是——',
    opts: [
      { t: '慢慢吃完的', tags: ['gentle', 'alone'], phrase: '你希望有一顿是慢慢吃完的' },
      { t: '吃到撑的', tags: ['wild', 'hot', 'lively'], phrase: '你希望有一顿是吃到撑的' },
      { t: '什么都没想起来的', tags: ['alone', 'gentle', 'tired'], phrase: '你希望有一顿是什么都没想起来的' }
    ]},

  { cat: 'hope', q: '如果吃饭的时候可以许一个愿，你希望——',
    opts: [
      { t: '明天也有的吃', tags: ['cheap', 'gentle', 'hot'], phrase: '你希望明天也有的吃' },
      { t: '有人一起吃', tags: ['share', 'gentle'], phrase: '你希望有人一起吃' },
      { t: '吃得心安理得', tags: ['brave', 'gentle'], phrase: '你希望吃得心安理得' }
    ]},

  { cat: 'hope', q: '你希望自己在食堂里——',
    opts: [
      { t: '看起来不像一个人', tags: ['canteen', 'shy', 'share'], phrase: '你希望自己看起来不像一个人' },
      { t: '被安排个位置', tags: ['canteen', 'gentle', 'office'], phrase: '你希望被安排个位置' },
      { t: '站在最前面', tags: ['canteen', 'brave', 'quick'], phrase: '你希望自己站在最前面' }
    ]},

  { cat: 'hope', q: '你希望国外那家店——',
    opts: [
      { t: '记住你的口味', tags: ['abroad', 'home', 'gentle'], phrase: '你希望那家店记住你的口味' },
      { t: '有个会中文的人', tags: ['abroad', 'quick', 'gentle'], phrase: '你希望有个会中文的人' },
      { t: '别那么贵', tags: ['abroad', 'cheap'], phrase: '你希望别那么贵' }
    ]},

  { cat: 'hope', q: '你希望深夜的自己被怎么对待——',
    opts: [
      { t: '被哄着睡', tags: ['midnight', 'gentle', 'home'], phrase: '你希望被哄着睡' },
      { t: '被允许吃一点', tags: ['midnight', 'hot', 'gentle'], phrase: '你希望被允许吃一点' },
      { t: '被骂一句「快睡」', tags: ['midnight', 'share', 'lively'], phrase: '你希望被骂一句「快睡」' }
    ]},

  { cat: 'hope', q: '你希望这顿饭的花费——',
    opts: [
      { t: '刚好不心疼', tags: ['cheap', 'gentle'], phrase: '你希望这顿饭花得刚好不心疼' },
      { t: '贵一点但值', tags: ['fancy', 'hot'], phrase: '你希望贵一点，但值' },
      { t: '越便宜越好', tags: ['cheap', 'stubborn'], phrase: '你希望越便宜越好' }
    ]},

  { cat: 'hope', q: '你希望明天的自己能——',
    opts: [
      { t: '早点吃上饭', tags: ['quick', 'office'], phrase: '你希望明天的自己能早点吃上饭' },
      { t: '吃得比今天好', tags: ['fancy', 'hot'], phrase: '你希望明天的自己吃得比今天好' },
      { t: '别忘了吃', tags: ['tired', 'gentle'], phrase: '你希望明天的自己别忘了吃' }
    ]},

  { cat: 'hope', q: '你最想把这顿饭分享给——',
    opts: [
      { t: '一个很久没见的人', tags: ['share', 'gentle'], phrase: '你想把这顿饭分享给一个很久没见的人' },
      { t: '一个懂这道菜的人', tags: ['share', 'lively'], phrase: '你想把这顿饭分享给一个懂这道菜的人' },
      { t: '谁都不给', tags: ['alone', 'stubborn'], phrase: '你谁都不给' }
    ]},

  { cat: 'hope', q: '你希望自己在下班路上——',
    opts: [
      { t: '想好了吃什么', tags: ['office', 'quick', 'brave'], phrase: '你希望自己下班路上想好了吃什么' },
      { t: '闻到什么就吃什么', tags: ['street', 'lively', 'hot'], phrase: '你希望闻到什么就吃什么' },
      { t: '什么都不想，回家再说', tags: ['tired', 'home', 'gentle'], phrase: '你希望什么都不想，回家再说' }
    ]},

  { cat: 'hope', q: '如果这一顿吃掉之后能留下点什么，你希望是——',
    opts: [
      { t: '一点力气', tags: ['carb', 'brave'], phrase: '你希望留下一点力气' },
      { t: '一点好心情', tags: ['sweet', 'lively'], phrase: '你希望留下一点好心情' },
      { t: '什么都不留', tags: ['gentle', 'alone'], phrase: '你希望什么都不留' }
    ]},

  { cat: 'hope', q: '你希望食堂那个打菜的阿姨——',
    opts: [
      { t: '多看你一眼', tags: ['canteen', 'gentle'], phrase: '你希望她多看你一眼' },
      { t: '手别抖', tags: ['canteen', 'meat', 'lively'], phrase: '你希望她手别抖' },
      { t: '别问那么多', tags: ['canteen', 'quick', 'shy'], phrase: '你希望她别问那么多' }
    ]},

  { cat: 'hope', q: '你希望这一顿是——',
    opts: [
      { t: '今天唯一需要决定的事', tags: ['quick', 'tired'], phrase: '你希望这是今天唯一需要决定的事' },
      { t: '今天最大的事', tags: ['hot', 'lively'], phrase: '你希望这是今天最大的事' },
      { t: '今天不需要记得的事', tags: ['gentle', 'tired'], phrase: '你希望这是今天不需要记得的事' }
    ]},

  { cat: 'hope', q: '你希望自己在饭桌上——',
    opts: [
      { t: '多说几句', tags: ['share', 'lively'], phrase: '你希望自己在饭桌上多说几句' },
      { t: '少说几句', tags: ['shy', 'gentle'], phrase: '你希望自己在饭桌上少说几句' },
      { t: '专心吃', tags: ['hot', 'alone'], phrase: '你希望自己专心吃' }
    ]},

  { cat: 'hope', q: '你希望公司楼下的早餐摊——',
    opts: [
      { t: '再早半小时开门', tags: ['office', 'quick', 'carb'], phrase: '你希望它再早半小时开门' },
      { t: '多卖一样热的', tags: ['office', 'hot', 'soup'], phrase: '你希望它多卖一样热的' },
      { t: '不用排队', tags: ['office', 'quick', 'tired'], phrase: '你希望它不用排队' }
    ]},

  { cat: 'hope', q: '你希望这顿午饭——',
    opts: [
      { t: '让你撑到下班', tags: ['office', 'carb', 'cheap'], phrase: '你希望这顿午饭让你撑到下班' },
      { t: '让你忘了工作', tags: ['office', 'gentle', 'hot'], phrase: '你希望这顿午饭让你忘了工作' },
      { t: '让你想再来一次', tags: ['office', 'lively', 'hot'], phrase: '你希望这顿午饭让你想再来一次' }
    ]},

  { cat: 'hope', q: '你希望食堂有一样东西能带走——',
    opts: [
      { t: '一份热的汤', tags: ['canteen', 'soup', 'hot'], phrase: '你希望有一份热的汤能带走' },
      { t: '一个水果', tags: ['canteen', 'veg', 'cold'], phrase: '你希望有一个水果能带走' },
      { t: '一句「明天见」', tags: ['canteen', 'gentle', 'lively'], phrase: '你希望有一句「明天见」能带走' }
    ]},

  { cat: 'hope', q: '你希望自己在国外能有——',
    opts: [
      { t: '一个固定的饭点', tags: ['abroad', 'home', 'gentle'], phrase: '你希望有一个固定的饭点' },
      { t: '一个能吃辣的搭子', tags: ['abroad', 'share', 'spicy'], phrase: '你希望有一个能吃辣的搭子' },
      { t: '一个不贵的食堂', tags: ['abroad', 'canteen', 'cheap'], phrase: '你希望有一个不贵的食堂' }
    ]},

  { cat: 'hope', q: '你希望深夜的外卖员——',
    opts: [
      { t: '别按门铃', tags: ['midnight', 'shy', 'quick'], phrase: '你希望他别按门铃' },
      { t: '路上慢一点，安全要紧', tags: ['midnight', 'gentle'], phrase: '你希望他路上慢一点' },
      { t: '顺便说句「晚安」', tags: ['midnight', 'lively', 'gentle'], phrase: '你希望他顺便说句「晚安」' }
    ]},

  { cat: 'hope', q: '你希望朋友点菜的时候——',
    opts: [
      { t: '问一句「你吃什么」', tags: ['share', 'gentle', 'shy'], phrase: '你希望他问一句「你吃什么」' },
      { t: '直接替大家点好', tags: ['share', 'quick', 'lively'], phrase: '你希望他直接替大家点好' },
      { t: '让我先点', tags: ['share', 'brave', 'fancy'], phrase: '你希望让你先点' }
    ]},

  { cat: 'hope', q: '你希望这顿饭能吃得——',
    opts: [
      { t: '干净利落', tags: ['quick', 'office'], phrase: '你希望这顿饭吃得干净利落' },
      { t: '拖久一点', tags: ['gentle', 'share'], phrase: '你希望这顿饭拖久一点' },
      { t: '没有负担', tags: ['gentle', 'cheap'], phrase: '你希望这顿饭吃得没有负担' }
    ]},

  { cat: 'hope', q: '你希望自己有个能随时去的——',
    opts: [
      { t: '宵夜摊', tags: ['midnight', 'street', 'hot'], phrase: '你希望有个能随时去的宵夜摊' },
      { t: '早餐铺', tags: ['quick', 'carb', 'street'], phrase: '你希望有个能随时去的早餐铺' },
      { t: '不赶人的咖啡店', tags: ['alone', 'gentle', 'fancy'], phrase: '你希望有个不赶人的咖啡店' }
    ]},

  { cat: 'hope', q: '你希望自己吃饭时旁边有——',
    opts: [
      { t: '一扇能看到街的窗', tags: ['alone', 'street', 'gentle'], phrase: '你希望旁边有一扇能看到街的窗' },
      { t: '一点背景声', tags: ['lively', 'gentle'], phrase: '你希望旁边有一点背景声' },
      { t: '什么都不需要', tags: ['alone', 'brave'], phrase: '你觉得什么都不需要' }
    ]},

  { cat: 'hope', q: '你最希望哪一天的三顿饭都不出错——',
    opts: [
      { t: '明天', tags: ['quick', 'brave'], phrase: '你希望是明天' },
      { t: '这个周末', tags: ['gentle', 'home'], phrase: '你希望是这个周末' },
      { t: '已经无所谓了', tags: ['tired', 'stubborn'], phrase: '你说已经无所谓了' }
    ]},

  { cat: 'hope', q: '你希望这顿夜宵之后——',
    opts: [
      { t: '睡得比平时好', tags: ['midnight', 'home', 'gentle'], phrase: '你希望吃完睡得比平时好' },
      { t: '明天不后悔', tags: ['midnight', 'brave', 'gentle'], phrase: '你希望明天不后悔' },
      { t: '还有下一顿', tags: ['midnight', 'lively', 'hot'], phrase: '你希望还有下一顿' }
    ]}
,

  { cat: 'hope', q: '你希望自己点菜的时候——',
    opts: [
      { t: '别老看价格', tags: ['fancy', 'brave'], phrase: '你希望自己别老看价格' },
      { t: '别老看别人', tags: ['brave', 'gentle'], phrase: '你希望自己别老看别人' },
      { t: '别老改主意', tags: ['quick', 'stubborn'], phrase: '你希望自己别老改主意' }
    ]}
];

/* ===========================================================
   奇想题 100 道
   -----------------------------------------------------------
   纯粹的胡说八道。但胡说里往往藏着真话。
   =========================================================== */

const Q_WHIMSY = [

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
    ]},

  { cat: 'whimsy', q: '你的工位突然开口说话，第一句是——',
    opts: [
      { t: '「你坐太久了」', tags: ['office', 'gentle'], phrase: '你的工位说「你坐太久了」' },
      { t: '「我见过你哭」', tags: ['office', 'shy', 'alone'], phrase: '你的工位说「我见过你哭」' },
      { t: '「快下班」', tags: ['office', 'lively', 'quick'], phrase: '你的工位说「快下班」' }
    ]},

  { cat: 'whimsy', q: '食堂的餐盘会记录你这一生打过的菜，最后生成一句话——',
    opts: [
      { t: '「他从不挑食」', tags: ['canteen', 'gentle'], phrase: '餐盘说「他从不挑食」' },
      { t: '「他永远点那个」', tags: ['canteen', 'stubborn'], phrase: '餐盘说「他永远点那个」' },
      { t: '「他每次都犹豫到最后一秒」', tags: ['canteen', 'shy'], phrase: '餐盘说「他每次都犹豫到最后一秒」' }
    ]},

  { cat: 'whimsy', q: '你有一台能翻译任何语言的机器，但只能翻一句。你翻——',
    opts: [
      { t: '菜单上最贵那道菜的名字', tags: ['fancy', 'brave'], phrase: '你翻了菜单上最贵那道菜的名字' },
      { t: '老板背着你说的那句话', tags: ['office', 'brave', 'wild'], phrase: '你翻了老板背着你说的话' },
      { t: '猫在半夜叫的那一声', tags: ['night', 'gentle'], phrase: '你翻了猫在半夜叫的那一声' }
    ]},

  { cat: 'whimsy', q: '你的胃有自己的想法，它今晚想——',
    opts: [
      { t: '吃辣的，越辣越好', tags: ['spicy', 'hot', 'wild'], phrase: '你的胃想吃辣的，越辣越好' },
      { t: '喝点热的，别折腾', tags: ['soup', 'gentle', 'hot'], phrase: '你的胃想喝点热的，别折腾' },
      { t: '什么都别给', tags: ['light', 'gentle', 'stubborn'], phrase: '你的胃说什么都别给' }
    ]},

  { cat: 'whimsy', q: '你可以在任何地方开一扇门，门后面是——',
    opts: [
      { t: '一家永远亮着灯的店', tags: ['night', 'street', 'hot'], phrase: '门后是一家永远亮着灯的店' },
      { t: '你小时候的厨房', tags: ['home', 'gentle'], phrase: '门后是你小时候的厨房' },
      { t: '一个没有人认识你的城市', tags: ['alone', 'brave'], phrase: '门后是一个没有人认识你的城市' }
    ]},

  { cat: 'whimsy', q: '你的外卖永远差两分钟到，这两分钟里你——',
    opts: [
      { t: '一直刷新页面', tags: ['quick', 'stubborn'], phrase: '你一直刷新页面' },
      { t: '站在窗边看', tags: ['gentle', 'alone'], phrase: '你站在窗边看' },
      { t: '先摆好桌子', tags: ['home', 'gentle', 'clean'], phrase: '你先摆好了桌子' }
    ]},

  { cat: 'whimsy', q: '你被变成一道菜，你希望是什么——',
    opts: [
      { t: '一锅热气腾腾的', tags: ['hot', 'lively'], phrase: '你希望是一锅热气腾腾的' },
      { t: '一份看着普通但好吃的', tags: ['gentle', 'home'], phrase: '你希望是一份看着普通但好吃的' },
      { t: '一道没人敢点的', tags: ['wild', 'brave', 'spicy'], phrase: '你希望是一道没人敢点的' }
    ]},

  { cat: 'whimsy', q: '如果每顿饭都会说话，你最想听哪顿说——',
    opts: [
      { t: '「你终于来了」', tags: ['home', 'gentle'], phrase: '你想听它说「你终于来了」' },
      { t: '「你值得」', tags: ['fancy', 'gentle'], phrase: '你想听它说「你值得」' },
      { t: '「快点，凉了」', tags: ['quick', 'hot'], phrase: '你想听它说「快点，凉了」' }
    ]},

  { cat: 'whimsy', q: '你的冰箱半夜会开一次会，议题是——',
    opts: [
      { t: '谁先坏', tags: ['messy', 'tired'], phrase: '它们讨论谁先坏' },
      { t: '主人为什么不吃我们', tags: ['gentle', 'shy'], phrase: '它们讨论你为什么不吃它们' },
      { t: '要不要集体出逃', tags: ['wild', 'brave'], phrase: '它们讨论要不要集体出逃' }
    ]},

  { cat: 'whimsy', q: '你有一根会成长的面条，你——',
    opts: [
      { t: '一直吃，看看能多长', tags: ['wild', 'carb'], phrase: '你一直吃，看能多长' },
      { t: '剪断，分给别人', tags: ['share', 'gentle'], phrase: '你剪断，分给了别人' },
      { t: '供起来', tags: ['fancy', 'lively'], phrase: '你把它供了起来' }
    ]},

  { cat: 'whimsy', q: '你的舌头能尝出食物的心情，今天这块肉是——',
    opts: [
      { t: '开心的', tags: ['lively', 'meat'], phrase: '这块肉是开心的' },
      { t: '认命的', tags: ['tired', 'meat'], phrase: '这块肉是认命的' },
      { t: '不甘心的', tags: ['wild', 'meat'], phrase: '这块肉是不甘心的' }
    ]},

  { cat: 'whimsy', q: '如果公司食堂由你重新设计，你第一个改——',
    opts: [
      { t: '取消排队，改成叫号', tags: ['office', 'canteen', 'quick'], phrase: '你取消排队，改成叫号' },
      { t: '每道菜可以试吃', tags: ['canteen', 'brave', 'lively'], phrase: '你让每道菜都能试吃' },
      { t: '一个人一个隔间', tags: ['canteen', 'alone', 'gentle'], phrase: '你改成一个人一个隔间' }
    ]},

  { cat: 'whimsy', q: '你在国外迷路，靠什么找到回住处的路——',
    opts: [
      { t: '闻到的那股香味', tags: ['abroad', 'hot', 'street'], phrase: '你靠闻到的那股香味' },
      { t: '手机里的一张贴纸', tags: ['abroad', 'shy', 'gentle'], phrase: '你靠手机里的一张贴纸' },
      { t: '问路，一路问回去', tags: ['abroad', 'brave', 'lively'], phrase: '你一路问回去' }
    ]},

  { cat: 'whimsy', q: '你有一个只能许一次的愿望，关于吃，你许——',
    opts: [
      { t: '永远不饿', tags: ['tired', 'brave'], phrase: '你希望永远不饿' },
      { t: '每顿都好吃', tags: ['hot', 'lively'], phrase: '你希望每顿都好吃' },
      { t: '有人陪我吃', tags: ['share', 'gentle'], phrase: '你希望有人陪你吃' }
    ]},

  { cat: 'whimsy', q: '你的影子在饭点会做一件事，它——',
    opts: [
      { t: '先去占位', tags: ['lively', 'quick'], phrase: '你的影子先去占了位' },
      { t: '坐下来等你', tags: ['gentle', 'alone'], phrase: '你的影子坐下来等你' },
      { t: '自己吃了起来', tags: ['wild', 'messy'], phrase: '你的影子自己吃了起来' }
    ]},

  { cat: 'whimsy', q: '如果菜的辣度可以调成情绪，你要——',
    opts: [
      { t: '微辣，刚好有点精神', tags: ['spicy', 'lively'], phrase: '你要微辣，刚好有点精神' },
      { t: '特辣，把脑子辣空', tags: ['spicy', 'wild'], phrase: '你要特辣，把脑子辣空' },
      { t: '不辣，只想安静吃完', tags: ['gentle', 'light'], phrase: '你要不辣，只想安静吃完' }
    ]},

  { cat: 'whimsy', q: '你死后发现自己是一道菜的转世，你是——',
    opts: [
      { t: '一碗汤', tags: ['soup', 'gentle'], phrase: '你是一碗汤' },
      { t: '一盘炒饭', tags: ['carb', 'lively'], phrase: '你是一盘炒饭' },
      { t: '一串烤肉', tags: ['meat', 'street', 'night'], phrase: '你是一串烤肉' }
    ]},

  { cat: 'whimsy', q: '你有一双筷子，它能夹起任何东西，除了——',
    opts: [
      { t: '你的烦恼', tags: ['tired', 'gentle'], phrase: '它夹不起你的烦恼' },
      { t: '别人的菜', tags: ['share', 'gentle'], phrase: '它夹不起别人的菜' },
      { t: '最后一块肉', tags: ['meat', 'stubborn'], phrase: '它夹不起最后一块肉' }
    ]},

  { cat: 'whimsy', q: '你能让一道菜永远热着，你选——',
    opts: [
      { t: '桌上那碗汤', tags: ['soup', 'hot', 'home'], phrase: '你让桌上那碗汤永远热着' },
      { t: '便利店最后一个包子', tags: ['cheap', 'hot', 'quick'], phrase: '你让便利店最后一个包子永远热着' },
      { t: '没人吃的那份', tags: ['gentle', 'alone'], phrase: '你让没人吃的那份永远热着' }
    ]},

  { cat: 'whimsy', q: '你的公司突然变成一家餐厅，你负责——',
    opts: [
      { t: '试菜', tags: ['office', 'lively', 'hot'], phrase: '你负责试菜' },
      { t: '收银', tags: ['office', 'cheap'], phrase: '你负责收银' },
      { t: '在后厨一个人待着', tags: ['office', 'alone', 'gentle'], phrase: '你在后厨一个人待着' }
    ]},

  { cat: 'whimsy', q: '食堂的阿姨其实是隐藏的米其林主厨，她给你做——',
    opts: [
      { t: '一碗看起来普通的面', tags: ['canteen', 'soup', 'gentle'], phrase: '她给你做了一碗看起来普通的面' },
      { t: '一盘她私藏的菜', tags: ['canteen', 'fancy', 'meat'], phrase: '她给你做了一盘私藏的菜' },
      { t: '她随手炒的', tags: ['canteen', 'quick', 'home'], phrase: '她给你随手炒了一个' }
    ]},

  { cat: 'whimsy', q: '你在国外的第一个夜晚，窗外的味道是——',
    opts: [
      { t: '陌生的香料', tags: ['abroad', 'brave', 'spicy'], phrase: '窗外是陌生的香料味' },
      { t: '雨和柏油', tags: ['abroad', 'rain', 'alone'], phrase: '窗外是雨和柏油的味道' },
      { t: '别人家的饭', tags: ['abroad', 'home', 'gentle'], phrase: '窗外是别人家的饭味' }
    ]},

  { cat: 'whimsy', q: '你在深夜收到一条来自未来的消息，内容是——',
    opts: [
      { t: '「别吃，会后悔」', tags: ['midnight', 'brave'], phrase: '消息说「别吃，会后悔」' },
      { t: '「吃吧，今天值得」', tags: ['midnight', 'hot', 'wild'], phrase: '消息说「吃吧，今天值得」' },
      { t: '「明天会更好」', tags: ['midnight', 'gentle'], phrase: '消息说「明天会更好」' }
    ]},

  { cat: 'whimsy', q: '你和朋友被困在一座只有一家店的小岛，你希望那家店卖——',
    opts: [
      { t: '热汤面', tags: ['soup', 'hot', 'cheap'], phrase: '你希望那家店卖热汤面' },
      { t: '烤鱼', tags: ['meat', 'hot'], phrase: '你希望那家店卖烤鱼' },
      { t: '只有酒', tags: ['wild', 'night', 'lively'], phrase: '你希望那家店只卖酒' }
    ]},

  { cat: 'whimsy', q: '你突然能听见所有外卖员的心声，最常听到的是——',
    opts: [
      { t: '「这栋楼怎么没电梯」', tags: ['street', 'tired'], phrase: '你最常听到「这栋楼怎么没电梯」' },
      { t: '「今天第 40 单」', tags: ['street', 'tired', 'quick'], phrase: '你最常听到「今天第 40 单」' },
      { t: '「希望他别给差评」', tags: ['street', 'gentle'], phrase: '你最常听到「希望他别给差评」' }
    ]},

  { cat: 'whimsy', q: '你可以让一道菜消失，你选——',
    opts: [
      { t: '最难吃的那道', tags: ['brave', 'wild'], phrase: '你让最难吃的那道消失了' },
      { t: '最容易长胖的那道', tags: ['fried', 'sweet'], phrase: '你让最容易长胖的那道消失了' },
      { t: '什么都不消失', tags: ['gentle', 'lively'], phrase: '你什么都不消失' }
    ]},

  { cat: 'whimsy', q: '你的胃里住着一个小人，他每天最期待——',
    opts: [
      { t: '重口味的那顿', tags: ['spicy', 'hot', 'wild'], phrase: '他期待重口味的那顿' },
      { t: '热汤', tags: ['soup', 'hot', 'gentle'], phrase: '他期待热汤' },
      { t: '甜的那口', tags: ['sweet', 'gentle'], phrase: '他期待甜的那口' }
    ]},

  { cat: 'whimsy', q: '你在一场梦里吃了一顿饭，醒来嘴里还有味道。那是——',
    opts: [
      { t: '小时候的味道', tags: ['home', 'gentle'], phrase: '那是小时候的味道' },
      { t: '一个陌生城市的味道', tags: ['abroad', 'brave'], phrase: '那是一个陌生城市的味道' },
      { t: '说不出来的味道', tags: ['gentle', 'alone'], phrase: '那是说不出来的味道' }
    ]},

  { cat: 'whimsy', q: '你的手机里有一个 App，能算出你今天最该吃什么。你——',
    opts: [
      { t: '立刻装', tags: ['quick', 'office'], phrase: '你立刻装了' },
      { t: '装完又不听它的', tags: ['stubborn', 'wild'], phrase: '你装完又不听它的' },
      { t: '不需要，我自己知道', tags: ['brave', 'stubborn'], phrase: '你说不需要，你自己知道' }
    ]},

  { cat: 'whimsy', q: '如果这辈子只能在一家店吃，你选——',
    opts: [
      { t: '楼下那家不知道名字的', tags: ['street', 'home', 'cheap'], phrase: '你选楼下那家不知道名字的' },
      { t: '一家永远排队的', tags: ['fancy', 'hot'], phrase: '你选一家永远排队的' },
      { t: '一家只有一张桌子的', tags: ['alone', 'gentle'], phrase: '你选一家只有一张桌子的' }
    ]},

  { cat: 'whimsy', q: '你的碗底有一行字，每次吃完才看得见。今天写的是——',
    opts: [
      { t: '「明天再来」', tags: ['hot', 'gentle'], phrase: '碗底写着「明天再来」' },
      { t: '「吃得不错」', tags: ['lively', 'hot'], phrase: '碗底写着「吃得不错」' },
      { t: '「别剩下」', tags: ['cheap', 'gentle'], phrase: '碗底写着「别剩下」' }
    ]},

  { cat: 'whimsy', q: '你在公司电梯里遇到一个自称「午饭之神」的人，他问你——',
    opts: [
      { t: '「你今天想吃几分的饱」', tags: ['office', 'hot', 'gentle'], phrase: '他问你「今天想吃几分的饱」' },
      { t: '「你敢不敢随便点一家」', tags: ['office', 'wild', 'brave'], phrase: '他问你「敢不敢随便点一家」' },
      { t: '「你有多久没好好吃了」', tags: ['office', 'tired', 'gentle'], phrase: '他问你「有多久没好好吃了」' }
    ]},

  { cat: 'whimsy', q: '食堂有一道菜每天都不一样，但名字永远一样。你——',
    opts: [
      { t: '每天都打，当开盲盒', tags: ['canteen', 'brave', 'lively'], phrase: '你每天打，当开盲盒' },
      { t: '问阿姨今天是什么', tags: ['canteen', 'quick', 'brave'], phrase: '你问阿姨今天是什么' },
      { t: '不打了，怕踩雷', tags: ['canteen', 'stubborn', 'shy'], phrase: '你不打了，怕踩雷' }
    ]},

  { cat: 'whimsy', q: '你能把一种食物带给一百年后的人，你带——',
    opts: [
      { t: '一包方便面', tags: ['cheap', 'carb', 'quick'], phrase: '你带了一包方便面' },
      { t: '一碗刚出锅的饺子', tags: ['home', 'hot'], phrase: '你带了一碗刚出锅的饺子' },
      { t: '一瓶老家的辣酱', tags: ['home', 'spicy'], phrase: '你带了一瓶老家的辣酱' }
    ]},

  { cat: 'whimsy', q: '你在国外被人问「你们平时吃什么」，你先说——',
    opts: [
      { t: '「跟你们差不多，也是米饭面」', tags: ['abroad', 'gentle', 'quick'], phrase: '你说「跟你们差不多」' },
      { t: '掏出手机给他们看图', tags: ['abroad', 'lively', 'brave'], phrase: '你掏出手机给他们看图' },
      { t: '想了一下，说「很复杂」', tags: ['abroad', 'shy', 'stubborn'], phrase: '你想了一下，说「很复杂」' }
    ]},

  { cat: 'whimsy', q: '深夜的你能听懂冰箱的嗡嗡声，它在说——',
    opts: [
      { t: '「别再开了」', tags: ['midnight', 'shy', 'gentle'], phrase: '它在说「别再开了」' },
      { t: '「还有半个西瓜」', tags: ['midnight', 'sweet', 'cold'], phrase: '它在说「还有半个西瓜」' },
      { t: '「我也饿了」', tags: ['midnight', 'wild', 'messy'], phrase: '它在说「我也饿了」' }
    ]},

  { cat: 'whimsy', q: '如果朋友这件事可以实体化，它是一道——',
    opts: [
      { t: '可以分着吃的菜', tags: ['share', 'hot', 'lively'], phrase: '它是一道可以分着吃的菜' },
      { t: '一锅一直滚着的汤', tags: ['share', 'soup', 'hot'], phrase: '它是一锅一直滚着的汤' },
      { t: '一份不需要说话的定食', tags: ['share', 'gentle', 'alone'], phrase: '它是一份不需要说话的定食' }
    ]},

  { cat: 'whimsy', q: '你有一台时间机器，但只能用来吃一顿饭，你去——',
    opts: [
      { t: '昨天那顿没吃上的', tags: ['brave', 'hot'], phrase: '你去吃了昨天没吃上的那顿' },
      { t: '十年后的一顿', tags: ['brave', 'fancy'], phrase: '你去吃了十年后的一顿' },
      { t: '小时候的一顿', tags: ['home', 'gentle'], phrase: '你去吃了小时候的一顿' }
    ]},

  { cat: 'whimsy', q: '你的公司在月球上，午餐只有一种。你希望是——',
    opts: [
      { t: '能吸着吃的', tags: ['quick', 'soup'], phrase: '你希望是能吸着吃的' },
      { t: '跟地球上一个味道的', tags: ['home', 'gentle'], phrase: '你希望是跟地球上同一个味道的' },
      { t: '热的、有汤的', tags: ['soup', 'hot'], phrase: '你希望是热的、有汤的' }
    ]},

  { cat: 'whimsy', q: '食堂的菜里突然出现了一样你从没见过的东西，你——',
    opts: [
      { t: '先夹起来闻一下', tags: ['canteen', 'brave'], phrase: '你先夹起来闻了一下' },
      { t: '偷偷拨到一边', tags: ['canteen', 'shy', 'gentle'], phrase: '你偷偷拨到一边' },
      { t: '直接吃了', tags: ['canteen', 'wild', 'brave'], phrase: '你直接吃了' }
    ]},

  { cat: 'whimsy', q: '如果每一顿饭都会留下一点记忆碎片，你现在攒的是——',
    opts: [
      { t: '很多一个人的晚饭', tags: ['alone', 'gentle'], phrase: '你攒了很多一个人的晚饭' },
      { t: '很多次笑出来的饭', tags: ['lively', 'share'], phrase: '你攒了很多次笑出来的饭' },
      { t: '很多顿忘了味道的', tags: ['tired', 'quick'], phrase: '你攒了很多顿忘了味道的' }
    ]},

  { cat: 'whimsy', q: '你发现公司楼下那家店其实是通往另一个世界的入口，你——',
    opts: [
      { t: '先吃完再说', tags: ['office', 'hot', 'brave'], phrase: '你先吃完再说' },
      { t: '打包一份带过去', tags: ['office', 'share', 'gentle'], phrase: '你打包一份带过去' },
      { t: '天天去，什么都不问', tags: ['office', 'stubborn', 'wild'], phrase: '你天天去，什么都不问' }
    ]},

  { cat: 'whimsy', q: '你的名字变成了一道菜，它应该是——',
    opts: [
      { t: '家常的，谁都会做', tags: ['home', 'gentle'], phrase: '它是一道家常的，谁都会做' },
      { t: '复杂的，只有几个人会做', tags: ['fancy', 'stubborn'], phrase: '它是一道复杂的，只有几个人会做' },
      { t: '名字听着就不太对的', tags: ['wild', 'messy'], phrase: '它是一道名字听着就不太对的' }
    ]},

  { cat: 'whimsy', q: '你在一场大雨里躲进一家店，老板问你——',
    opts: [
      { t: '「要热的吗」', tags: ['rain', 'hot', 'gentle'], phrase: '老板问你「要热的吗」' },
      { t: '「一个人吗」', tags: ['rain', 'alone', 'gentle'], phrase: '老板问你「一个人吗」' },
      { t: '「坐哪都行」', tags: ['rain', 'gentle', 'quick'], phrase: '老板说「坐哪都行」' }
    ]},

  { cat: 'whimsy', q: '如果你的胃会投票，它今天投给——',
    opts: [
      { t: '一碗面', tags: ['carb', 'soup', 'hot'], phrase: '它投给一碗面' },
      { t: '一份炸的', tags: ['fried', 'wild', 'meat'], phrase: '它投给一份炸的' },
      { t: '什么都不投', tags: ['light', 'stubborn', 'gentle'], phrase: '它什么都不投' }
    ]},

  { cat: 'whimsy', q: '你被要求给「吃」这件事起一个新名字，你叫它——',
    opts: [
      { t: '充电', tags: ['quick', 'office', 'carb'], phrase: '你把它叫「充电」' },
      { t: '和自己待一会儿', tags: ['alone', 'gentle'], phrase: '你把它叫「和自己待一会儿」' },
      { t: '一天里最不重要的仪式', tags: ['tired', 'gentle'], phrase: '你把它叫「一天里最不重要的仪式」' }
    ]},

  { cat: 'whimsy', q: '食堂排队的队伍突然开始自己唱歌，你——',
    opts: [
      { t: '跟着哼', tags: ['canteen', 'lively'], phrase: '你跟着哼' },
      { t: '假装在看手机', tags: ['canteen', 'shy'], phrase: '你假装在看手机' },
      { t: '第一个唱起来', tags: ['canteen', 'wild', 'brave'], phrase: '你第一个唱了起来' }
    ]},

  { cat: 'whimsy', q: '你在国外吃到一样东西，眼泪差点下来。那是——',
    opts: [
      { t: '味道完全不对，但很像', tags: ['abroad', 'home', 'gentle'], phrase: '味道完全不对，但很像' },
      { t: '比国内还好吃', tags: ['abroad', 'lively', 'hot'], phrase: '它比国内还好吃' },
      { t: '就是很咸', tags: ['abroad', 'messy'], phrase: '它就是很咸' }
    ]},

  { cat: 'whimsy', q: '如果夜宵有形状，它应该是——',
    opts: [
      { t: '一团热的、模糊的', tags: ['midnight', 'hot', 'messy'], phrase: '它是一团热的、模糊的' },
      { t: '一个小小的、发光的', tags: ['midnight', 'sweet', 'gentle'], phrase: '它是一个小小的、发光的' },
      { t: '一个正在关门的窗口', tags: ['midnight', 'quick', 'street'], phrase: '它是一个正在关门的窗口' }
    ]},

  { cat: 'whimsy', q: '你和朋友各点了一样，都想吃对方的。你——',
    opts: [
      { t: '直接换', tags: ['share', 'lively'], phrase: '你直接换了' },
      { t: '各夹一筷子', tags: ['share', 'gentle'], phrase: '你们各夹了一筷子' },
      { t: '假装不想吃', tags: ['share', 'shy'], phrase: '你假装不想吃' }
    ]},

  { cat: 'whimsy', q: '你的公司发了一份「人生最后一顿饭补贴」，你——',
    opts: [
      { t: '存着，先不花', tags: ['office', 'cheap', 'stubborn'], phrase: '你存着，先不花' },
      { t: '今天就用掉一半', tags: ['office', 'fancy', 'wild'], phrase: '你今天就用掉一半' },
      { t: '请大家一起吃', tags: ['office', 'share', 'lively'], phrase: '你请大家一起吃' }
    ]},

  { cat: 'whimsy', q: '你能让一道菜变得有营养，但你只能选一样。你选——',
    opts: [
      { t: '炸鸡', tags: ['fried', 'meat', 'lively'], phrase: '你选了炸鸡' },
      { t: '泡面', tags: ['carb', 'cheap', 'night'], phrase: '你选了泡面' },
      { t: '奶茶', tags: ['sweet', 'cold'], phrase: '你选了奶茶' }
    ]},

  { cat: 'whimsy', q: '你在食堂捡到一张纸条，上面写着——',
    opts: [
      { t: '「三号窗口今天不要打」', tags: ['canteen', 'brave'], phrase: '纸条写着「三号窗口今天不要打」' },
      { t: '「我也一个人吃」', tags: ['canteen', 'alone', 'gentle'], phrase: '纸条写着「我也一个人吃」' },
      { t: '「帮我占个位」', tags: ['canteen', 'share', 'lively'], phrase: '纸条写着「帮我占个位」' }
    ]},

  { cat: 'whimsy', q: '如果「饿」是一种天气，今天的天气预报是——',
    opts: [
      { t: '局部有阵雨', tags: ['quick', 'gentle'], phrase: '预报说局部有阵雨' },
      { t: '持续高温', tags: ['hot', 'spicy'], phrase: '预报说持续高温' },
      { t: '阴，一直阴着', tags: ['tired', 'alone'], phrase: '预报说阴，一直阴着' }
    ]},

  { cat: 'whimsy', q: '你在国外遇到一个也说中文的陌生人，他第一句话是——',
    opts: [
      { t: '「附近有中餐吗」', tags: ['abroad', 'home', 'quick'], phrase: '他问「附近有中餐吗」' },
      { t: '「一起吃吗」', tags: ['abroad', 'share', 'brave'], phrase: '他说「一起吃吗」' },
      { t: '「你怎么也在这」', tags: ['abroad', 'lively', 'gentle'], phrase: '他说「你怎么也在这」' }
    ]},

  { cat: 'whimsy', q: '如果你的晚饭是一部电影，它大概会是——',
    opts: [
      { t: '一个人吃饭的长镜头', tags: ['alone', 'gentle'], phrase: '它是一部一个人吃饭的长镜头' },
      { t: '一顿吵吵嚷嚷的群戏', tags: ['share', 'lively'], phrase: '它是一顿吵吵嚷嚷的群戏' },
      { t: '三分钟就结束的短片', tags: ['quick', 'office'], phrase: '它是一部三分钟就结束的短片' }
    ]},

  { cat: 'whimsy', q: '你有一个能暂停时间的按钮，你会用它来——',
    opts: [
      { t: '多吃十分钟', tags: ['hot', 'wild'], phrase: '你用它多吃了十分钟' },
      { t: '多睡半小时', tags: ['tired', 'home'], phrase: '你用它多睡了半小时' },
      { t: '就这么坐着', tags: ['alone', 'gentle'], phrase: '你用它就这么坐着' }
    ]},

  { cat: 'whimsy', q: '你的筷子突然有了意识，它最想做——',
    opts: [
      { t: '夹最大那块', tags: ['meat', 'lively'], phrase: '它想夹最大那块' },
      { t: '夹给别人', tags: ['share', 'gentle'], phrase: '它想夹给别人' },
      { t: '放下休息一会儿', tags: ['tired', 'gentle'], phrase: '它想放下休息一会儿' }
    ]},

  { cat: 'whimsy', q: '如果食堂能评星，你会给几星——',
    opts: [
      { t: '三星，能吃饱', tags: ['canteen', 'gentle', 'cheap'], phrase: '你给三星，能吃饱' },
      { t: '一星，但有感情', tags: ['canteen', 'home', 'tired'], phrase: '你给一星，但有感情' },
      { t: '五星，主要给阿姨', tags: ['canteen', 'lively', 'gentle'], phrase: '你给五星，主要给阿姨' }
    ]},

  { cat: 'whimsy', q: '你在深夜看见楼下的店还亮着灯，你会——',
    opts: [
      { t: '下楼去', tags: ['midnight', 'brave', 'street'], phrase: '你下楼去了' },
      { t: '在窗边看一会儿', tags: ['midnight', 'gentle', 'alone'], phrase: '你在窗边看了一会儿' },
      { t: '拉上窗帘', tags: ['midnight', 'stubborn', 'tired'], phrase: '你拉上了窗帘' }
    ]},

  { cat: 'whimsy', q: '你被邀请参加一场只有一个人的宴席，那个人是——',
    opts: [
      { t: '昨天的你', tags: ['gentle', 'tired'], phrase: '那个人是昨天的你' },
      { t: '十年后的你', tags: ['brave', 'fancy'], phrase: '那个人是十年后的你' },
      { t: '一个你编出来的人', tags: ['alone', 'wild'], phrase: '那个人是你编出来的' }
    ]},

  { cat: 'whimsy', q: '如果你能闻到一个人的晚饭，你最想闻——',
    opts: [
      { t: '家人的', tags: ['home', 'gentle'], phrase: '你最想闻家人的晚饭' },
      { t: '陌生人的', tags: ['wild', 'brave'], phrase: '你最想闻陌生人的晚饭' },
      { t: '自己的', tags: ['alone', 'gentle'], phrase: '你最想闻自己的晚饭' }
    ]},

  { cat: 'whimsy', q: '公司发了一台能预测你明天想吃什么的机器，第一天它说——',
    opts: [
      { t: '「跟今天一样」', tags: ['office', 'stubborn', 'quick'], phrase: '它说「跟今天一样」' },
      { t: '「你其实想吃甜的」', tags: ['office', 'sweet', 'gentle'], phrase: '它说「你其实想吃甜的」' },
      { t: '「我也不知道」', tags: ['office', 'wild', 'lively'], phrase: '它说「我也不知道」' }
    ]},

  { cat: 'whimsy', q: '你在国外学会了做一道当地菜，你第一件事是——',
    opts: [
      { t: '做给家里人看视频', tags: ['abroad', 'home', 'share'], phrase: '你做给家里人看视频' },
      { t: '请当地朋友来吃', tags: ['abroad', 'share', 'brave'], phrase: '你请当地朋友来吃' },
      { t: '一个人吃完了', tags: ['abroad', 'alone', 'gentle'], phrase: '你一个人吃完了' }
    ]},

  { cat: 'whimsy', q: '如果每一顿饭都要交一份「味道报告」，你写——',
    opts: [
      { t: '「还行，下次还来」', tags: ['gentle', 'cheap'], phrase: '你写「还行，下次还来」' },
      { t: '「太咸了，但很暖」', tags: ['messy', 'hot', 'gentle'], phrase: '你写「太咸了，但很暖」' },
      { t: '「不想写」', tags: ['tired', 'stubborn'], phrase: '你写「不想写」' }
    ]},

  { cat: 'whimsy', q: '你和朋友抢最后一块，结果它掉在了地上。你——',
    opts: [
      { t: '一起笑出来', tags: ['share', 'lively'], phrase: '你们一起笑了出来' },
      { t: '捡起来吹吹，说还能吃', tags: ['wild', 'messy', 'cheap'], phrase: '你捡起来吹吹，说还能吃' },
      { t: '再点一份', tags: ['share', 'fancy', 'quick'], phrase: '你又点了一份' }
    ]},

  { cat: 'whimsy', q: '食堂的天花板突然投影出你的一生，播到吃饭的部分——',
    opts: [
      { t: '全是同几道菜', tags: ['stubborn', 'cheap'], phrase: '全是同几道菜' },
      { t: '全是一个人', tags: ['alone', 'gentle'], phrase: '全是一个人' },
      { t: '全在赶时间', tags: ['office', 'quick', 'tired'], phrase: '全在赶时间' }
    ]},

  { cat: 'whimsy', q: '你可以给一道菜写一句广告词，你写——',
    opts: [
      { t: '「吃了就知道」', tags: ['quick', 'lively'], phrase: '你写「吃了就知道」' },
      { t: '「不贵，很热」', tags: ['cheap', 'hot'], phrase: '你写「不贵，很热」' },
      { t: '「一个人也值得」', tags: ['alone', 'gentle', 'fancy'], phrase: '你写「一个人也值得」' }
    ]},

  { cat: 'whimsy', q: '如果深夜有一个专属菜单，第一道菜叫——',
    opts: [
      { t: '「别想了」', tags: ['midnight', 'quick', 'gentle'], phrase: '第一道菜叫「别想了」' },
      { t: '「就这一次」', tags: ['midnight', 'wild'], phrase: '第一道菜叫「就这一次」' },
      { t: '「热水」', tags: ['midnight', 'light', 'gentle'], phrase: '第一道菜叫「热水」' }
    ]},

  { cat: 'whimsy', q: '你在一场梦里被要求吃完一座山，山顶是——',
    opts: [
      { t: '一层辣椒', tags: ['spicy', 'wild'], phrase: '山顶是一层辣椒' },
      { t: '一层糖', tags: ['sweet', 'gentle'], phrase: '山顶是一层糖' },
      { t: '一层雪', tags: ['cold', 'gentle'], phrase: '山顶是一层雪' }
    ]},

  { cat: 'whimsy', q: '你的公司食堂和你家厨房互换了，你先去——',
    opts: [
      { t: '食堂，看看有什么', tags: ['office', 'canteen', 'brave'], phrase: '你先去食堂看看' },
      { t: '厨房，给自己做点', tags: ['home', 'hot'], phrase: '你先去厨房给自己做点' },
      { t: '哪儿都不去', tags: ['tired', 'stubborn'], phrase: '你哪儿都不去' }
    ]},

  { cat: 'whimsy', q: '如果「一个人吃饭」有官方名称，你叫它——',
    opts: [
      { t: '「例行维护」', tags: ['alone', 'quick', 'office'], phrase: '你叫它「例行维护」' },
      { t: '「跟自己吃饭」', tags: ['alone', 'gentle'], phrase: '你叫它「跟自己吃饭」' },
      { t: '「我的时间」', tags: ['alone', 'brave'], phrase: '你叫它「我的时间」' }
    ]},

  { cat: 'whimsy', q: '你在国外过第一个春节，桌上只有一样像样的菜。你——',
    opts: [
      { t: '认真摆好，拍张照', tags: ['abroad', 'home', 'gentle'], phrase: '你认真摆好，拍了张照' },
      { t: '叫上认识的人一起', tags: ['abroad', 'share', 'lively'], phrase: '你叫上认识的人一起' },
      { t: '吃完就睡', tags: ['abroad', 'alone', 'tired'], phrase: '你吃完就睡' }
    ]},

  { cat: 'whimsy', q: '如果有一台机器能替你尝味道，你用它来——',
    opts: [
      { t: '先试毒，好吃再吃', tags: ['office', 'brave', 'quick'], phrase: '你先试毒，好吃再吃' },
      { t: '尝别人碗里的', tags: ['share', 'wild', 'lively'], phrase: '你尝别人碗里的' },
      { t: '不用，吃就是吃', tags: ['gentle', 'brave'], phrase: '你说不用，吃就是吃' }
    ]},

  { cat: 'whimsy', q: '你的外卖到了，但袋子上的名字不是你。你——',
    opts: [
      { t: '先吃，反正送错了', tags: ['wild', 'cheap', 'lively'], phrase: '你先吃，反正送错了' },
      { t: '联系骑手换回来', tags: ['gentle', 'brave'], phrase: '你联系骑手换回来' },
      { t: '拍照问群里是谁的', tags: ['share', 'gentle', 'lively'], phrase: '你拍照问群里是谁的' }
    ]},

  { cat: 'whimsy', q: '如果每道菜都有一个性格，你今天最需要的是——',
    opts: [
      { t: '一个安静的', tags: ['gentle', 'light'], phrase: '你最需要一个安静的' },
      { t: '一个吵一点的', tags: ['spicy', 'lively', 'hot'], phrase: '你最需要一个吵一点的' },
      { t: '一个能陪你说话的', tags: ['share', 'gentle', 'hot'], phrase: '你最需要一个能陪你说话的' }
    ]},

  { cat: 'whimsy', q: '你在食堂看见一个人端着盘子在找座位，很像以前的你。你——',
    opts: [
      { t: '招招手，让他过来', tags: ['canteen', 'lively', 'share'], phrase: '你招招手，让他过来' },
      { t: '假装没看见', tags: ['canteen', 'shy'], phrase: '你假装没看见' },
      { t: '吃完快点走，让位子', tags: ['canteen', 'gentle', 'quick'], phrase: '你吃完快点走，让出位子' }
    ]},

  { cat: 'whimsy', q: '如果这顿饭能变成一首歌，它是——',
    opts: [
      { t: '很吵的那种', tags: ['lively', 'street'], phrase: '它是很吵的那种' },
      { t: '只有钢琴的', tags: ['gentle', 'alone'], phrase: '它是只有钢琴的那种' },
      { t: '放到一半就停的', tags: ['quick', 'office'], phrase: '它是放到一半就停的那种' }
    ]},

  { cat: 'whimsy', q: '你在深夜决定给自己做一顿饭，第一个动作是——',
    opts: [
      { t: '打开冰箱', tags: ['midnight', 'home', 'quick'], phrase: '你打开了冰箱' },
      { t: '先洗米', tags: ['midnight', 'home', 'carb'], phrase: '你先洗了米' },
      { t: '又坐回去了', tags: ['midnight', 'tired', 'stubborn'], phrase: '你又坐回去了' }
    ]},

  { cat: 'whimsy', q: '如果「好好吃饭」是一句咒语，念完会发生——',
    opts: [
      { t: '一切都会慢下来', tags: ['gentle', 'hot'], phrase: '一切都会慢下来' },
      { t: '会有人陪你', tags: ['share', 'gentle'], phrase: '会有人陪你' },
      { t: '什么都不发生', tags: ['tired', 'brave'], phrase: '什么都不发生' }
    ]},

  { cat: 'whimsy', q: '你的办公桌抽屉里有一扇小门，通向——',
    opts: [
      { t: '一家永远有热饭的店', tags: ['office', 'hot', 'quick'], phrase: '门后是一家永远有热饭的店' },
      { t: '一片海', tags: ['office', 'brave', 'cold'], phrase: '门后是一片海' },
      { t: '你小时候的房间', tags: ['office', 'home', 'gentle'], phrase: '门后是你小时候的房间' }
    ]},

  { cat: 'whimsy', q: '食堂的阿姨问你要不要「加一勺」，这一勺是——',
    opts: [
      { t: '今天的好运', tags: ['canteen', 'lucky', 'lively'], phrase: '这一勺是今天的好运' },
      { t: '她偷偷留的肉', tags: ['canteen', 'meat', 'gentle'], phrase: '这一勺是她偷偷留的肉' },
      { t: '一句「多吃点」', tags: ['canteen', 'home', 'gentle'], phrase: '这一勺是一句「多吃点」' }
    ]},

  { cat: 'whimsy', q: '你在国外超市看到一瓶标着家乡名字的酱，你——',
    opts: [
      { t: '买两瓶', tags: ['abroad', 'home', 'lively'], phrase: '你买了两瓶' },
      { t: '拿起来放回去，又拿起来', tags: ['abroad', 'home', 'shy'], phrase: '你拿起来放回去，又拿起来' },
      { t: '拍下来发给家里人', tags: ['abroad', 'home', 'share'], phrase: '你拍下来发给家里人' }
    ]},

  { cat: 'whimsy', q: '如果夜宵能许一个愿，你许——',
    opts: [
      { t: '明天不用早起', tags: ['midnight', 'tired', 'home'], phrase: '你许愿明天不用早起' },
      { t: '吃了不长胖', tags: ['midnight', 'fried', 'lively'], phrase: '你许愿吃了不长胖' },
      { t: '再来一份', tags: ['midnight', 'hot', 'wild'], phrase: '你许愿再来一份' }
    ]},

  { cat: 'whimsy', q: '你和朋友同时伸筷子夹最后一块，结果夹在了一起。你——',
    opts: [
      { t: '笑着让他', tags: ['share', 'gentle', 'lively'], phrase: '你笑着让他' },
      { t: '一分为二', tags: ['share', 'gentle', 'quick'], phrase: '你一分为二' },
      { t: '谁先夹到算谁的', tags: ['share', 'wild', 'lively'], phrase: '你说谁先夹到算谁的' }
    ]},

  { cat: 'whimsy', q: '如果你能借走别人一顿饭的记忆，你借——',
    opts: [
      { t: '一顿很热闹的', tags: ['share', 'lively'], phrase: '你借了一顿很热闹的' },
      { t: '一顿只有两个人的', tags: ['gentle', 'alone'], phrase: '你借了一顿只有两个人的' },
      { t: '一顿自己做的', tags: ['home', 'gentle'], phrase: '你借了一顿自己做的' }
    ]},

  { cat: 'whimsy', q: '你的外卖备注栏突然会回应你，今天它写——',
    opts: [
      { t: '「收到，放心」', tags: ['quick', 'gentle'], phrase: '它写「收到，放心」' },
      { t: '「今天辛苦了」', tags: ['tired', 'gentle'], phrase: '它写「今天辛苦了」' },
      { t: '「少放点辣吧」', tags: ['spicy', 'lively'], phrase: '它写「少放点辣吧」' }
    ]},

  { cat: 'whimsy', q: '如果吃饭的时候时间会暂停，你会用来——',
    opts: [
      { t: '慢慢嚼', tags: ['gentle', 'hot'], phrase: '你用来慢慢嚼' },
      { t: '发一会儿呆', tags: ['alone', 'gentle'], phrase: '你用来发一会儿呆' },
      { t: '多看两眼对面的人', tags: ['share', 'gentle'], phrase: '你用来多看两眼对面的人' }
    ]},

  { cat: 'whimsy', q: '你发现自己其实是一碗面的转世，你最想被谁吃——',
    opts: [
      { t: '一个很饿的人', tags: ['hot', 'cheap', 'gentle'], phrase: '你想被一个很饿的人吃掉' },
      { t: '一个懂面的人', tags: ['fancy', 'soup'], phrase: '你想被一个懂面的人吃掉' },
      { t: '一个不着急的人', tags: ['gentle', 'alone'], phrase: '你想被一个不着急的人吃掉' }
    ]}
,

  { cat: 'whimsy', q: '如果这顿饭会给你留一句话再走，你希望是——',
    opts: [
      { t: '「下次还来」', tags: ['lively', 'gentle'], phrase: '它说「下次还来」' },
      { t: '「这次够了」', tags: ['gentle', 'light'], phrase: '它说「这次够了」' },
      { t: '什么也不说', tags: ['alone', 'tired'], phrase: '它什么也不说' }
    ]}
];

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

/* ===========================================================
   数据汇总入口
   -----------------------------------------------------------
   必须在所有分册之后加载。
   =========================================================== */

const QUESTIONS = [].concat(Q_REALITY, Q_HOPE, Q_WHIMSY);

const CARDS = [].concat(
  CARDS_CLASSIC,
  CARDS_SOLO,
  CARDS_OFFICE,
  CARDS_CANTEEN,
  CARDS_ABROAD,
  CARDS_MIDNIGHT,
  CARDS_COMPANY
);

module.exports={QUESTIONS,CARDS,SCENES};