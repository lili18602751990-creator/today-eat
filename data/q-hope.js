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
