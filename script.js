const dinnerTree = {
    question: "第一步：今晚想吃哪種文化風格的料理？",
    options: [
        {
            text: "🍜 東亞風味 (台日韓)",
            next: {
                question: "第二步：想要吃哪種類型的主食？",
                options: [
                    {
                        text: "🍲 熱湯與火鍋類",
                        next: {
                            question: "第三步：今天用餐的預算與價位？",
                            options: [
                                {
                                    text: "預算充足，想吃頂級奢華鍋物",
                                    next: {
                                        question: "第四步：想要什麼樣的用餐氛圍？",
                                        options: [
                                            { text: "歡樂熱鬧、適合瘋狂聊天", next: { result: "🎉 決策大師豪華推薦：\n1. 新馬辣麻辣鴛鴦鍋吃到飽\n2. 海底撈火鍋（看變臉撈麵）\n3. 鼎王麻辣鍋\n4. 燒肉眾精緻火烤兩吃" } },
                                            { text: "安靜舒適、精緻專人服務", next: { result: "🍣 決策大師高級推薦：\n1. 橘色涮涮屋（火鍋界LV）\n2. 這一鍋皇家秘藏鍋物\n3. 日式板前無菜單割烹料理\n4. 三井日式精緻料理" } }
                                        ]
                                    }
                                },
                                {
                                    text: "點到就好，平價百元火鍋",
                                    next: {
                                        question: "第四步：想要一個人吃還是快速解決？",
                                        options: [
                                            { text: "一個人慢慢獨享", next: { result: "🍜 決策大師平價推薦：\n1. 大呼過癮百元小火鍋\n2. 石二鍋（經典石頭鍋）\n3. 三媽臭臭鍋\n4. 錢都日式涮涮鍋" } },
                                            { text: "快速填飽肚子", next: { result: "🍲 決策大師快餐推薦：\n1. 紅燒牛肉麵配綜合滷味\n2. 傳統現滾臭豆腐鴨血煲\n3. 鮮肉餛飩湯麵\n4. 鍋貼配酸辣湯套餐" } }
                                        ]
                                    }
                                },
                                {
                                    text: "想要正宗日式拉麵/濃郁湯頭",
                                    next: {
                                        question: "第四步：偏好哪種口味的拉麵底蘊？",
                                        options: [
                                            { text: "超濃郁豚骨/雞白湯", next: { result: "🍜 決策大師拉麵推薦：\n1. 一蘭拉麵（經典天然豚骨）\n2. 鳥人拉麵（極濃雞白湯）\n3. 屯京拉麵\n4. 隱家拉麵" } },
                                            { text: "清爽系鹽味/醬油/烏龍麵", next: { result: "🍤 決策大師和風推薦：\n1. 麵屋武藏醬油拉麵\n2. 丸龜製麵（讚岐烏龍麵）\n3. 巢鴨柑橘鹽味拉麵\n4. 麵家三士" } }
                                        ]
                                    }
                                }
                            ]
                        }
                    },
                    {
                        text: "🍚 乾飯與米食類",
                        next: {
                            question: "第三步：今天飯食想要吃什麼肉？",
                            options: [
                                {
                                    text: "🥩 炭烤炙燒牛肉/豬肉類",
                                    next: {
                                        question: "第四步：喜歡哪種烹調口味？",
                                        options: [
                                            { text: "香甜日式醬汁濃郁", next: { result: "🍱 決策大師推薦：\n1. 吉野家/すき家牛丼\n2. 開丼！燒肉片丼飯\n3. 燒肉Like（個人燒肉定食）\n4. 鐵板薑汁燒豬肉飯" } },
                                            { text: "酥脆多汁炸物蓋飯", next: { result: "🍛 決策大師推薦：\n1. 勝博殿/銀座杏子日式炸豬排\n2. 雙層炸豬排咖哩飯\n3. 天吉屋（豪華海鮮天婦羅丼）\n4. 金子半之助天丼" } }
                                        ]
                                    }
                                },
                                {
                                    text: "🌶️ 韓式重口味與鍋拌飯",
                                    next: {
                                        question: "第四步：想要吃烤肉還是鍋物？",
                                        options: [
                                            { text: "滋滋作響的石鍋飯/烤肉", next: { result: "🇰🇷 決策大師韓式推薦：\n1. 韓式石鍋牛肉拌飯\n2. 兩班家韓式碳烤\n3. 八色烤肉（道地五花肉）\n4. 辣炒春川雞拌飯" } },
                                            { text: "火辣豆腐鍋與炸雞", next: { result: "🍗 決策大師韓式推薦：\n1. 涓豆腐（韓式嫩豆腐煲）\n2. 起家雞/bb.q CHICKEN 韓式炸雞\n3. 部隊火鍋分享盆\n4. 辣炒年糕配海苔捲" } }
                                        ]
                                    }
                                },
                                {
                                    text: "🍱 台灣在地傳統古早味便當",
                                    next: {
                                        question: "第四步：主菜想要配什麼經典台味？",
                                        options: [
                                            { text: "傳統滷製焢肉/排骨", next: { result: "🍚 決策大師台味推薦：\n1. 金仙魯肉飯便當配滷蛋\n2. 鬍鬚張魯肉飯脆皮排骨餐\n3. 正忠排骨飯\n4. 經典焢肉飯便當" } },
                                            { text: "熱騰騰現炒飯麵", next: { result: "🍳 決策大師現炒推薦：\n1. 鼎泰豐蝦仁蛋炒飯\n2. 台式現炒肉絲蛋炒飯\n3. 沙茶牛肉炒麵\n4. 肉燥乾拌麵配黑白切黑白切" } }
                                        ]
                                    }
                                }
                            ]
                        }
                    },
                    {
                        text: "🥟 精緻麵點與小食類",
                        next: {
                            question: "第三步：偏好哪種麵點的烹調方式？",
                            options: [
                                {
                                    text: "💨 剛出籠的熱騰騰蒸餃麵點",
                                    next: {
                                        question: "第四步：預算與聚餐目的？",
                                        options: [
                                            { text: "名店朝聖、精緻細膩", next: { result: "🥟 決策大師推薦：\n1. 鼎泰豐黃金 18 折小籠包\n2. 點點心/添好運港式點心\n3. 點水樓蘇式小籠包\n4. 漢來上海湯包" } },
                                            { text: "平價大眾小吃、飽足感", next: { result: "🥢 決策大師平價推薦：\n1. 梁社漢排骨鍋貼套餐\n2. 八方雲集水餃配酸辣湯\n3. 上海生煎包配油豆腐湯\n4. 韭菜鮮肉手工大水餃" } }
                                        ]
                                    }
                                }
                            ]
                        }
                    }
                ]
            }
        },
        {
            text: "🍕 西式料理 (歐美)",
            next: {
                question: "第二步：想要吃義式、美式還是排餐？",
                options: [
                    {
                        text: "🍝 義大利麵與手工披薩",
                        next: {
                            question: "第三步：今天想選哪種經典醬汁底底蘊？",
                            options: [
                                {
                                    text: "🥛 濃郁白醬 / 鮮甜青醬",
                                    next: {
                                        question: "第四步：想要搭配什麼主要配料？",
                                        options: [
                                            { text: "肥美海鮮 (蝦/蛤蜊/干貝)", next: { result: "🦐 決策大師推薦：\n1. 奶油青醬干貝義大利麵\n2. 白醬蒜香蛤蜊細麵\n3. 海鮮總匯青醬披薩\n4. 奶油明太子燉飯" } },
                                            { text: "香濃肉類 (培根/燻雞)", next: { result: "🥓 決策大師推薦：\n1. 經典奶油培根起司麵\n2. 羅勒青醬燻雞肉燉飯\n3. 焗烤白醬雞肉筆管麵\n4. 奶油野菇嫩雞麵" } }
                                        ]
                                    }
                                },
                                {
                                    text: "🍅 酸甜紅醬 / 義式清炒",
                                    next: {
                                        question: "第四步：主食想要吃麵還是吃披薩？",
                                        options: [
                                            { text: "自己獨享一盤意麵/燉飯", next: { result: "🍝 決策大師推薦：\n1. 番茄波隆那牛肉醬義大利麵\n2. 蒜香辣炒培根義大利麵\n3. 白酒蛤蜊清炒細麵\n4. 番茄紅醬海鮮燉飯" } },
                                            { text: "大圓餅大家一起分食", next: { result: "🍕 決策大師推薦：\n1. 瑪格麗特手工窯烤披薩\n2. 雙層美式臘腸起司披薩\n3. 海陸雙拼厚片披薩\n4. 夏威夷火腿鳳梨披薩" } }
                                        ]
                                    }
                                },
                                {
                                    text: "🧀 爆量雙倍起司/焗烤類",
                                    next: {
                                        question: "第四步：主體想要吃什麼容器裝的？",
                                        options: [
                                            { text: "千層麵/焗烤飯", next: { result: "🧀 決策大師推薦：\n1. 焗烤義式波隆那牛肉千層麵\n2. 焗烤咖哩牛肉飯\n3. 奶油海鮮焗烤通心粉\n4. 薩莉亞平價起司焗烤飯" } }
                                        ]
                                    }
                                }
                            ]
                        }
                    },
                    {
                        text: "🍔 漢堡與美式炸物快餐",
                        next: {
                            question: "第三步：今天想罪惡到什麼程度？",
                            options: [
                                {
                                    text: "😈 毫無保留，熱量爆表肉食",
                                    next: {
                                        question: "第四步：主要肉食想要牛肉還是炸雞？",
                                        options: [
                                            { text: "厚實多汁火烤牛肉排", next: { result: "🍔 決策大師罪惡推薦：\n1. 美式雙層花生醬起司牛肉堡\n2. 經典巨無霸培根牛肉堡\n3. 熔岩起司瀑布牛排堡\n4. 麥當勞雙層牛肉吉事堡" } },
                                            { text: "金黃酥脆炸雞系列", next: { result: "🍗 決策大師炸物推薦：\n1. 肯德基脆皮炸雞桶分享餐\n2. 咔啦雞腿堡配大薯\n3. 美式紐奧良烤雞翅\n4. 水牛城辣雞翅配洋蔥圈" } }
                                        ]
                                    }
                                },
                                {
                                    text: "🍟 平價連鎖速食、求快速",
                                    next: {
                                        question: "第四步：想選哪一家速食巨頭？",
                                        options: [
                                            { text: "黃色拱門或炸雞爺爺", next: { result: "🍟 決策大師速食推薦：\n1. 麥當勞大麥克大薯套餐\n2. 肯德基花生培根咔啦雞腿堡\n3. 摩斯漢堡（經典藜麥珍珠堡）\n4. 漢堡王華堡點心組" } },
                                            { text: "本土風味炸雞/潛艇堡", next: { result: "🥪 決策大師推薦：\n1. 頂呱呱炸雞呱呱包套餐\n2. 丹丹漢堡（麵線糊配炸雞）\n3. Subway 12吋義大利牛肉潛艇堡\n4. 樂檸漢堡" } }
                                        ]
                                    }
                                }
                            ]
                        }
                    },
                    {
                        text: "🥩 高級約會排餐與牛排",
                        next: {
                            question: "第三步：想要的牛排檔次與價位？",
                            options: [
                                {
                                    text: "🥂 奢華慶生約會名店",
                                    next: {
                                        question: "第四步：偏好哪種經典牛排部位？",
                                        options: [
                                            { text: "軟嫩無油脂菲力", next: { result: "🥩 決策大師頂級推薦：\n1. 茹絲葵經典牛排館（菲力牛排）\n2. 教父牛排 (Top Cap Steakhouse)\n3. 莫爾頓牛排館\n4. A Cut 牛排館" } },
                                            { text: "油花豐富肋眼/戰斧", next: { result: "🍖 決策大師頂級推薦：\n1. 勞瑞斯現切頂級牛肋排\n2. 王品炙烤帶骨牛排套餐\n3. 史密斯華倫斯基牛排 (Smith & Wollensky)\n4. 炭烤頂級戰斧豬排" } }
                                        ]
                                    }
                                },
                                {
                                    text: "🍽️ 平價台式鐵板牛排（有湯品飲料吃到飽）",
                                    next: {
                                        question: "第四步：想要連鎖名店還是夜市經典？",
                                        options: [
                                            { text: "連鎖知名鐵板牛排", next: { result: "🍳 決策大師平價排餐推薦：\n1. 孫東寶台式牛排教父\n4. 貴族世家牛排（附豐富自助吧）\n3. 我家牛排沙拉吧吃到飽\n4. 西堤牛排精緻套餐" } },
                                            { text: "夜市滋滋作響鐵板麵", next: { result: "🍝 決策大師夜市推薦：\n1. 大陸牛排佐雙醬鐵板麵\n2. 夜市厚片牛排加雙蛋\n3. 平價赤鬼牛排\n4. 成功牛排" } }
                                        ]
                                    }
                                }
                            ]
                        }
                    }
                ]
            }
        },
        {
            text: "🍛 南洋/香料料理",
            next: {
                question: "第二步：今天對於「辣」的接受度如何？",
                options: [
                    {
                        text: "🌶️ 非常愛辣！越辣越開胃",
                        next: {
                            question: "第三步：想要吃哪種南洋國家的酸辣？",
                            options: [
                                {
                                    text: "🇹🇭 泰式極致酸辣",
                                    next: {
                                        question: "第四步：想要吃飯主食還是喝湯？",
                                        options: [
                                            { text: "濃郁醬汁超配白飯", next: { result: "🥘 決策大師泰式推薦：\n1. 瓦城泰國料理（綠咖哩椰汁雞）\n2. 泰式打拋豬肉飯\n3. 椰汁紅咖哩牛肉\n4. 泰式椒麻雞飯" } },
                                            { text: "酸辣過癮的熱熱湯頭", next: { result: "🥣 決策大師泰式推薦：\n1. 泰式冬蔭功海鮮酸辣湯\n2. 大心新泰式麵食（酸辣豬肉麵）\n3. 泰式酸辣小卷湯\n4. 泰式檸檬魚精緻定食" } }
                                        ]
                                    }
                                },
                                {
                                    text: "🇮🇳 印度濃郁香料咖哩",
                                    next: {
                                        question: "第四步：主食想要配烤餅還是米飯？",
                                        options: [
                                            { text: "現烤撕開香脆烤餅 (Naan)", next: { result: "🫓 決策大師印度推薦：\n1. 印度馬薩拉香料咖哩配蒜香烤餅\n2. 坦都里烤雞配起司烤餅\n3. 印度鷹嘴豆咖哩\n4. 阿里巴巴甩餅套餐" } }
                                        ]
                                    }
                                }
                            ]
                        }
                    },
                    {
                        text: "🍲 溫和、完全不辣的選擇",
                        next: {
                            question: "第三步：喜歡南洋飯食還是清爽麵食？",
                            options: [
                                {
                                    text: "🍚 口感滑嫩的經典雞飯/椰漿飯",
                                    next: {
                                        question: "第四步：想要偏向哪種星馬南洋風？",
                                        options: [
                                            { text: "新加坡經典風味", next: { result: "🍗 決策大師星馬推薦：\n1. 新加坡海南雞飯（配特製黃瓜三色醬）\n2. 馬來西亞沙嗲醬椰漿飯\n3. 印尼芭東燉牛肉飯\n4. 南洋菠蘿鮮蝦炒飯" } },
                                            { text: "胡椒香熱湯底", next: { result: "🥣 決策大師熱湯推薦：\n1. 松發肉骨茶（正宗潮州胡椒湯）\n2. 黃亞細肉骨茶\n3. 發起人肉骨茶\n4. 南洋砂鍋燉雞飯" } }
                                        ]
                                    }
                                },
                                {
                                    text: "🍜 順滑爽口的清湯河粉或南洋麵",
                                    next: {
                                        question: "第四步：想要越式河粉還是叻沙湯頭？",
                                        options: [
                                            { text: "清爽檸檬香河粉/米線", next: { result: "🍋 決策大師越式推薦：\n1. 越式火車頭牛肉河粉\n2. 越式生牛肉清湯河粉\n3. 越式炸春捲涼拌米線\n4. 泰式酸辣炒河粉 (Pad Thai)" } },
                                            { text: "香濃椰奶蝦醬湯頭", next: { result: "🍜 決策大師星洲推薦：\n1. 道地星洲叻沙海鮮麵\n2. 檳城爆香蝦麵\n3. 吐司工坊南洋咖哩雞麵\n4. 椰香叻沙雞肉河粉" } }
                                        ]
                                    }
                                }
                            ]
                        }
                    }
                ]
            }
        },
        {
            text: "🥗 輕食/低卡健康選擇",
            next: {
                question: "第二步：你目前的肚子飢餓程度是？",
                options: [
                    {
                        text: "🥦 肚子不太餓，想吃點清爽脆口的蔬菜",
                        next: {
                            question: "第三步：主要想吃鹹味沙拉還是甜品優格？",
                            options: [
                                {
                                    text: "🥬 偏向滿滿大盤蔬菜與鹹調醬汁",
                                    next: {
                                        question: "第四步：想要加什麼主打高蛋白質？",
                                        options: [
                                            { text: "低脂舒肥雞胸肉/燻鮭魚", next: { result: "🥗 決策大師健康推薦：\n1. 經典凱薩舒肥雞胸溫沙拉\n2. 北歐燻鮭魚酪梨沙拉\n3. 義式油醋燻雞沙拉\n4. 泰式涼拌海鮮沙拉" } },
                                            { text: "純植物五豆蔬食/堅果沙拉", next: { result: "🥑 決策大師全素推薦：\n1. 繽紛鮮蔬地中海油醋沙拉\n2. 烤地瓜堅果和風溫沙拉\n3. 藜麥鷹嘴豆田園沙拉\n4. 豆腐海帶芽胡麻沙拉" } }
                                        ]
                                    }
                                },
                                {
                                    text: "🍓 偏向水果與甜甜的水潤甜品盆",
                                    next: {
                                        question: "第四步：想要濃郁優格還是健康燕麥？",
                                        options: [
                                            { text: "濃稠高蛋白希臘優格", next: { result: "🥣 決策大師清爽推薦：\n1. 綜合野生莓果希臘優格盆\n2. 酪梨香蕉堅果優格碗\n3. 蜂蜜燕麥奇亞籽布丁\n4. 巴西莓果繽紛雪酪碗" } }
                                        ]
                                    }
                                }
                            ]
                        }
                    },
                    {
                        text: "🍱 很有飢餓感，但想要吃得健康少油低卡",
                        next: {
                            question: "第三步：今天日常作息與運動形態是？",
                            options: [
                                {
                                    text: "🏋️ 今天剛健身重訓完，急需大量增肌",
                                    next: {
                                        question: "第四+步：想要吃飯還是只要純肉？",
                                        options: [
                                            { text: "需要高纖澱粉（紫米/穀物/藜麥）", next: { result: "🍱 決策大師增肌推薦：\n1. 舒肥雙拼雞胸牛腱低卡便當\n2. 烤鮭魚干貝藜麥能量碗\n3. 鹽烤鯖魚糙米健康餐盒\n4. 照燒嫩雞腿五穀便當" } },
                                            { text: "純增肌，只要雙倍肉類加蛋", next: { result: "🥚 決策大師極致健身推薦：\n1. 雙份舒肥雞胸肉配水煮蛋組\n2. 滷牛腱雙拼大盛合\n3. 鹽蒸鯛魚片配水煮花椰菜\n4. 增肌嫩肩牛排能量盒" } }
                                        ]
                                    }
                                },
                                {
                                    text: "🛋️ 今天一整天都坐著，只想控卡輕食",
                                    next: {
                                        question: "第四步：想要吃減醣無米便當還是輕三明治？",
                                        options: [
                                            { text: "用白花椰菜米代替白飯的減醣餐", next: { result: "🥦 決策大師控卡推薦：\n1. 蒜香雞肉花椰菜米炒飯盒\n2. 減醣豆腐蒟蒻麵餐盒\n3. 輕量蒟蒻冬粉大骨湯\n4. 低卡無米鮮蝦卷" } },
                                            { text: "全麥輕食三明治/口袋餅", next: { result: "🥪 決策大師輕食推薦：\n1. Subway 6吋火雞火腿全麥潛艇堡\n2. 煙燻牛肉全麥起司三明治\n3. 酪梨鮮蝦口袋餅\n4. 麥當勞滿福堡（不加起司醬）" } }
                                        ]
                                    }
                                }
                            ]
                        }
                    }
                ]
            }
        }
    ]
};

let currentNode;

function initGame() {
    currentNode = dinnerTree;
    renderNode();
}

function renderNode() {
    const questionText = document.getElementById("question-text");
    const buttonsContainer = document.getElementById("buttons-container");
    
    buttonsContainer.innerHTML = "";

    if (currentNode.result) {
        const formattedResult = currentNode.result.replace(/\n/g, "<br>");
        questionText.innerHTML = `<div class="result-text">${formattedResult}</div>`;
    } else {
        questionText.innerText = currentNode.question;

        currentNode.options.forEach(opt => {
            const btn = document.createElement("button");
            btn.className = "choice-btn";
            btn.innerText = opt.text;
            
            btn.onclick = () => {
                currentNode = opt.next;
                renderNode();
            };
            buttonsContainer.appendChild(btn);
        });
    }
}

window.onload = initGame;