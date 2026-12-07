import type { SystemIconInfo } from '@/core/icon.ts';

import { emojiSymbolToIconId, isEmojiIconId } from '@/lib/emojiSprite.ts';

// The default account icon is the Noto Color Emoji cash icon (💵).
export const DEFAULT_ACCOUNT_ICON_ID = '1000000190';

// Account icons are Noto Color Emoji icons. The keys are the numeric ids
// persisted to the backend (which stores the icon as int64), see
// consts/emojiIconIds.ts for the symbol id <-> numeric id mapping.
export const ALL_ACCOUNT_ICONS: Record<string, SystemIconInfo> = {
    // Cash
    '1000000190': {
        icon: '1000000190' // ne2-xianjin 💵
    },
    '1000000032': {
        icon: '1000000032' // n3-huangjin 💰
    },
    // Bank Service
    '1000000121': {
        icon: '1000000121' // ne-bank 🏦
    },
    '1000000195': {
        icon: '1000000195' // ne2-xyk 💳
    },
    '1000000097': {
        icon: '1000000097' // n3-xinyongka2 💳
    },
    '1000000014': {
        icon: '1000000014' // n3-cunkuan 🏦
    },
    '1000000144': {
        icon: '1000000144' // ne2-fangzu 🏠
    },
    // Finance & Investment
    '1000000163': {
        icon: '1000000163' // ne2-licai 📈
    },
    '1000000026': {
        icon: '1000000026' // n3-gupiao2 📈
    },
    '1000000148': {
        icon: '1000000148' // ne2-gupiao 📊
    },
    '1000000042': {
        icon: '1000000042' // n3-jijin 📊
    },
    '1000000182': {
        icon: '1000000182' // ne2-touzi 💰
    },
    '1000000028': {
        icon: '1000000028' // n3-hongbao2 🧧
    },
    '1000000022': {
        icon: '1000000022' // n3-gongzi 💼
    },
    '1000000005': {
        icon: '1000000005' // n3-baoxiao 🧾
    },
    '1000000082': {
        icon: '1000000082' // n3-shuikuan 📄
    },
    '1000000087': {
        icon: '1000000087' // n3-tuikuan 💸
    },
    '1000000151': {
        icon: '1000000151' // ne2-huikuan 💸
    },
    // Insurance
    '1000000134': {
        icon: '1000000134' // ne2-baoxian 🛡️
    },
    '1000000004': {
        icon: '1000000004' // n3-baoxian2 🛡️
    },
    '1000000000': {
        icon: '1000000000' // n3-anquan 🔒
    },
    // Virtual & E-pay
    '1000000079': {
        icon: '1000000079' // n3-shouji2 📱
    },
    '1000000200': {
        icon: '1000000200' // ne2-yun ☁️
    },
    '1000000152': {
        icon: '1000000152' // ne2-huiyuan 💛
    },
    // Family & Others
    '1000000044': {
        icon: '1000000044' // n3-juhui 🧑‍🤝‍🧑
    },
    '1000000129': {
        icon: '1000000129' // ne-house 🏠
    },
    '1000000036': {
        icon: '1000000036' // n3-jiangjin 🏆
    },
    '1000000106': {
        icon: '1000000106' // n3-youjian ✉️
    },
    '1000000159': {
        icon: '1000000159' // ne2-juanzeng 💝
    },
    '1000000018': {
        icon: '1000000018' // n3-ditu 🗺️
    },
    '1000000130': {
        icon: '1000000130' // ne-other ❓
    }
};

export const DEFAULT_ACCOUNT_ICON: SystemIconInfo = ALL_ACCOUNT_ICONS[DEFAULT_ACCOUNT_ICON_ID] as SystemIconInfo;

// Maps legacy Line Awesome account icon ids (stored in existing user data)
// to Noto Color Emoji symbol ids, so old accounts also render emoji icons.
// Symbol ids are resolved by lib/emojiSprite.ts.
export const LEGACY_ACCOUNT_ICON_ID_TO_EMOJI_SYMBOL: Record<string, string> = {
    // 1 - 99 : Cash Symbols
    '1': 'ne2-xianjin',
    '10': 'n3-huangjin',
    '20': 'ne2-xianjin',
    '30': 'n3-huangjin',
    // 100 - 199 : Bank Service Symbols
    '100': 'ne2-xyk',
    '110': 'n3-baoxiao',
    // 500 - 999 : Other Symbols
    '500': 'n3-shouji2',
    '510': 'n3-menpiao',
    '520': 'n3-youjian',
    '530': 'n3-bao',
    '540': 'ne2-juanzeng',
    '560': 'ne2-baoxian',
    '600': 'n3-huiyi',
    '601': 'n3-huiyi',
    '700': 'n3-shuikuan',
    '701': 'n3-baoxiao',
    '800': 'ne2-licai',
    '801': 'ne2-licai',
    '900': 'n3-juhui',
    '901': 'n3-juhui',
    '910': 'ne-house',
    '911': 'ne2-fangzu',
    '912': 'ne2-fangzu',
    '990': 'n3-ditu',
    // 1000 - 1999 : Currency Symbols
    '1000': 'ne2-xianjin',
    '1001': 'ne2-xianjin',
    '1002': 'ne2-xianjin',
    '1003': 'ne2-xianjin',
    '1004': 'ne2-xianjin',
    '1005': 'ne2-xianjin',
    '1006': 'ne2-xianjin',
    '1007': 'ne2-xianjin',
    '1008': 'ne2-xianjin',
    '1009': 'ne2-xianjin',
    '1500': 'n3-huangjin',
    '1501': 'n3-huangjin',
    // 5000 - 5999 : Credit Card Brand Symbols
    '5000': 'ne2-xyk',
    '5001': 'ne2-xyk',
    '5002': 'ne2-xyk',
    '5100': 'ne2-xyk',
    '5200': 'ne2-xyk',
    '5300': 'ne2-xyk',
    // 8000 - 8999 : E-pay Brand Symbols
    '8000': 'n3-shouji2',
    '8100': 'n3-shouji2',
    '8101': 'n3-shouji2',
    '8200': 'n3-shouji2',
    '8201': 'n3-shouji2',
    '8300': 'n3-shouji2',
    '8301': 'n3-shouji2',
    '8302': 'n3-shouji2',
    '8303': 'n3-shouji2'
};

export const DEFAULT_CATEGORY_ICON_ID = '1000000130';
export const AUTOMATICALLY_CREATED_CATEGORY_ICON_ID = '1000000130';

// Category icons are Noto Color Emoji icons. The keys are the numeric ids
// persisted to the backend (which stores the icon as int64), see
// consts/emojiIconIds.ts for the symbol id <-> numeric id mapping.
export const ALL_CATEGORY_ICONS: Record<string, SystemIconInfo> = {
    '1000000121': {
        icon: '1000000121' // ne-bank
    },
    '1000000122': {
        icon: '1000000122' // ne-bus
    },
    '1000000123': {
        icon: '1000000123' // ne-car
    },
    '1000000124': {
        icon: '1000000124' // ne-daily
    },
    '1000000125': {
        icon: '1000000125' // ne-drink
    },
    '1000000126': {
        icon: '1000000126' // ne-food
    },
    '1000000127': {
        icon: '1000000127' // ne-fun
    },
    '1000000128': {
        icon: '1000000128' // ne-health
    },
    '1000000129': {
        icon: '1000000129' // ne-house
    },
    '1000000130': {
        icon: '1000000130' // ne-other
    },
    '1000000131': {
        icon: '1000000131' // ne-shop
    },
    '1000000132': {
        icon: '1000000132' // ne-sub
    },
    '1000000133': {
        icon: '1000000133' // ne2-baojian
    },
    '1000000134': {
        icon: '1000000134' // ne2-baoxian
    },
    '1000000135': {
        icon: '1000000135' // ne2-canyin
    },
    '1000000136': {
        icon: '1000000136' // ne2-chaoshi
    },
    '1000000137': {
        icon: '1000000137' // ne2-chongdian
    },
    '1000000138': {
        icon: '1000000138' // ne2-chongwu
    },
    '1000000139': {
        icon: '1000000139' // ne2-dache
    },
    '1000000140': {
        icon: '1000000140' // ne2-dianfei
    },
    '1000000141': {
        icon: '1000000141' // ne2-dianying
    },
    '1000000142': {
        icon: '1000000142' // ne2-ditie
    },
    '1000000143': {
        icon: '1000000143' // ne2-eye
    },
    '1000000144': {
        icon: '1000000144' // ne2-fangzu
    },
    '1000000145': {
        icon: '1000000145' // ne2-feiji
    },
    '1000000146': {
        icon: '1000000146' // ne2-fuzhuang
    },
    '1000000147': {
        icon: '1000000147' // ne2-gongjiao
    },
    '1000000148': {
        icon: '1000000148' // ne2-gupiao
    },
    '1000000149': {
        icon: '1000000149' // ne2-hongbao
    },
    '1000000150': {
        icon: '1000000150' // ne2-huafei
    },
    '1000000151': {
        icon: '1000000151' // ne2-huikuan
    },
    '1000000152': {
        icon: '1000000152' // ne2-huiyuan
    },
    '1000000153': {
        icon: '1000000153' // ne2-huoche
    },
    '1000000154': {
        icon: '1000000154' // ne2-jiafang
    },
    '1000000155': {
        icon: '1000000155' // ne2-jiaju
    },
    '1000000156': {
        icon: '1000000156' // ne2-jianshen
    },
    '1000000157': {
        icon: '1000000157' // ne2-jiayou
    },
    '1000000158': {
        icon: '1000000158' // ne2-jiazhuang
    },
    '1000000159': {
        icon: '1000000159' // ne2-juanzeng
    },
    '1000000160': {
        icon: '1000000160' // ne2-kafei
    },
    '1000000161': {
        icon: '1000000161' // ne2-kuandai
    },
    '1000000162': {
        icon: '1000000162' // ne2-lajidai
    },
    '1000000163': {
        icon: '1000000163' // ne2-licai
    },
    '1000000164': {
        icon: '1000000164' // ne2-lingshi
    },
    '1000000165': {
        icon: '1000000165' // ne2-liwu
    },
    '1000000166': {
        icon: '1000000166' // ne2-lvyou
    },
    '1000000167': {
        icon: '1000000167' // ne2-meizhuang
    },
    '1000000168': {
        icon: '1000000168' // ne2-menzhen
    },
    '1000000169': {
        icon: '1000000169' // ne2-music
    },
    '1000000170': {
        icon: '1000000170' // ne2-naicha
    },
    '1000000171': {
        icon: '1000000171' // ne2-qita
    },
    '1000000172': {
        icon: '1000000172' // ne2-qiulei
    },
    '1000000173': {
        icon: '1000000173' // ne2-ranqi
    },
    '1000000174': {
        icon: '1000000174' // ne2-ruanjian
    },
    '1000000175': {
        icon: '1000000175' // ne2-saochu
    },
    '1000000176': {
        icon: '1000000176' // ne2-shuifei
    },
    '1000000177': {
        icon: '1000000177' // ne2-shuiguo
    },
    '1000000178': {
        icon: '1000000178' // ne2-shuma
    },
    '1000000179': {
        icon: '1000000179' // ne2-tijian
    },
    '1000000180': {
        icon: '1000000180' // ne2-tingche
    },
    '1000000181': {
        icon: '1000000181' // ne2-tongzhuang
    },
    '1000000182': {
        icon: '1000000182' // ne2-touzi
    },
    '1000000183': {
        icon: '1000000183' // ne2-video
    },
    '1000000184': {
        icon: '1000000184' // ne2-waimai
    },
    '1000000185': {
        icon: '1000000185' // ne2-wancan
    },
    '1000000186': {
        icon: '1000000186' // ne2-wangyue
    },
    '1000000187': {
        icon: '1000000187' // ne2-weixiu
    },
    '1000000188': {
        icon: '1000000188' // ne2-wucan
    },
    '1000000189': {
        icon: '1000000189' // ne2-wuye
    },
    '1000000190': {
        icon: '1000000190' // ne2-xianjin
    },
    '1000000191': {
        icon: '1000000191' // ne2-xiaofei
    },
    '1000000192': {
        icon: '1000000192' // ne2-xiebao
    },
    '1000000193': {
        icon: '1000000193' // ne2-xihu
    },
    '1000000194': {
        icon: '1000000194' // ne2-xiyij
    },
    '1000000195': {
        icon: '1000000195' // ne2-xyk
    },
    '1000000196': {
        icon: '1000000196' // ne2-yachi
    },
    '1000000197': {
        icon: '1000000197' // ne2-yanchang
    },
    '1000000198': {
        icon: '1000000198' // ne2-yaopin
    },
    '1000000199': {
        icon: '1000000199' // ne2-youxi
    },
    '1000000200': {
        icon: '1000000200' // ne2-yun
    },
    '1000000201': {
        icon: '1000000201' // ne2-yundong
    },
    '1000000202': {
        icon: '1000000202' // ne2-zaocan
    },
    '1000000203': {
        icon: '1000000203' // ne2-zhi
    },
    '1000000204': {
        icon: '1000000204' // ne2-zhubao
    },
    '1000000205': {
        icon: '1000000205' // ne2-zhushe
    },
    '1000000000': {
        icon: '1000000000' // n3-anquan
    },
    '1000000001': {
        icon: '1000000001' // n3-baijiu
    },
    '1000000002': {
        icon: '1000000002' // n3-banjia
    },
    '1000000003': {
        icon: '1000000003' // n3-bao
    },
    '1000000004': {
        icon: '1000000004' // n3-baoxian2
    },
    '1000000005': {
        icon: '1000000005' // n3-baoxiao
    },
    '1000000006': {
        icon: '1000000006' // n3-beibao
    },
    '1000000007': {
        icon: '1000000007' // n3-cangshu
    },
    '1000000008': {
        icon: '1000000008' // n3-caomei
    },
    '1000000009': {
        icon: '1000000009' // n3-cha
    },
    '1000000010': {
        icon: '1000000010' // n3-chengzi
    },
    '1000000011': {
        icon: '1000000011' // n3-chongwu2
    },
    '1000000012': {
        icon: '1000000012' // n3-chuan
    },
    '1000000013': {
        icon: '1000000013' // n3-compass
    },
    '1000000014': {
        icon: '1000000014' // n3-cunkuan
    },
    '1000000015': {
        icon: '1000000015' // n3-dangao
    },
    '1000000016': {
        icon: '1000000016' // n3-diannao
    },
    '1000000017': {
        icon: '1000000017' // n3-diaoyu
    },
    '1000000018': {
        icon: '1000000018' // n3-ditu
    },
    '1000000019': {
        icon: '1000000019' // n3-erji
    },
    '1000000020': {
        icon: '1000000020' // n3-ertong
    },
    '1000000021': {
        icon: '1000000021' // n3-gongyuan
    },
    '1000000022': {
        icon: '1000000022' // n3-gongzi
    },
    '1000000023': {
        icon: '1000000023' // n3-gouwu2
    },
    '1000000024': {
        icon: '1000000024' // n3-gouwu3
    },
    '1000000025': {
        icon: '1000000025' // n3-guoqing
    },
    '1000000026': {
        icon: '1000000026' // n3-gupiao2
    },
    '1000000027': {
        icon: '1000000027' // n3-hanbao
    },
    '1000000028': {
        icon: '1000000028' // n3-hongbao2
    },
    '1000000029': {
        icon: '1000000029' // n3-hongjiu
    },
    '1000000030': {
        icon: '1000000030' // n3-hotel
    },
    '1000000031': {
        icon: '1000000031' // n3-huahua
    },
    '1000000032': {
        icon: '1000000032' // n3-huangjin
    },
    '1000000033': {
        icon: '1000000033' // n3-huiyi
    },
    '1000000034': {
        icon: '1000000034' // n3-huoguo2
    },
    '1000000035': {
        icon: '1000000035' // n3-huojian
    },
    '1000000036': {
        icon: '1000000036' // n3-jiangjin
    },
    '1000000037': {
        icon: '1000000037' // n3-jianshen2
    },
    '1000000038': {
        icon: '1000000038' // n3-jiaoyu
    },
    '1000000039': {
        icon: '1000000039' // n3-jiaozi
    },
    '1000000040': {
        icon: '1000000040' // n3-jiehun
    },
    '1000000041': {
        icon: '1000000041' // n3-jiezhi
    },
    '1000000042': {
        icon: '1000000042' // n3-jijin
    },
    '1000000043': {
        icon: '1000000043' // n3-jipiao
    },
    '1000000044': {
        icon: '1000000044' // n3-juhui
    },
    '1000000045': {
        icon: '1000000045' // n3-kele
    },
    '1000000046': {
        icon: '1000000046' // n3-lanqiu
    },
    '1000000047': {
        icon: '1000000047' // n3-liwu2
    },
    '1000000048': {
        icon: '1000000048' // n3-luggage
    },
    '1000000049': {
        icon: '1000000049' // n3-mangguo
    },
    '1000000050': {
        icon: '1000000050' // n3-mao
    },
    '1000000051': {
        icon: '1000000051' // n3-massage
    },
    '1000000052': {
        icon: '1000000052' // n3-meifa
    },
    '1000000053': {
        icon: '1000000053' // n3-meijia
    },
    '1000000054': {
        icon: '1000000054' // n3-menpiao
    },
    '1000000055': {
        icon: '1000000055' // n3-mianbao
    },
    '1000000056': {
        icon: '1000000056' // n3-miaotiao
    },
    '1000000057': {
        icon: '1000000057' // n3-motuo
    },
    '1000000058': {
        icon: '1000000058' // n3-naizui
    },
    '1000000059': {
        icon: '1000000059' // n3-niao
    },
    '1000000060': {
        icon: '1000000060' // n3-niunai
    },
    '1000000061': {
        icon: '1000000061' // n3-paobu
    },
    '1000000062': {
        icon: '1000000062' // n3-penzai
    },
    '1000000063': {
        icon: '1000000063' // n3-pijiu
    },
    '1000000064': {
        icon: '1000000064' // n3-pingguo
    },
    '1000000065': {
        icon: '1000000065' // n3-pingpang
    },
    '1000000066': {
        icon: '1000000066' // n3-pisa
    },
    '1000000067': {
        icon: '1000000067' // n3-putao
    },
    '1000000068': {
        icon: '1000000068' // n3-qianbi
    },
    '1000000069': {
        icon: '1000000069' // n3-qiaokeli
    },
    '1000000070': {
        icon: '1000000070' // n3-qiche2
    },
    '1000000071': {
        icon: '1000000071' // n3-qingke
    },
    '1000000072': {
        icon: '1000000072' // n3-qita2
    },
    '1000000073': {
        icon: '1000000073' // n3-scooter
    },
    '1000000074': {
        icon: '1000000074' // n3-shaokao2
    },
    '1000000075': {
        icon: '1000000075' // n3-shatan
    },
    '1000000076': {
        icon: '1000000076' // n3-shequ
    },
    '1000000077': {
        icon: '1000000077' // n3-shiti
    },
    '1000000078': {
        icon: '1000000078' // n3-shoubiao
    },
    '1000000079': {
        icon: '1000000079' // n3-shouji2
    },
    '1000000080': {
        icon: '1000000080' // n3-shousi
    },
    '1000000081': {
        icon: '1000000081' // n3-shouti
    },
    '1000000082': {
        icon: '1000000082' // n3-shuikuan
    },
    '1000000083': {
        icon: '1000000083' // n3-sijia
    },
    '1000000084': {
        icon: '1000000084' // n3-sleep
    },
    '1000000085': {
        icon: '1000000085' // n3-tangguo
    },
    '1000000086': {
        icon: '1000000086' // n3-tingche2
    },
    '1000000087': {
        icon: '1000000087' // n3-tuikuan
    },
    '1000000088': {
        icon: '1000000088' // n3-tushu
    },
    '1000000089': {
        icon: '1000000089' // n3-tuzi
    },
    '1000000090': {
        icon: '1000000090' // n3-waimai3
    },
    '1000000091': {
        icon: '1000000091' // n3-wangqiu
    },
    '1000000092': {
        icon: '1000000092' // n3-weixiu2
    },
    '1000000093': {
        icon: '1000000093' // n3-wifi
    },
    '1000000094': {
        icon: '1000000094' // n3-wugui
    },
    '1000000095': {
        icon: '1000000095' // n3-xiangji
    },
    '1000000096': {
        icon: '1000000096' // n3-xiangjiao
    },
    '1000000097': {
        icon: '1000000097' // n3-xinyongka2
    },
    '1000000098': {
        icon: '1000000098' // n3-xuexiao
    },
    '1000000099': {
        icon: '1000000099' // n3-xueyou
    },
    '1000000100': {
        icon: '1000000100' // n3-yachi2
    },
    '1000000101': {
        icon: '1000000101' // n3-yanjing
    },
    '1000000102': {
        icon: '1000000102' // n3-yanqing
    },
    '1000000103': {
        icon: '1000000103' // n3-yinger
    },
    '1000000104': {
        icon: '1000000104' // n3-yisheng
    },
    '1000000105': {
        icon: '1000000105' // n3-yiyuan
    },
    '1000000106': {
        icon: '1000000106' // n3-youjian
    },
    '1000000107': {
        icon: '1000000107' // n3-youling
    },
    '1000000108': {
        icon: '1000000108' // n3-youxi2
    },
    '1000000109': {
        icon: '1000000109' // n3-youyong
    },
    '1000000110': {
        icon: '1000000110' // n3-yu
    },
    '1000000111': {
        icon: '1000000111' // n3-yujia
    },
    '1000000112': {
        icon: '1000000112' // n3-yumaoqiu
    },
    '1000000113': {
        icon: '1000000113' // n3-yunku
    },
    '1000000114': {
        icon: '1000000114' // n3-yusan
    },
    '1000000115': {
        icon: '1000000115' // n3-zhenshan
    },
    '1000000116': {
        icon: '1000000116' // n3-zhibo
    },
    '1000000117': {
        icon: '1000000117' // n3-zhouqi
    },
    '1000000118': {
        icon: '1000000118' // n3-zixing2
    },
    '1000000119': {
        icon: '1000000119' // n3-zuoye
    },
    '1000000120': {
        icon: '1000000120' // n3-zuqiu
    }
};

export const DEFAULT_CATEGORY_ICON: SystemIconInfo = ALL_CATEGORY_ICONS[DEFAULT_CATEGORY_ICON_ID] as SystemIconInfo;

// Maps legacy Line Awesome category icon ids (stored in existing user data)
// to Noto Color Emoji symbol ids, so old categories also render emoji icons.
// Symbol ids are resolved by lib/emojiSprite.ts.
export const LEGACY_CATEGORY_ICON_ID_TO_EMOJI_SYMBOL: Record<string, string> = {
    // 1 - 99 : Expense - Food & Drink
    '1': 'ne-food',
    '2': 'ne2-canyin',
    '10': 'n3-hanbao',
    '11': 'n3-pisa',
    '12': 'n3-hanbao',
    '13': 'n3-mianbao',
    '30': 'ne2-kafei',
    '31': 'ne2-kafei',
    '32': 'n3-hongjiu',
    '40': 'n3-pijiu',
    '41': 'n3-hongjiu',
    '42': 'n3-hongjiu',
    '43': 'n3-hongjiu',
    '44': 'n3-baijiu',
    '60': 'n3-pingguo',
    '61': 'n3-chengzi',
    '70': 'n3-dangao',
    '71': 'n3-tangguo',
    '72': 'n3-tangguo',
    // 100 - 199 : Expense - Clothing & Appearance
    '100': 'ne2-fuzhuang',
    '110': 'ne2-fuzhuang',
    '130': 'ne2-fuzhuang',
    '140': 'ne2-fuzhuang',
    '150': 'ne2-xiebao',
    '170': 'ne2-zhubao',
    '171': 'n3-jiezhi',
    '180': 'ne2-meizhuang',
    '190': 'n3-meifa',
    // 200 - 299 : Expense - Houseware
    '200': 'ne-house',
    '201': 'ne-shop',
    '202': 'ne2-chaoshi',
    '210': 'ne2-zhi',
    '211': 'n3-yusan',
    '212': 'n3-yinger',
    '220': 'ne2-jiaju',
    '221': 'n3-sleep',
    '222': 'ne2-jiaju',
    '223': 'ne2-xihu',
    '224': 'ne2-zhi',
    '230': 'ne2-chongdian',
    '231': 'ne2-dianfei',
    '232': 'ne2-chongdian',
    '240': 'n3-xiangji',
    '241': 'n3-diannao',
    '250': 'ne2-weixiu',
    '251': 'ne2-weixiu',
    '252': 'ne2-weixiu',
    '253': 'ne2-jiazhuang',
    '260': 'ne2-saochu',
    '270': 'ne2-shuifei',
    '271': 'ne2-ranqi',
    '290': 'n3-baoxiao',
    // 300 - 399 : Expense - Transportation
    '300': 'ne2-ditie',
    '310': 'ne2-gongjiao',
    '311': 'ne2-gongjiao',
    '320': 'ne2-dache',
    '330': 'ne-car',
    '331': 'ne-car',
    '332': 'n3-banjia',
    '333': 'n3-motuo',
    '340': 'ne2-jiayou',
    '341': 'ne2-jiayou',
    '342': 'ne2-jiayou',
    '343': 'ne2-chongdian',
    '350': 'n3-zixing2',
    '351': 'n3-motuo',
    '370': 'ne2-huoche',
    '380': 'n3-chuan',
    '390': 'ne2-feiji',
    '391': 'ne2-feiji',
    // 400 - 499 : Expense - Communication
    '400': 'ne2-huafei',
    '410': 'ne2-huafei',
    '420': 'n3-shouji2',
    '421': 'n3-shouji2',
    '430': 'n3-diannao',
    '431': 'n3-diannao',
    '440': 'n3-wifi',
    '441': 'n3-wifi',
    '442': 'n3-wifi',
    '443': 'ne2-kuandai',
    '450': 'ne2-video',
    '451': 'ne2-video',
    '460': 'n3-youjian',
    '470': 'ne2-waimai',
    '471': 'ne2-waimai',
    '480': 'ne2-waimai',
    '490': 'ne2-ruanjian',
    // 500 - 599 : Expense - Entertainment
    '500': 'ne-fun',
    '510': 'n3-jianshen2',
    '511': 'n3-paobu',
    '512': 'n3-paobu',
    '513': 'n3-youyong',
    '514': 'n3-zixing2',
    '515': 'n3-xueyou',
    '516': 'n3-xueyou',
    '517': 'n3-xueyou',
    '518': 'n3-zhenshan',
    '519': 'n3-compass',
    '520': 'n3-zuqiu',
    '521': 'n3-lanqiu',
    '522': 'n3-zuqiu',
    '523': 'ne2-qiulei',
    '524': 'ne2-qiulei',
    '530': 'n3-pingpang',
    '531': 'ne2-qiulei',
    '532': 'ne2-qiulei',
    '540': 'ne2-yanchang',
    '541': 'ne2-music',
    '542': 'ne2-music',
    '550': 'ne2-dianying',
    '551': 'ne2-music',
    '552': 'ne2-video',
    '553': 'ne2-music',
    '554': 'n3-erji',
    '555': 'ne2-youxi',
    '560': 'ne2-youxi',
    '561': 'ne-other',
    '562': 'ne2-youxi',
    '563': 'ne2-youxi',
    '564': 'ne2-youxi',
    '565': 'ne2-youxi',
    '570': 'ne2-huiyuan',
    '571': 'ne2-music',
    '580': 'ne2-chongwu',
    '581': 'n3-yu',
    '582': 'n3-niao',
    '583': 'n3-mao',
    '589': 'ne2-chongwu',
    '590': 'n3-shatan',
    '591': 'n3-youyong',
    '592': 'ne2-lvyou',
    '593': 'ne2-xihu',
    '594': 'ne2-lvyou',
    '595': 'n3-zhenshan',
    '596': 'ne2-lvyou',
    '597': 'n3-hotel',
    '599': 'n3-luggage',
    // 600 - 699 : Expense - Education & Studying
    '600': 'n3-tushu',
    '610': 'n3-tushu',
    '611': 'n3-tushu',
    '620': 'n3-tushu',
    '640': 'n3-jiaoyu',
    '660': 'n3-jiaoyu',
    '680': 'n3-jiangjin',
    // 700 - 799 : Expense - Gifts & Donations
    '700': 'n3-juhui',
    '710': 'ne2-liwu',
    '711': 'n3-liwu2',
    '720': 'n3-dangao',
    '760': 'n3-liwu2',
    '780': 'ne2-juanzeng',
    // 800 - 899 : Expense - Medical & Healthcare
    '800': 'ne-health',
    '810': 'n3-yiyuan',
    '811': 'n3-yiyuan',
    '820': 'n3-yisheng',
    '821': 'n3-yisheng',
    '840': 'n3-yisheng',
    '850': 'ne2-zhushe',
    '860': 'ne2-yaopin',
    '861': 'ne2-yaopin',
    '862': 'ne2-yaopin',
    '863': 'ne2-menzhen',
    '870': 'ne2-tijian',
    '880': 'n3-yanjing',
    '881': 'ne2-tijian',
    '890': 'ne2-tijian',
    '891': 'ne2-tijian',
    '892': 'ne2-menzhen',
    '893': 'ne2-yaopin',
    // 900 - 999 : Expense - Finance & Insurance
    '900': 'ne-bank',
    '910': 'n3-huangjin',
    '920': 'n3-baoxiao',
    '930': 'ne2-xianjin',
    '950': 'n3-shuikuan',
    '960': 'n3-baoxiao',
    '970': 'ne2-licai',
    '980': 'ne2-xyk',
    '981': 'n3-huangjin',
    '990': 'ne2-baoxian',
    // 1000 - 1999 : Expense - Miscellaneous
    '1000': 'n3-qianbi',
    '1010': 'ne-other',
    '1020': 'ne2-ruanjian',
    '1021': 'ne2-ruanjian',
    '1022': 'ne2-ruanjian',
    '1023': 'ne2-ruanjian',
    '1024': 'ne2-ruanjian',
    '1025': 'ne2-ruanjian',
    '1026': 'ne2-ruanjian',
    '1027': 'ne2-ruanjian',
    '1100': 'n3-huahua',
    // 2000 - 2099 : Income - Occupational Earnings
    '2000': 'n3-gongzi',
    '2010': 'ne2-xianjin',
    '2020': 'n3-jiangjin',
    '2021': 'n3-jiangjin',
    '2080': 'n3-gongzi',
    // 2000 - 2099 : Income - Finance & Investment
    '2100': 'ne2-licai',
    '2101': 'n3-gupiao2',
    // 3000 - 3999 : Income - Miscellaneous
    '3010': 'n3-hongbao2',
    '3100': 'ne2-huikuan',
    // 4000 - 4099 : Transfer
    '4000': 'ne2-huikuan',
    '4900': 'ne2-huikuan',
    // 5000 - 5999 : Miscellaneous
    '5000': 'ne-other',
    '5010': 'ne-other',
    '5020': 'ne-other',
    '5030': 'n3-zuoye',
    '5040': 'ne2-lajidai',
    '5050': 'ne2-saochu',
    '5100': 'ne-shop',
    '5101': 'ne-shop',
    '5102': 'ne-shop',
    '5200': 'ne2-xianjin',
    // 6000 - 9999 : Brands
    '6000': 'n3-gouwu2',
    '6001': 'n3-gouwu2',
    '6010': 'n3-shouji2',
    '6100': 'n3-shouji2',
    '6101': 'n3-shouji2',
    '6200': 'n3-diannao',
    '6300': 'n3-gongzi',
    '6400': 'ne2-dache',
    '6410': 'n3-hotel',
    '6500': 'ne2-waimai',
    '6501': 'ne2-waimai',
    '6502': 'ne2-waimai',
    '6503': 'ne2-waimai',
    '7000': 'ne2-youxi',
    '7001': 'ne2-youxi',
    '7100': 'ne2-youxi',
    '7200': 'ne2-video',
    '7300': 'ne2-music',
    '7301': 'ne2-music',
    '8000': 'n3-zuoye',
    '8100': 'ne2-meizhuang',
    '9000': 'ne2-yun',
    '9001': 'ne2-yun',
    '9002': 'ne2-yun',
    '9100': 'ne2-ruanjian',
    '9101': 'ne2-ruanjian'
};

// Normalizes a persisted system icon id to the current emoji numeric id.
// Legacy Line Awesome ids are mapped through LEGACY_*_ICON_ID_TO_EMOJI_SYMBOL;
// ids that are already emoji ids or unknown values pass through unchanged.
function resolveLegacyIconId(iconId: string, legacyIconIdToEmojiSymbol: Record<string, string>): string {
    if (isEmojiIconId(iconId)) {
        return iconId;
    }

    const symbolId = legacyIconIdToEmojiSymbol[iconId];

    if (typeof symbolId === 'string') {
        return emojiSymbolToIconId(symbolId);
    }

    return iconId;
}

export function resolveSystemAccountIconId(iconId: string): string {
    return resolveLegacyIconId(iconId, LEGACY_ACCOUNT_ICON_ID_TO_EMOJI_SYMBOL);
}

export function resolveSystemCategoryIconId(iconId: string): string {
    return resolveLegacyIconId(iconId, LEGACY_CATEGORY_ICON_ID_TO_EMOJI_SYMBOL);
}
