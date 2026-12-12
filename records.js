// For each entry the first source supplies the displayed publication date.
// p = public figure, b = brand or organization. Text pairs are [中文, English].
const lastReviewed = '2026-12-12';
const references = {
  "want": {
    "name": [
      "中国蓝新闻",
      "China Blue News"
    ],
    "url": "https://www.sina.cn/news/detail/5374960017346410.html",
    "date": "2026-12-11"
  },
  "ecns": {
    "name": [
      "中国新闻网",
      "ECNS"
    ],
    "url": "https://www.ecns.cn/m/news/society/2026-12-09/detail-ihfnvnhe3781502.shtml",
    "date": "2026-12-09"
  },
  "ind": {
    "name": [
      "The Independent",
      "The Independent"
    ],
    "url": "https://www.the-independent.com/news/world/americas/crime/new-york-subway-chef-jacky-liang-attack-celebs-reactions-b3100112.html",
    "date": "2026-12-10"
  },
  "cna": {
    "name": [
      "CNA",
      "CNA"
    ],
    "url": "https://www.channelnewsasia.com/lifestyle/entertainment/asian-stars-donated-liang-jie-cai-6675961",
    "date": "2026-12-10"
  },
  "sbs": {
    "name": [
      "SBS News",
      "SBS News"
    ],
    "url": "https://news.sbs.co.kr/english/article.do?news_id=N1008884231",
    "date": "2026-12-09"
  },
  "paper": {
    "name": [
      "澎湃新闻",
      "The Paper"
    ],
    "url": "https://www.thepaper.cn/newsDetail_forward_34647703",
    "date": "2026-12-07"
  },
  "hk": {
    "name": [
      "香港01",
      "HK01"
    ],
    "url": "https://global.hk01.com/%E5%8D%B3%E6%97%B6%E4%B8%AD%E5%9B%BD/60419707/%E5%8D%8E%E4%BA%BA%E5%8E%A8%E5%B8%88%E7%BA%BD%E7%BA%A6%E9%81%AD%E6%AE%B4%E4%BA%A1-%E7%8E%8B%E5%8A%9B%E5%AE%8F%E5%AE%A3%E5%B8%83%E6%8D%90%E6%BC%94%E5%94%B1%E4%BC%9A%E6%94%B6%E7%9B%8A-%E7%BE%A4%E6%98%9F%E9%9B%86%E4%BD%93%E5%8F%91%E5%A3%B0",
    "date": "2026-12-09"
  },
  "jim": {
    "name": [
      "极目新闻（转载）",
      "Jimu News (reprint)"
    ],
    "url": "https://news.sig.ai/cn/article/cmxjifapo000qeeufrnm92buc",
    "date": "2026-12-11"
  },
  "taaf": {
    "name": [
      "TAAF 官网",
      "TAAF"
    ],
    "url": "https://www.taaf.org/news/taaf-statement-on-the-passing-of-jie-cai-jacky-liang",
    "date": "2026-12-04"
  },
  "stop": {
    "name": [
      "Stop AAPI Hate 官网",
      "Stop AAPI Hate"
    ],
    "url": "https://stopaapihate.org/2026/12/07/a-statement-from-stop-aapi-hate-on-the-killing-of-jacky-jie-cai-liang/",
    "date": "2026-12-07"
  },
  "karma": {
    "name": [
      "Burlington Access TV",
      "Burlington Access TV"
    ],
    "url": "https://bcattv.org/event/karma-asian-fusion-fundraiser-for-nyc-chef-jacky-liang-2/",
    "date": "2026-12-11"
  },
  "gfm": {
    "name": [
      "亲属在 GoFundMe 的说明",
      "Family statement on GoFundMe"
    ],
    "url": "https://www.gofundme.com/f/help-liang-jiecais-family-after-the-brutal-brooklyn-subway",
    "date": ""
  },
  "kjd": {
    "name": [
      "Korea JoongAng Daily",
      "Korea JoongAng Daily"
    ],
    "url": "https://www.koreajoongangdaily.com/korea/kpop-stars-rm-ningning-join-calls-for-justice-after-fatal-new-york-subway-attack/13015217",
    "date": "2026-12-09"
  },
  "kpop": {
    "name": [
      "hellokpop",
      "hellokpop"
    ],
    "url": "https://www.hellokpop.com/news/k-pop-stars-unite-to-condemn-anti-asian-violence-after-subway-attack-on-jie-cai-jacky-liang/",
    "date": "2026-12-10"
  },
  "eater": {
    "name": [
      "Eater NY",
      "Eater NY"
    ],
    "url": "https://ny.eater.com/news/415314/nyc-restaurant-news-december-2026",
    "date": "2026-12-11"
  },
  "resy": {
    "name": [
      "COTE · Resy",
      "COTE · Resy"
    ],
    "url": "https://resy.com/cities/new-york-ny/venues/cote-nyc/events/galbi-of-love-in-honor-of-chef-jacky-liang-2026-12-12-6",
    "date": ""
  },
  "nyc": {
    "name": [
      "Secret NYC",
      "Secret NYC"
    ],
    "url": "https://secretnyc.co/shota-omakase-memorial-13-course-nigiri-lunch-benefiting-chef-jacky-liang/",
    "date": "2026-12-10"
  },
  "forbes": {
    "name": [
      "Forbes",
      "Forbes"
    ],
    "url": "https://tollbit.forbes.com/sites/melissakravitz/2026/12/09/new-york-city-restaurants-unite-in-memory-of-chef-jacky-liang",
    "date": "2026-12-09"
  },
  "mayor": {
    "name": [
      "纽约市长办公室",
      "NYC Mayor’s Office"
    ],
    "url": "https://www.nyc.gov/mayors-office/news/2026/12/statement-from-mayor-mamdani",
    "date": "2026-12-06"
  },
  "time": {
    "name": [
      "TIME",
      "TIME"
    ],
    "url": "https://time.com/article/2026/12/08/jacky-liang-subway-killing-calls-for-harsh-punishment-trump-china-minors-crime-asian-violence/",
    "date": "2026-12-08"
  },
  "wj": {
    "name": [
      "世界日报",
      "World Journal"
    ],
    "url": "https://www.worldjournal.com/wj/story/121470/9922759?zh-cn=",
    "date": "2026-12-05"
  },
  "qb": {
    "name": [
      "侨报网",
      "The China Press"
    ],
    "url": "https://www.qiaobaous.com/article/219892.html",
    "date": "2026-12-11"
  },
  "sing": {
    "name": [
      "星岛头条",
      "Sing Tao Headline"
    ],
    "url": "https://www.stheadline.com/zh-hans/realtime-china/3646918/%E6%A2%81%E6%9D%B0%E8%B4%A2%E6%A1%88%E5%85%A8%E7%BE%8E%E5%91%A8%E5%85%AD%E5%A4%A7%E6%B8%B8%E8%A1%8C-%E7%BA%BD%E7%BA%A6%E5%8D%8E%E5%BA%97%E5%85%8D%E8%B4%B9%E6%B4%BE2000%E4%BB%BD%E6%97%A9%E9%A4%90%E6%92%91%E5%90%8C%E8%83%9E",
    "date": "2026-12-11"
  },
  "gaoPic": {
    "name": [
      "高群生纽约店发帖截图（星岛头条）",
      "Gao Qunsheng post via Sing Tao"
    ],
    "url": "https://image.hkhl.hk/f/1024p0/0x0/100/none/0f9706af88241e084f5145c13bf46173/2026-12/Clipboard30_1.jpg",
    "date": ""
  },
  "yipinPic": {
    "name": [
      "一品主烤官发帖截图（星岛头条）",
      "Yipin post via Sing Tao"
    ],
    "url": "https://image.hkhl.hk/f/1024p0/0x0/100/none/019dc82d7f638918c643951b8b6692d1/2026-12/Clipboard31_3.jpg",
    "date": ""
  }
};
const records = [
  {"type":"p","name":["谷爱凌","Eileen Gu"],"mark":"EG","tags":["speak","donate"],"sources":["ind","ecns","sbs"],"summary":["在 Instagram 悼念梁杰财，呼吁大家共同抵制暴力，避免加深对立。据报道，她捐出 111,111 美元。","On Instagram, Gu urged people to stand together against violence and division. She reportedly gave $111,111 to the family."],"search":"滑雪 运动员 谷愛凌 skiing gu ailing"},
  {"type":"b","name":["旺旺集团","Want Want Group"],"mark":"旺","tags":["speak"],"sources":["want"],"summary":["12 月 10 日发布声援海报，为梁杰财呼吁公正，表达对亚裔社区的支持。","On December 10, the company shared a poster calling for justice for Jacky and standing with Asian communities."],"search":"旺仔 旺旺集團 食品"},
  {"type":"p","name":["王嘉尔","Jackson Wang"],"mark":"JW","tags":["speak","donate"],"sources":["cna","ecns"],"summary":["在 Threads 发文悼念，谴责任何人遭受这样的暴力。据报道，他向家属筹款项目捐出 10 万美元。","Wang condemned the violence in a post on Threads. He reportedly contributed $100,000 to the family’s fundraiser."],"search":"GOT7 王嘉爾 歌手"},
  {"type":"p","name":["杨紫琼","Michelle Yeoh"],"mark":"MY","tags":["speak","donate"],"sources":["cna","ecns"],"summary":["在 Instagram 追忆梁杰财作为父亲对家庭的付出，呼吁抵制偏见。据报道，她捐出 2.5 万美元。","Yeoh remembered Jacky as a devoted father and spoke out against prejudice. Her reported donation was $25,000."],"search":"楊紫瓊 演员 奥斯卡"},
  {"type":"p","name":["周杰伦","Jay Chou"],"mark":"JC","tags":["speak","share"],"sources":["cna","ind"],"summary":["分享家属筹款页面，呼吁人们不要伤害远离家乡、努力生活的人。","Chou shared the family’s fundraiser and asked people to protect those working far from home."],"search":"周杰倫 歌手 周董"},
  {"type":"b","name":["COTE 牛排馆","COTE Flatiron"],"mark":"C","tags":["benefit"],"sources":["eater","resy"],"summary":["纽约店宣布于 12 月 11 日和 12 日举办「Galbi of Love」联合午餐会，以餐会收益支持梁家。","The Flatiron team announced two collaborative benefit lunches on December 11 and 12 under the name Galbi of Love."],"search":"纽约 餐厅 韩国 Korean Steakhouse New York"},
  {"type":"p","name":["刘亦菲","Liu Yifei"],"mark":"LY","tags":["speak","donate"],"sources":["ecns","cna"],"summary":["发文悼念梁杰财，呼吁大家互相扶持、帮助身处困境的人。据报道，她捐出 6 万美元。","Liu urged people to look after those facing hardship and reportedly gave $60,000 to the family."],"search":"劉亦菲 演员 crystal liu"},
  {"type":"b","name":["味千拉面·纽约两店","Ajisen Ramen · NYC"],"mark":"味","tags":["aid"],"sources":["wj"],"summary":["曼哈顿华埠与切尔西两家分店宣布，12 月 5 日下午为参加声援游行的民众免费提供拉面。","The Chinatown and Chelsea locations in Manhattan offered free ramen to participants in the December 5 march that afternoon."],"search":"纽约华埠 雀儿喜 Chelsea Chinatown 纽约分店 餐厅 New York"},
  {"type":"p","name":["宁艺卓","Ningning"],"mark":"NN","tags":["speak"],"sources":["kjd","ind"],"summary":["在 Instagram 限时动态分享梁杰财的纪念照片，另发帖呼吁停止仇恨亚裔。","The aespa singer shared a memorial photo of Jacky in her Instagram Stories and posted a message against anti-Asian hate."],"search":"aespa 宁宁 寧藝卓 歌手 ning yizhuo"},
  {"type":"p","name":["林书豪","Jeremy Lin"],"mark":"JL","tags":["speak","share"],"sources":["cna","ecns"],"summary":["分享筹款链接，写下梁杰财的经历让许多人想到自己的移民家庭，并呼吁追责。","Lin shared the fundraiser, called for accountability and reflected on how Jacky’s story resonated with immigrant families."],"search":"篮球 NBA 林書豪"},
  {"type":"b","name":["高群生胡辣汤·纽约店","Gao Qunsheng · Flushing"],"mark":"高","tags":["speak","aid"],"sources":["sing","gaoPic","jim"],"summary":["法拉盛店发帖反对歧视与暴力，宣布为参加 12 月 12 日声援游行的人提供逾 2,000 份免费早餐。","The Flushing location spoke out against discrimination and violence and offered more than 2,000 free breakfasts for the December 12 march."],"search":"纽约 胡辣汤 New York 法拉盛"},
  {"type":"b","name":["新荣超市","Xin Rong Supermarket"],"mark":"荣","tags":["aid"],"sources":["wj"],"summary":["布鲁克林七大道店宣布，参加 12 月 5 日游行的人可凭现场照片或视频领取 5 美元购物券。","The Seventh Avenue store in Brooklyn offered a $5 voucher to marchers who showed a photo or video from the December 5 event."],"search":"布碌仑 新榮超市 Brooklyn 纽约 New York"},
  {"type":"p","name":["王力宏","Leehom Wang"],"mark":"LW","tags":["speak","pledge"],"sources":["hk"],"summary":["发文慰问家属，宣布将把布鲁克林演唱会收益捐给梁家及当地青少年辅导与暴力预防机构。","Wang pledged proceeds from his Brooklyn concert to the family and local groups working on youth mentorship and violence prevention."],"search":"歌手 演唱会 Wang Leehom"},
  {"type":"p","name":["欧阳靖","MC Jin"],"mark":"MJ","tags":["speak","aid"],"sources":["paper","ecns"],"summary":["为梁杰财创作英文说唱歌曲，并参加 12 月 5 日纽约的声援游行，在现场协助疏导人群。","The rapper wrote a song in Jacky’s memory and helped guide the crowd during the December 5 march in New York."],"search":"歐陽靖 说唱 rapper"},
  {"type":"p","name":["吴彦祖","Daniel Wu"],"mark":"DW","tags":["speak"],"sources":["paper","ecns"],"summary":["发文支持布鲁克林的纪念游行，呼吁华人社区在遇到不公时站出来、相互照应。","Wu backed the march in Brooklyn and encouraged the Chinese community to speak up and look out for one another."],"search":"吳彥祖 演员"},
  {"type":"b","name":["CHILI 川菜馆","CHILI Midtown"],"mark":"CH","tags":["speak","benefit"],"sources":["nyc","forbes"],"summary":["纽约中城店悼念同行，宣布捐出 12 月 11 日和 12 日午餐销售额，税费和小费除外。","The Midtown restaurant honored a fellow cook and pledged its December 11 and 12 lunch sales, excluding tax and tips."],"search":"纽约 曼哈顿 New York"},
  {"type":"b","name":["彩虹越南餐","Caihong Vietnamese Restaurant"],"mark":"彩","tags":["aid"],"sources":["qb"],"summary":["史坦顿岛 New Dorp Lane 门店宣布，为参加 12 月 12 日纪念集会的民众提供免费套餐。","The restaurant on New Dorp Lane offered a complimentary meal to participants in the December 12 Staten Island memorial rally."],"search":"纽约 史岛 史坦顿岛 餐厅 Staten Island New York"},
  {"type":"p","name":["郑肯","Ken Jeong"],"mark":"KJ","tags":["speak","donate"],"sources":["cna","paper"],"summary":["在 Instagram 悼念梁杰财，谈到亚裔美国人的处境。据报道，他向家属捐出 1.5 万美元。","Jeong paid tribute on Instagram, discussed challenges facing Asian Americans and reportedly donated $15,000."],"search":"演员 喜剧 鄭肯"},
  {"type":"p","name":["金南俊","RM"],"mark":"RM","tags":["speak"],"sources":["kjd","ind"],"summary":["在 Instagram 限时动态发布梁杰财的黑白纪念照，表达哀悼。","The BTS member posted a black-and-white memorial image of Jacky on his Instagram Story."],"search":"BTS 防弹少年团 Kim Namjoon"},
  {"type":"p","name":["刘思慕","Simu Liu"],"mark":"SL","tags":["speak"],"sources":["paper","ind"],"summary":["发文悼念，写到许多人会从梁杰财身上看到家人的影子，每个人都应当能够平安回家。","Liu wrote about seeing our own families in Jacky’s story and everyone’s right to make it home safely."],"search":"劉思慕 演员 尚气"},
  {"type":"b","name":["Shota 寿司店","Shota Omakase"],"mark":"S","tags":["speak","benefit"],"sources":["nyc","eater"],"summary":["向家属致哀，并宣布将 12 月 19 日和 20 日纪念午餐的全部净收益捐给梁家。","The Brooklyn restaurant offered condolences and pledged all net proceeds from its December 19 and 20 memorial lunches to the family."],"search":"纽约 日本料理 寿司 Williamsburg New York"},
  {"type":"b","name":["印象沙县","Yinxiang Shaxian"],"mark":"沙","tags":["aid"],"sources":["qb"],"summary":["史坦顿岛 Hylan Boulevard 门店宣布，12 月 13 日向参加前一天纪念集会的民众提供免费午餐。","The Hylan Boulevard location offered a free December 13 lunch to those who attended the previous day’s Staten Island rally."],"search":"纽约 史岛 史坦顿岛 沙县小吃 餐厅 Staten Island New York"},
  {"type":"p","name":["关继威","Ke Huy Quan"],"mark":"KQ","tags":["speak"],"sources":["ind"],"summary":["在 Instagram 发文告别梁杰财，写下言语难以表达的哀痛。","Quan posted an Instagram tribute, reflecting on how hard it was to put his grief into words."],"search":"關繼威 演员"},
  {"type":"p","name":["Laufey","Laufey"],"mark":"L","tags":["speak","share"],"sources":["ind","ecns"],"summary":["在 Instagram 分享筹款链接，呼吁让每个人都能安心通勤、使用公共空间。","The singer shared the fundraiser on Instagram and spoke about the need to feel safe on a daily commute."],"search":"歌手 singer jazz"},
  {"type":"b","name":["一品主烤官","Yipin Zhukaoguan"],"mark":"烤","tags":["speak","benefit"],"sources":["jim","yipinPic","sing"],"summary":["加州门店发帖为梁杰财及家人发声，宣布将 12 月 12 日全天营业额捐给梁家，并为到店悼念者提供蜡烛。","The California restaurant pledged its December 12 sales to the family and offered candles to visitors wishing to pay their respects."],"search":"加州 烧烤 California"},
  {"type":"p","name":["段宜恩","Mark Tuan"],"mark":"MT","tags":["speak"],"sources":["kjd","kpop"],"summary":["在 X 发文纪念梁杰财，呼吁大家正视针对亚裔美国人的暴力。","The GOT7 member commemorated Jacky on X and urged people to take violence against Asian Americans seriously."],"search":"GOT7 歌手"},
  {"type":"b","name":["喜粤农家菜","Xiyue Restaurant"],"mark":"粤","tags":["aid"],"sources":["qb"],"summary":["史坦顿岛 Richmond Road 餐厅宣布，12 月 12 日集会的参加者可在次日领取一份免费午餐。","The Richmond Road restaurant offered attendees of the December 12 Staten Island rally a free lunch the following day."],"search":"纽约 史岛 史坦顿岛 粤菜 餐厅 Staten Island New York"},
  {"type":"p","name":["金大贤","Daniel Dae Kim"],"mark":"DK","tags":["speak"],"sources":["paper","ind"],"summary":["撰文谈自己乘坐纽约地铁时的安全顾虑，呼吁市政府采取措施保护亚裔社区。","Kim described his own fears on the New York subway and urged city officials to protect Asian communities."],"search":"金大賢 演员"},
  {"type":"p","name":["佐赫兰·马姆达尼","Zohran Mamdani"],"mark":"ZM","tags":["speak","aid"],"sources":["time","mayor"],"summary":["纽约市长谴责袭击，探望梁家亲属，并为家人赴美申请签证提供协助。","New York’s mayor condemned the attack, visited members of the family and sought visas for relatives to travel to the US."],"search":"纽约市长 mayor 曼达尼"},
  {"type":"p","name":["唐纳德·特朗普","Donald Trump"],"mark":"DT","tags":["speak","aid"],"sources":["time","mayor"],"summary":["公开呼吁严惩袭击者。据纽约市长办公室声明，他同意了为梁家亲属签发赴美签证的请求。","Trump called for tougher penalties. The New York mayor’s office said he granted its request for visas for Jacky’s relatives."],"search":"美国总统 川普 president"},
  {"type":"b","name":["MEILI 川菜馆","MEILI Williamsburg"],"mark":"M","tags":["speak","benefit"],"sources":["nyc","forbes"],"summary":["布鲁克林门店与 CHILI 共同发出倡议，宣布捐出 12 月 11 日和 12 日的午餐销售额，税费和小费除外。","The Williamsburg restaurant joined CHILI in pledging two days of lunch sales, excluding tax and tips, on December 11 and 12."],"search":"纽约 川菜 餐厅 New York"},
  {"type":"p","name":["宋雨琦","Yuqi"],"mark":"YQ","tags":["speak"],"sources":["kpop"],"summary":["发文呼吁彼此善待，也希望每个人都能平安生活。","The i-dle singer called for kindness and safety in a message following Jacky’s death."],"search":"i-dle (G)I-DLE gidle 歌手"},
  {"type":"b","name":["新光汽车维修保养中心","Xinguang Auto Service"],"mark":"新","tags":["aid"],"sources":["qb"],"summary":["纽约史坦顿岛的这家汽车维修中心宣布，为参加 12 月 12 日集会的民众提供 12 月免费车检。","The Staten Island repair shop offered a free vehicle inspection in December to people who joined the December 12 rally."],"search":"纽约 史岛 史坦顿岛 汽修 Staten Island New York"},
  {"type":"p","name":["叶舒华","Shuhua"],"mark":"SH","tags":["speak"],"sources":["kpop"],"summary":["发文呼吁为梁杰财寻求公正，希望司法系统追究袭击者的责任。","The i-dle member called for justice for Jacky and urged the legal system to hold the attackers accountable."],"search":"i-dle (G)I-DLE gidle 葉舒華 歌手"},
  {"type":"b","name":["美国亚裔基金会","The Asian American Foundation"],"mark":"TA","tags":["speak"],"sources":["taaf"],"summary":["发布悼念声明，慰问家属，并与梁家的法律团队及市议员讨论社区公共安全。","TAAF issued condolences and described its work with Jacky’s legal team and city council members on public safety."],"search":"TAAF 基金会 公益组织"},
  {"type":"p","name":["埃隆·马斯克","Elon Musk"],"mark":"EM","tags":["pledge"],"sources":["sbs"],"summary":["在社交平台回应捐款呼吁，表示自己也会捐款。该报道未确认款项到账。","Musk replied to an appeal by saying he would also donate. The report did not confirm a transfer."],"search":"马斯克 馬斯克 企业家"},
  {"type":"p","name":["孙宇晨","Justin Sun"],"mark":"JS","tags":["donate"],"sources":["sbs"],"summary":["据 SBS 报道，他向梁杰财家属的筹款项目捐出 15 万美元。","SBS reported a $150,000 contribution from Sun to the family’s fundraiser."],"search":"孫宇晨 企业家"},
  {"type":"b","name":["Soothr 与 Sappeisan","Soothr & Sappeisan"],"mark":"SS","tags":["speak","benefit"],"sources":["eater","forbes"],"summary":["纽约三家门店联合纪念梁杰财，宣布将 12 月 12 日限定手工水饺的全部堂食销售额捐给家属。","Three locations announced a December 12 memorial special, pledging all dine-in sales of their handmade dumplings to the family."],"search":"纽约 Sawasdee Hospitality 泰餐 New York"},
  {"type":"b","name":["鼎庆冷暖工程公司","Dingqing HVAC"],"mark":"鼎","tags":["aid"],"sources":["qb"],"summary":["史坦顿岛这家暖通企业宣布，为 12 月 12 日纪念集会的参加者提供免费小礼物。","The Staten Island heating and cooling company offered small gifts to those joining the December 12 memorial rally."],"search":"纽约 史岛 史坦顿岛 空调 Staten Island New York"},
  {"type":"p","name":["Stephanie Soo","Stephanie Soo"],"mark":"SS","tags":["donate"],"sources":["sbs","paper"],"summary":["据 SBS 和澎湃新闻报道，这位视频创作者向家属筹款项目捐出 1.2 万美元。","SBS and The Paper reported a $12,000 donation from the video creator to the family’s campaign."],"search":"话痨小姐姐 YouTube"},
  {"type":"p","name":["欧阳娜娜","Nana Ou-Yang"],"mark":"NO","tags":["speak"],"sources":["ecns"],"summary":["据中国新闻网报道，欧阳娜娜公开表达了对梁杰财的声援。","ECNS reported that the musician publicly voiced support for Jacky."],"search":"歐陽娜娜 Ouyang Nana 大提琴"},
  {"type":"b","name":["By Antidote","By Antidote"],"mark":"BA","tags":["benefit"],"sources":["eater"],"summary":["纽约熨斗区餐厅宣布将 12 月 11 日和 12 日的全部午餐销售额捐给家属筹款项目。","The Flatiron restaurant pledged all of its December 11 and 12 lunch sales to the family’s GoFundMe."],"search":"纽约 川菜 New York"},
  {"type":"p","name":["温明娜","Ming-Na Wen"],"mark":"MW","tags":["share"],"sources":["paper","ecns"],"summary":["在社交平台转发有关梁杰财遇袭的新闻报道。","Wen shared news coverage of the attack on Jacky with her social media followers."],"search":"温明娜 演员"},
  {"type":"b","name":["Lash Castle 美甲店","Lash Castle"],"mark":"LC","tags":["aid"],"sources":["qb"],"summary":["纽约史坦顿岛门店为参加 12 月 12 日集会的人提供免费美睫服务，活动截至 12 月 16 日。","The Staten Island salon offered free lash extensions through December 16 for participants in the December 12 rally."],"search":"纽约 史岛 史坦顿岛 美睫 美甲 Staten Island New York"},
  {"type":"p","name":["杨伯文","Bowen Yang"],"mark":"BY","tags":["share"],"sources":["paper","ecns"],"summary":["在社交平台转发梁杰财事件的报道，让更多人了解此事。","Yang shared reporting on Jacky’s story on social media."],"search":"楊伯文 喜剧 演员"},
  {"type":"b","name":["Yingtao","Yingtao"],"mark":"YT","tags":["benefit"],"sources":["eater"],"summary":["纽约餐厅宣布将 12 月 13 日全天餐饮销售额的一半捐给梁家，包括酒水和品鉴菜单。","The New York restaurant pledged half its December 13 sales, including drinks and the tasting menu, to the family."],"search":"纽约 餐厅 樱桃 New York"},
  {"type":"p","name":["奥卡菲娜","Awkwafina"],"mark":"A","tags":["share"],"sources":["paper","ecns"],"summary":["在个人社交平台转发梁杰财遇袭的相关新闻。","The actor shared news reports about the attack on Jacky through her social media account."],"search":"奧卡菲娜 演员 林家珍"},
  {"type":"p","name":["苏醒","Allen Su"],"mark":"AS","tags":["speak"],"sources":["ecns"],"summary":["据中国新闻网报道，歌手苏醒公开声援梁杰财。","ECNS reported that singer Su Xing publicly expressed support for Jacky."],"search":"蘇醒 Su Xing 歌手"},
  {"type":"b","name":["Karma 亚洲餐厅","Karma Asian Fusion"],"mark":"K","tags":["benefit"],"sources":["karma"],"summary":["马萨诸塞州三家门店宣布，将 12 月 11 日和 12 日两场义卖午餐的全部利润捐给梁家。","Three Massachusetts locations announced two benefit lunches on December 11 and 12, with all profits pledged to Jacky’s family."],"search":"美国 马萨诸塞 餐厅 Burlington"},
  {"type":"p","name":["温子仁","James Wan"],"mark":"JW","tags":["share"],"sources":["ecns"],"summary":["在社交媒体上分享梁杰财事件的相关信息。","The filmmaker shared information about Jacky’s case on social media."],"search":"导演 溫子仁"},
  {"type":"p","name":["梁佩诗","Katie Leung"],"mark":"KL","tags":["share"],"sources":["ecns"],"summary":["在个人社交媒体上分享梁杰财的遭遇。","The actor shared information about what happened to Jacky on her social media account."],"search":"梁佩詩 演员"},
  {"type":"b","name":["停止仇恨亚裔","Stop AAPI Hate"],"mark":"SA","tags":["speak"],"sources":["stop"],"summary":["发表声明悼念梁杰财，要求全面调查，并关注亚裔社区对出行安全的担忧。","The coalition mourned Jacky, called for a full investigation and acknowledged concerns about safety on public transit."],"search":"组织 公益 反歧视"},
  {"type":"p","name":["EJAE","EJAE"],"mark":"EJ","tags":["speak"],"sources":["ind"],"summary":["以在纽约生活的亚裔女性的身份，在 Instagram 写下得知梁杰财遭遇后的悲痛与愤怒。","Writing as an Asian American woman living in New York, the songwriter expressed her grief and anger on Instagram."],"search":"歌手"},
  {"type":"p","name":["Yishan Wong","Yishan Wong"],"mark":"YW","tags":["donate"],"sources":["ind"],"summary":["据《独立报》报道，这位 Reddit 前首席执行官向家属筹款项目捐出 2 万美元。","The Independent reported a $20,000 contribution to the family’s fundraiser from the former Reddit CEO."],"search":"Reddit 企业家"},
  {"type":"b","name":["Gulp","Gulp"],"mark":"G","tags":["benefit"],"sources":["eater"],"summary":["三家门店宣布，将 12 月 16 日的鸡排销售额捐给亚裔法律援助及社区公益组织。","Three locations pledged December 16 chicken cutlet sales to the Asian American Legal Defense and Education Fund and TAAF."],"search":"纽约 台湾 餐厅 New York Gulp Jia Bun"},
  {"type":"b","name":["云海台湾食品","Yun Hai Taiwanese Pantry"],"mark":"云","tags":["benefit"],"sources":["eater"],"summary":["宣布在 12 月 19 日与多家餐厅举办慈善粥会，所筹款项将捐给亚美联盟。","Yun Hai announced a December 19 congee benefit with other restaurants to support the Asian American Federation."],"search":"纽约 亚洲社区 云海 台湾 New York"}
];
