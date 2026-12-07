// Direction A (Duolingo-style) category taxonomy.
// Source of truth: 原型/方向A-多邻国活力风-图标风格/burnless-方向A-图标风格.html
// Expense: 10 primary x 73 secondary, all icons are Noto Color Emoji symbol ids
// (ne-*, ne2-*, n3-*) resolved by lib/emojiSprite.ts.
// Income / Transfer reuse the same emoji icon set for visual consistency.

export interface DirectionACategory {
    readonly key: string;
    readonly name: string;
    readonly color: string;
    readonly icon: string;
    readonly subCategories: DirectionASubCategory[];
}

export interface DirectionASubCategory {
    readonly key: string;
    readonly name: string;
    readonly icon: string;
}

export const DIRECTION_A_EXPENSE_CATEGORIES: DirectionACategory[] = [
    {
        "key": "food",
        "name": "餐饮",
        "color": "ff6b22",
        "icon": "ne-food",
        "subCategories": [
            {
                "key": "zaocan",
                "name": "早餐",
                "icon": "ne2-zaocan"
            },
            {
                "key": "wucan",
                "name": "午餐",
                "icon": "ne2-wucan"
            },
            {
                "key": "wancan",
                "name": "晚餐",
                "icon": "ne2-wancan"
            },
            {
                "key": "waimai",
                "name": "外卖",
                "icon": "ne2-waimai"
            },
            {
                "key": "naicha",
                "name": "奶茶",
                "icon": "ne2-naicha"
            },
            {
                "key": "kafei",
                "name": "咖啡",
                "icon": "ne2-kafei"
            },
            {
                "key": "shuiguo",
                "name": "水果",
                "icon": "ne2-shuiguo"
            },
            {
                "key": "lingshi",
                "name": "零食",
                "icon": "ne2-lingshi"
            }
        ]
    },
    {
        "key": "trans",
        "name": "交通",
        "color": "2196f3",
        "icon": "ne-bus",
        "subCategories": [
            {
                "key": "ditie",
                "name": "地铁",
                "icon": "ne2-ditie"
            },
            {
                "key": "gongjiao",
                "name": "公交",
                "icon": "ne2-gongjiao"
            },
            {
                "key": "wangyue",
                "name": "网约车",
                "icon": "ne2-wangyue"
            },
            {
                "key": "dache",
                "name": "打车",
                "icon": "ne2-dache"
            },
            {
                "key": "huoche",
                "name": "火车",
                "icon": "ne2-huoche"
            },
            {
                "key": "feiji",
                "name": "飞机",
                "icon": "ne2-feiji"
            },
            {
                "key": "jiayou",
                "name": "加油",
                "icon": "ne2-jiayou"
            },
            {
                "key": "tingche",
                "name": "停车",
                "icon": "ne2-tingche"
            }
        ]
    },
    {
        "key": "shop",
        "name": "购物",
        "color": "9c27b0",
        "icon": "ne-shop",
        "subCategories": [
            {
                "key": "fuzhuang",
                "name": "服饰",
                "icon": "ne2-fuzhuang"
            },
            {
                "key": "xiebao",
                "name": "鞋包",
                "icon": "ne2-xiebao"
            },
            {
                "key": "meizhuang",
                "name": "美妆",
                "icon": "ne2-meizhuang"
            },
            {
                "key": "shuma",
                "name": "数码",
                "icon": "ne2-shuma"
            },
            {
                "key": "jiaju",
                "name": "家居",
                "icon": "ne2-jiaju"
            },
            {
                "key": "chaoshi",
                "name": "商超",
                "icon": "ne2-chaoshi"
            },
            {
                "key": "tongzhuang",
                "name": "童装",
                "icon": "ne2-tongzhuang"
            },
            {
                "key": "zhubao",
                "name": "珠宝",
                "icon": "ne2-zhubao"
            }
        ]
    },
    {
        "key": "house",
        "name": "居住",
        "color": "673ab7",
        "icon": "ne-house",
        "subCategories": [
            {
                "key": "fangzu",
                "name": "房租",
                "icon": "ne2-fangzu"
            },
            {
                "key": "shuifei",
                "name": "水费",
                "icon": "ne2-shuifei"
            },
            {
                "key": "dianfei",
                "name": "电费",
                "icon": "ne2-dianfei"
            },
            {
                "key": "ranqi",
                "name": "燃气",
                "icon": "ne2-ranqi"
            },
            {
                "key": "wuye",
                "name": "物业",
                "icon": "ne2-wuye"
            },
            {
                "key": "jiazhuang",
                "name": "家装",
                "icon": "ne2-jiazhuang"
            },
            {
                "key": "weixiu",
                "name": "维修",
                "icon": "ne2-weixiu"
            },
            {
                "key": "jiafang",
                "name": "房贷",
                "icon": "ne2-jiafang"
            }
        ]
    },
    {
        "key": "fun",
        "name": "娱乐",
        "color": "ff9500",
        "icon": "ne-fun",
        "subCategories": [
            {
                "key": "dianying",
                "name": "电影",
                "icon": "ne2-dianying"
            },
            {
                "key": "yanchang",
                "name": "演出",
                "icon": "ne2-yanchang"
            },
            {
                "key": "youxi",
                "name": "游戏",
                "icon": "ne2-youxi"
            },
            {
                "key": "yundong",
                "name": "运动",
                "icon": "ne2-yundong"
            },
            {
                "key": "qiulei",
                "name": "球类",
                "icon": "ne2-qiulei"
            },
            {
                "key": "lvyou",
                "name": "旅游",
                "icon": "ne2-lvyou"
            },
            {
                "key": "jianshen",
                "name": "健身",
                "icon": "ne2-jianshen"
            },
            {
                "key": "chongwu",
                "name": "宠物",
                "icon": "ne2-chongwu"
            }
        ]
    },
    {
        "key": "comm",
        "name": "通讯",
        "color": "5ac8fa",
        "icon": "ne-sub",
        "subCategories": [
            {
                "key": "huafei",
                "name": "话费",
                "icon": "ne2-huafei"
            },
            {
                "key": "kuandai",
                "name": "宽带",
                "icon": "ne2-kuandai"
            },
            {
                "key": "music",
                "name": "音乐会员",
                "icon": "ne2-music"
            },
            {
                "key": "video",
                "name": "视频会员",
                "icon": "ne2-video"
            },
            {
                "key": "yun",
                "name": "云存储",
                "icon": "ne2-yun"
            },
            {
                "key": "ruanjian",
                "name": "软件",
                "icon": "ne2-ruanjian"
            },
            {
                "key": "huiyuan",
                "name": "其他会员",
                "icon": "ne2-huiyuan"
            }
        ]
    },
    {
        "key": "health",
        "name": "医疗",
        "color": "ff2d55",
        "icon": "ne-health",
        "subCategories": [
            {
                "key": "yaopin",
                "name": "药品",
                "icon": "ne2-yaopin"
            },
            {
                "key": "menzhen",
                "name": "门诊",
                "icon": "ne2-menzhen"
            },
            {
                "key": "yachi",
                "name": "牙科",
                "icon": "ne2-yachi"
            },
            {
                "key": "baojian",
                "name": "保健",
                "icon": "ne2-baojian"
            },
            {
                "key": "tijian",
                "name": "体检",
                "icon": "ne2-tijian"
            },
            {
                "key": "eye",
                "name": "眼科",
                "icon": "ne2-eye"
            },
            {
                "key": "zhushe",
                "name": "疫苗",
                "icon": "ne2-zhushe"
            }
        ]
    },
    {
        "key": "daily",
        "name": "日用",
        "color": "4cd964",
        "icon": "ne-daily",
        "subCategories": [
            {
                "key": "xihu",
                "name": "洗护",
                "icon": "ne2-xihu"
            },
            {
                "key": "zhi",
                "name": "纸品",
                "icon": "ne2-zhi"
            },
            {
                "key": "xiyij",
                "name": "清洁",
                "icon": "ne2-xiyij"
            },
            {
                "key": "saochu",
                "name": "扫除",
                "icon": "ne2-saochu"
            },
            {
                "key": "canyin",
                "name": "餐厨",
                "icon": "ne2-canyin"
            },
            {
                "key": "lajidai",
                "name": "垃圾袋",
                "icon": "ne2-lajidai"
            },
            {
                "key": "chongdian",
                "name": "充电",
                "icon": "ne2-chongdian"
            }
        ]
    },
    {
        "key": "fin",
        "name": "金融",
        "color": "009688",
        "icon": "ne-bank",
        "subCategories": [
            {
                "key": "xyk",
                "name": "信用卡还款",
                "icon": "ne2-xyk"
            },
            {
                "key": "licai",
                "name": "理财",
                "icon": "ne2-licai"
            },
            {
                "key": "touzi",
                "name": "投资",
                "icon": "ne2-touzi"
            },
            {
                "key": "huikuan",
                "name": "转账",
                "icon": "ne2-huikuan"
            },
            {
                "key": "baoxian",
                "name": "保险",
                "icon": "ne2-baoxian"
            },
            {
                "key": "xianjin",
                "name": "取现",
                "icon": "ne2-xianjin"
            },
            {
                "key": "gupiao",
                "name": "股票",
                "icon": "ne2-gupiao"
            }
        ]
    },
    {
        "key": "other",
        "name": "其他",
        "color": "8e8e93",
        "icon": "ne-other",
        "subCategories": [
            {
                "key": "hongbao",
                "name": "红包",
                "icon": "ne2-hongbao"
            },
            {
                "key": "liwu",
                "name": "礼物",
                "icon": "ne2-liwu"
            },
            {
                "key": "juanzeng",
                "name": "捐赠",
                "icon": "ne2-juanzeng"
            },
            {
                "key": "xiaofei",
                "name": "小费",
                "icon": "ne2-xiaofei"
            },
            {
                "key": "qita",
                "name": "杂项",
                "icon": "ne2-qita"
            }
        ]
    }
];

export const DIRECTION_A_INCOME_CATEGORIES: DirectionACategory[] = [
    {
        "key": "salary",
        "name": "工资收入",
        "color": "ff6b22",
        "icon": "n3-gongzi",
        "subCategories": [
            {
                "key": "gongzi2",
                "name": "工资",
                "icon": "n3-gongzi"
            },
            {
                "key": "jiangjin",
                "name": "奖金",
                "icon": "n3-jiangjin"
            },
            {
                "key": "hongbao3",
                "name": "红包",
                "icon": "n3-hongbao2"
            }
        ]
    },
    {
        "key": "invest",
        "name": "投资理财",
        "color": "009688",
        "icon": "n3-gupiao2",
        "subCategories": [
            {
                "key": "touzi2",
                "name": "投资",
                "icon": "n3-gupiao2"
            },
            {
                "key": "gupiao3",
                "name": "股票",
                "icon": "n3-gupiao2"
            },
            {
                "key": "licai2",
                "name": "理财",
                "icon": "n3-jijin"
            }
        ]
    },
    {
        "key": "otherinc",
        "name": "其他收入",
        "color": "8e8e93",
        "icon": "n3-qita2",
        "subCategories": [
            {
                "key": "qita3",
                "name": "其他",
                "icon": "n3-qita2"
            }
        ]
    }
];

export const DIRECTION_A_TRANSFER_CATEGORIES: DirectionACategory[] = [
    {
        "key": "general",
        "name": "一般转账",
        "color": "ff6b22",
        "icon": "n3-tuikuan",
        "subCategories": [
            {
                "key": "yinhang",
                "name": "银行转账",
                "icon": "n3-cunkuan"
            },
            {
                "key": "xinyongka",
                "name": "信用卡还款",
                "icon": "n3-xinyongka2"
            }
        ]
    },
    {
        "key": "loan",
        "name": "借贷还款",
        "color": "ff9500",
        "icon": "n3-huangjin",
        "subCategories": [
            {
                "key": "jiekuan",
                "name": "借款",
                "icon": "n3-cunkuan"
            },
            {
                "key": "huankuan",
                "name": "还款",
                "icon": "n3-tuikuan"
            }
        ]
    },
    {
        "key": "othertr",
        "name": "其他转账",
        "color": "8e8e93",
        "icon": "n3-qita2",
        "subCategories": [
            {
                "key": "qita4",
                "name": "其他",
                "icon": "n3-qita2"
            }
        ]
    }
];
