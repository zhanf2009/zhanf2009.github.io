
/* 站点清单：每条三个字段
   name  站点名（卡片上显示的文字）
   url   网址（点击后在新标签页打开，或复制到剪贴板）
   category  所属分类（分类名写在这里，侧栏会自动生成对应菜单与条数） */
var SITES = [
  


  { name: '百度',        url: 'https://www.baidu.com',        category: '搜索工具' },
  { name: '文心一言',    url: 'https://yiyan.baidu.com',      category: '搜索工具' },

 
  
  { name: "私人乐库[本]", url: "./music/index.html",category: "音乐工具" },
  { name: "音乐搜索[本]", url: "./html/music.html",category: "音乐工具" },
  { name: "音乐解析器", url: "https://musicjx.com/", category: "音乐工具" },
  { name: "无损音乐下载", url: "https://flac.music.hi.cn/", category: "音乐工具" },
  { name: "世纪音乐网", url: "https://www.4c44.com/", category: "音乐工具" },
  { name: "网易音乐", url: "https://music.163.com/", category: "音乐工具" },
  { name: "网易音乐解析", url: "http://music.163.com/song/media/outer/url?id=3393137260.mp3", category: "音乐工具" },
  
  


  // 在线工具
  { name: "体育馆公交车停放统计", url: "./html/体育馆车辆统计.html",category: "在线工具" },
  { name: "568体育馆公交车停放统计", url: "./html/568.html",category: "在线工具" },
  { name: "575余华岭公交车停放统计", url: "./html/575.html.html",category: "在线工具" },
  { name: "编码转换工具", url: "./code/编码转换工具.html",category: "在线工具" },
  { name: "JSON校验格式化", url: "./code/JSON校验格式化.html",category: "在线工具" },
  

  { name: "TVBOX编辑器", url: "./html/tvbox/index.html", category: "在线工具" },
  { name: "TVBOX接口加密器", url: "./html/tvbox/cat_ext/index.html", category: "在线工具" },
  { name: "显示m3u文件", url: "https://fanmingming.com/txt?url=https://live.fanmingming.com/tv/m3u/ipv6.m3u", category: "在线工具" },
  { name: "TVBox 接口编辑器", url: "https://bjq.catvod.site/", category: "在线工具" },

  


  
  { name: "微信文件传输助手", url: "https://filehelper.weixin.qq.com/", category: "文件传输" },
  { name: "wormhole", url: "https://wormhole.app/", category: "文件传输" },
  { name: "文件快递柜", url: "https://crud.bbroot.com/#/send", category: "文件传输" },
  

  
  
  { name: "装机助理", url: "http://www.ntdvf.com/", category: "装机工具" },
  { name: "老毛桃", url: "https://www.laomaotao.net/", category: "装机工具" },
  { name: "大白菜U盘装系统", url: "https://www.winbaicai.com/", category: "装机工具" },

  






  // 开发运维
  { name: 'neocities',       url: 'https://neocities.org/',            category: '开发运维' },
  { name: 'GitHub',      url: 'https://github.com',           category: '开发运维' },
  { name: 'Gitee',       url: 'https://gitee.com',            category: '开发运维' },
  { name: '我的永硕E盘',       url: 'https://zf2629.ysepan.com/',            category: '开发运维' },
  { name: '三维主机',       url: 'https://free.3v.do/',            category: '开发运维' },
  { name: 'netlify',       url: 'https://www.netlify.com/',            category: '开发运维' },

  


  { name: '「阅读」APP 源',       url: 'https://legado.aoaostar.com/',            category: '阅读' },

  

  // 小草助手
  
  { name: "小草助手", url: "https://yecao.app/", category: "小草助手" },

  { name: "1DM+", url: "https://yecao.app/apps/10170/966524/1dfe2dae098420941a4a7e87a7f221ae.apk", category: "小草助手" },
  { name: "APK编辑器", url: "https://yecao.app/apps/10170/966524/81ebf44964da201118010b8e3c1e38f6.apk", category: "小草助手" },
  { name: "MT管理器", url: "https://yecao.app/apps/10170/966524/76a5485881645e41d902570c6a752b0e.apk", category: "小草助手" },
  { name: "小白文件管理器", url: "https://yecao.app/apps/10170/966524/849f3a257ffbb45f7ca396ab29c57b80.apk", category: "小草助手" },
  { name: "HttpCanary", url: "https://yecao.app/apps/10170/966524/b6c8f9cf1affbfec996566b6fd710437.apk", category: "小草助手" },
  { name: "MusicFree旧版", url: "https://yecao.app/apps/10170/966524/01f9e335ea94bd8553bf0923068ff688.apk", category: "小草助手" },
  { name: "MusicFree", url: "https://yecao.app/apps/10170/966524/4d2f0b2d58397e295332feb4f1d2aa8d.apk", category: "小草助手" },
  { name: "NFC工具", url: "https://yecao.app/apps/10170/966524/75ef2d13c3a37f8ba9f57c38f3c5c2a7.apk", category: "小草助手" },
  { name: "ClashMeta", url: "https://yecao.app/apps/10170/966524/784be8d0892527e3855e8eed38c593b0.apk", category: "小草助手" },
  { name: "咪咕爱唱", url: "https://yecao.app/apps/10170/966524/0c7f2a7b46df3fa15e38359f586a0ee0.apk", category: "小草助手" },


  

  // 邮箱
  { name: 'QQ邮箱', url: 'https://mail.qq.com', category: '邮箱' },
  { name: '网易邮箱', url: 'https://mail.163.com', category: '邮箱' },
  { name: 'skymail邮箱', url: 'https://skymail.ink/', category: '邮箱' },


  // 专属订阅
  { name: "本站TVBOX接口", url: "https://zf-html.neocities.org/yqsf/1.json", category: "专属订阅" },
  { name: "本站直播接口", url: "https://zf-html.neocities.org/json/live/live.json", category: "专属订阅" },
  { name: "本站musicfree音源", url: "https://zf-html.neocities.org/json/musicfree/index.json", category: "专属订阅" },

  { name: "jsdelivr代理", url: "https://cdn.jsdelivr.net/gh/zf2629/tvtool/index.html", category: "专属订阅" },
  { name: "gh-proxy代理", url: "https://gh-proxy.com/", category: "专属订阅" },
  { name: "节点", url: "https://gh-proxy.com/raw.githubusercontent.com/yy1588133/proxy-pool/main/clash.yaml", category: "专属订阅" },
  





  // TVBOX接口
  { name: "潇洒", url: "https://qist.wyfc.qzz.io/xiaosa/api.json", category: "TVBOX接口" },
  { name: "王二小", url: "https://9280.kstore.vip/newwex.json", category: "TVBOX接口" },
  { name: "小盒子", url: "http://xhztv.top/xhz", category: "TVBOX接口" },
  { name: "小马", url: "https://szyyds.cn/tv/x.json", category: "TVBOX接口" },
  { name: "夏夏影视", url: "https://11405.kstore.space/xiaye/qk4k.json", category: "TVBOX接口" },
  { name: "创享影视", url: "https://ys.cxkjg.cn/api/provide/tvbox", category: "TVBOX接口" },
  { name: "老张", url: "https://zhangqun1818.serv00.net/zq/api.json", category: "TVBOX接口" },
  { name: "老张", url: "https://zhangqun1818.serv00.net/zq/api.json", category: "TVBOX接口" },
  { name: "嗷呜", url: "https://0.wudaozhe.net/tvbox/嗷呜.json", category: "TVBOX接口" },
  { name: "健康家用", url: "https://gitlab.com/noimank/tvbox/-/raw/main/tvbox1.json", category: "TVBOX接口" },
  { name: "ok线路", url: "https://raw.liucn.cc/box/m.json", category: "TVBOX接口" },
  { name: "茶茶线路", url: "https://y.cczi.cc/cham/cha.json", category: "TVBOX接口" },

  





];

/* 属于「点击即复制」的分类：这些分类下的卡片点击后不跳转，改为复制网址到剪贴板 */
var COPY_CATEGORIES = ['专属订阅', 'TVBOX接口'];


var ABOUT_PANELS = {
 guide:     {title:'使用说明',lines:['收藏：收藏结果保存在本机浏览器，下次打开本页面依然存在，并自动汇总到最前面的「站点收藏」区块。']}, 
 data:      {title:'数据维护',lines:['想让某分类下的卡片点击即复制网址，把该分类名加进 COPY_CATEGORIES 数组即可。']},
 changelog: {title:'更新日志',lines:['后续版本可以在这里继续往下追加记录。']},
 contact:   {title:'联系站长',lines:['https://zf-html.neocities.org' ,'邮箱：785715785@QQ.com',]}



















};
