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
