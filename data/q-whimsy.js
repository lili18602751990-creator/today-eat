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
