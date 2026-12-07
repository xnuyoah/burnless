// Emoji library for the custom category wizard (Direction A UI).
// Icons are Noto Color Emoji SVG symbols (Apache-2.0), ids match symbols in emojiSprite.ts.
// Keywords are Simplified Chinese search terms; exact word matches rank first.

export interface EmojiGroup {
    readonly key: string;
    readonly label: string;
    readonly icons: string[];
}

export interface EmojiEntry {
    readonly id: string;
    readonly keywords: string;
}

export const EMOJI_GROUPS: EmojiGroup[] = [
    {
        "key": "food",
        "label": "餐饮美食",
        "icons": [
            "miaotiao",
            "hanbao",
            "pisa",
            "shousi",
            "jiaozi",
            "mianbao",
            "dangao",
            "tangguo",
            "qiaokeli",
            "pingguo",
            "chengzi",
            "xiangjiao",
            "putao",
            "caomei",
            "mangguo",
            "niunai",
            "pijiu",
            "hongjiu",
            "baijiu",
            "cha",
            "kele",
            "huoguo2",
            "shaokao2"
        ]
    },
    {
        "key": "trans",
        "label": "出行旅游",
        "icons": [
            "sijia",
            "motuo",
            "scooter",
            "zixing2",
            "chuan",
            "youling",
            "huojian",
            "jipiao",
            "ditu",
            "compass",
            "luggage",
            "hotel",
            "menpiao",
            "gongyuan",
            "shatan",
            "xueyou"
        ]
    },
    {
        "key": "shop",
        "label": "购物消费",
        "icons": [
            "liwu2",
            "gouwu2",
            "gouwu3",
            "bao",
            "shouti",
            "beibao",
            "yanjing",
            "yusan",
            "shoubiao",
            "jiezhi",
            "erji",
            "shouji2",
            "diannao",
            "xiangji",
            "youxi2"
        ]
    },
    {
        "key": "sport",
        "label": "运动娱乐",
        "icons": [
            "diaoyu",
            "yumaoqiu",
            "pingpang",
            "zuqiu",
            "lanqiu",
            "wangqiu",
            "youyong",
            "paobu",
            "qiche2",
            "yujia",
            "jianshen2",
            "zhibo"
        ]
    },
    {
        "key": "fin",
        "label": "金融办公",
        "icons": [
            "gongzi",
            "huiyi",
            "jiangjin",
            "hongbao2",
            "gupiao2",
            "jijin",
            "huangjin",
            "xinyongka2",
            "cunkuan",
            "tuikuan",
            "baoxiao",
            "shuikuan",
            "youjian"
        ]
    },
    {
        "key": "life",
        "label": "家庭宠物",
        "icons": [
            "chongwu2",
            "mao",
            "niao",
            "yu",
            "tuzi",
            "cangshu",
            "wugui",
            "huahua",
            "penzai",
            "yinger",
            "naizui",
            "ertong",
            "xuexiao",
            "jiaoyu",
            "tushu",
            "qianbi",
            "zuoye",
            "banjia",
            "meifa",
            "meijia",
            "weixiu2",
            "waimai3",
            "tingche2"
        ]
    },
    {
        "key": "health",
        "label": "医疗养生",
        "icons": [
            "yiyuan",
            "yisheng",
            "massage",
            "yachi2",
            "sleep"
        ]
    },
    {
        "key": "other",
        "label": "社交其他",
        "icons": [
            "jiehun",
            "yanqing",
            "juhui",
            "qingke",
            "zhouqi",
            "guoqing",
            "shequ",
            "zhenshan",
            "qita2",
            "baoxian2",
            "anquan",
            "wifi",
            "yunku"
        ]
    }
];

export const EMOJI_ENTRIES: EmojiEntry[] = [
    {
        "id": "miaotiao",
        "keywords": "面条 意面"
    },
    {
        "id": "hanbao",
        "keywords": "汉堡 快餐"
    },
    {
        "id": "pisa",
        "keywords": "披萨"
    },
    {
        "id": "shousi",
        "keywords": "寿司 日料"
    },
    {
        "id": "jiaozi",
        "keywords": "饺子 点心"
    },
    {
        "id": "mianbao",
        "keywords": "面包 烘焙"
    },
    {
        "id": "dangao",
        "keywords": "蛋糕 甜品 生日"
    },
    {
        "id": "tangguo",
        "keywords": "糖果 糖"
    },
    {
        "id": "qiaokeli",
        "keywords": "巧克力"
    },
    {
        "id": "pingguo",
        "keywords": "苹果 水果"
    },
    {
        "id": "chengzi",
        "keywords": "橙子 橘子"
    },
    {
        "id": "xiangjiao",
        "keywords": "香蕉"
    },
    {
        "id": "putao",
        "keywords": "葡萄"
    },
    {
        "id": "caomei",
        "keywords": "草莓"
    },
    {
        "id": "mangguo",
        "keywords": "芒果"
    },
    {
        "id": "niunai",
        "keywords": "牛奶 奶"
    },
    {
        "id": "pijiu",
        "keywords": "啤酒 酒"
    },
    {
        "id": "hongjiu",
        "keywords": "红酒 葡萄酒"
    },
    {
        "id": "baijiu",
        "keywords": "白酒 威士忌 烈酒"
    },
    {
        "id": "cha",
        "keywords": "茶 绿茶"
    },
    {
        "id": "kele",
        "keywords": "可乐 汽水 饮料"
    },
    {
        "id": "huoguo2",
        "keywords": "火锅 麻辣烫"
    },
    {
        "id": "shaokao2",
        "keywords": "烧烤 烤串 肉"
    },
    {
        "id": "sijia",
        "keywords": "私家车 开车"
    },
    {
        "id": "motuo",
        "keywords": "摩托 机车"
    },
    {
        "id": "scooter",
        "keywords": "电动车 踏板"
    },
    {
        "id": "zixing2",
        "keywords": "自行车 单车"
    },
    {
        "id": "chuan",
        "keywords": "船 渡轮"
    },
    {
        "id": "youling",
        "keywords": "邮轮"
    },
    {
        "id": "huojian",
        "keywords": "火箭"
    },
    {
        "id": "jipiao",
        "keywords": "机票 门票"
    },
    {
        "id": "ditu",
        "keywords": "地图"
    },
    {
        "id": "compass",
        "keywords": "指南针"
    },
    {
        "id": "luggage",
        "keywords": "行李 行李箱"
    },
    {
        "id": "hotel",
        "keywords": "酒店 住宿"
    },
    {
        "id": "menpiao",
        "keywords": "门票 票"
    },
    {
        "id": "gongyuan",
        "keywords": "公园 景区"
    },
    {
        "id": "shatan",
        "keywords": "沙滩 海边"
    },
    {
        "id": "xueyou",
        "keywords": "滑雪"
    },
    {
        "id": "liwu2",
        "keywords": "礼物 礼盒"
    },
    {
        "id": "gouwu2",
        "keywords": "购物车 超市"
    },
    {
        "id": "gouwu3",
        "keywords": "购物篮 篮子"
    },
    {
        "id": "bao",
        "keywords": "钱包 皮包"
    },
    {
        "id": "shouti",
        "keywords": "手提包 包"
    },
    {
        "id": "beibao",
        "keywords": "背包 书包"
    },
    {
        "id": "yanjing",
        "keywords": "眼镜"
    },
    {
        "id": "yusan",
        "keywords": "雨伞"
    },
    {
        "id": "shoubiao",
        "keywords": "手表"
    },
    {
        "id": "jiezhi",
        "keywords": "戒指 钻戒"
    },
    {
        "id": "erji",
        "keywords": "耳机"
    },
    {
        "id": "shouji2",
        "keywords": "手机"
    },
    {
        "id": "diannao",
        "keywords": "电脑 笔记本"
    },
    {
        "id": "xiangji",
        "keywords": "相机"
    },
    {
        "id": "youxi2",
        "keywords": "游戏 手柄"
    },
    {
        "id": "diaoyu",
        "keywords": "钓鱼"
    },
    {
        "id": "yumaoqiu",
        "keywords": "羽毛球"
    },
    {
        "id": "pingpang",
        "keywords": "乒乓球"
    },
    {
        "id": "zuqiu",
        "keywords": "足球"
    },
    {
        "id": "lanqiu",
        "keywords": "篮球"
    },
    {
        "id": "wangqiu",
        "keywords": "网球"
    },
    {
        "id": "youyong",
        "keywords": "游泳"
    },
    {
        "id": "paobu",
        "keywords": "跑步 运动"
    },
    {
        "id": "qiche2",
        "keywords": "骑行"
    },
    {
        "id": "yujia",
        "keywords": "瑜伽"
    },
    {
        "id": "jianshen2",
        "keywords": "健身 举重"
    },
    {
        "id": "zhibo",
        "keywords": "直播 视频"
    },
    {
        "id": "gongzi",
        "keywords": "工资 公文包 工作"
    },
    {
        "id": "huiyi",
        "keywords": "会议 日程"
    },
    {
        "id": "jiangjin",
        "keywords": "奖金 奖杯"
    },
    {
        "id": "hongbao2",
        "keywords": "红包"
    },
    {
        "id": "gupiao2",
        "keywords": "股票 上涨"
    },
    {
        "id": "jijin",
        "keywords": "基金 图表"
    },
    {
        "id": "huangjin",
        "keywords": "黄金 钱袋"
    },
    {
        "id": "xinyongka2",
        "keywords": "信用卡"
    },
    {
        "id": "cunkuan",
        "keywords": "存款 银行"
    },
    {
        "id": "tuikuan",
        "keywords": "退款 转账"
    },
    {
        "id": "baoxiao",
        "keywords": "报销 发票 收据"
    },
    {
        "id": "shuikuan",
        "keywords": "税款 税单"
    },
    {
        "id": "youjian",
        "keywords": "邮件"
    },
    {
        "id": "chongwu2",
        "keywords": "宠物 狗"
    },
    {
        "id": "mao",
        "keywords": "猫"
    },
    {
        "id": "niao",
        "keywords": "鸟"
    },
    {
        "id": "yu",
        "keywords": "鱼"
    },
    {
        "id": "tuzi",
        "keywords": "兔子"
    },
    {
        "id": "cangshu",
        "keywords": "仓鼠"
    },
    {
        "id": "wugui",
        "keywords": "乌龟"
    },
    {
        "id": "huahua",
        "keywords": "花草 植物"
    },
    {
        "id": "penzai",
        "keywords": "盆栽"
    },
    {
        "id": "yinger",
        "keywords": "婴儿 宝宝"
    },
    {
        "id": "naizui",
        "keywords": "奶瓶"
    },
    {
        "id": "ertong",
        "keywords": "儿童 孩子"
    },
    {
        "id": "xuexiao",
        "keywords": "学校"
    },
    {
        "id": "jiaoyu",
        "keywords": "教育 毕业 学位"
    },
    {
        "id": "tushu",
        "keywords": "图书 书 阅读"
    },
    {
        "id": "qianbi",
        "keywords": "铅笔 文具"
    },
    {
        "id": "zuoye",
        "keywords": "作业 写字"
    },
    {
        "id": "banjia",
        "keywords": "搬家 包裹 快递"
    },
    {
        "id": "meifa",
        "keywords": "美发 理发"
    },
    {
        "id": "meijia",
        "keywords": "美甲"
    },
    {
        "id": "weixiu2",
        "keywords": "维修 修理"
    },
    {
        "id": "waimai3",
        "keywords": "外卖"
    },
    {
        "id": "tingche2",
        "keywords": "停车"
    },
    {
        "id": "yiyuan",
        "keywords": "医院"
    },
    {
        "id": "yisheng",
        "keywords": "医生"
    },
    {
        "id": "massage",
        "keywords": "按摩"
    },
    {
        "id": "yachi2",
        "keywords": "牙齿 牙科"
    },
    {
        "id": "sleep",
        "keywords": "睡眠 睡觉"
    },
    {
        "id": "jiehun",
        "keywords": "结婚 婚礼 新娘"
    },
    {
        "id": "yanqing",
        "keywords": "宴请 香槟"
    },
    {
        "id": "juhui",
        "keywords": "聚会 派对"
    },
    {
        "id": "qingke",
        "keywords": "请客 聚餐"
    },
    {
        "id": "zhouqi",
        "keywords": "生日 蛋糕"
    },
    {
        "id": "guoqing",
        "keywords": "烟花 节日"
    },
    {
        "id": "shequ",
        "keywords": "社区 人际"
    },
    {
        "id": "zhenshan",
        "keywords": "慈善 捐赠"
    },
    {
        "id": "qita2",
        "keywords": "其他"
    },
    {
        "id": "baoxian2",
        "keywords": "保险"
    },
    {
        "id": "anquan",
        "keywords": "安全 锁"
    },
    {
        "id": "wifi",
        "keywords": "wifi 网络"
    },
    {
        "id": "yunku",
        "keywords": "云服务 网盘"
    }
];

export const EMOJI_COLORS: string[] = [
    "#ff6b22",
    "#ff9500",
    "#ffc800",
    "#58cc02",
    "#4cd964",
    "#009688",
    "#1cb0f6",
    "#2196f3",
    "#673ab7",
    "#9c27b0",
    "#ff2d55",
    "#8e8e93"
];

const KEYWORD_MAP: Record<string, string> = {};
for (const entry of EMOJI_ENTRIES) {
    KEYWORD_MAP[entry.id] = entry.keywords;
}

export function getEmojiKeywords(id: string): string {
    return KEYWORD_MAP[id] ?? '';
}

export function isEmojiEntryId(id: string): boolean {
    return id in KEYWORD_MAP;
}
