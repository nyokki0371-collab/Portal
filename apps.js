/**
 * 登録Webアプリ一覧データ
 * 新しいアプリを追加する場合は、この配列にオブジェクトを1件追加してください。
 *
 * プロパティ:
 * - name: アプリ名（必須）
 * - description: アプリの簡単な説明（必須）
 * - url: 遷移先URL（必須）
 * - icon: カードに表示するアイコン絵文字（任意）
 * - tag: 学習分野などの短いラベル（任意）
 */
const APPS = [
  {
    name: "陰陽分類トレーニング",
    description:
      "事象や物体を東洋医学における陰陽学説に基づいて分類し、陰陽の概念への理解を深めるトレーニングアプリです。",
    url: "https://nyokki0371-collab.github.io/inyou/",
    icon: "☯️",
    tag: "基礎理論"
  },
  {
    name: "骨度法トレーニング",
    description:
      "経穴の取穴に必要となる骨度法について、身体各部位の寸法や基準を問題形式で学習できるトレーニングアプリです。",
    url: "https://nyokki0371-collab.github.io/kotudohou/",
    icon: "📏",
    tag: "経穴・取穴"
  },
  {
    name: "経穴トレーニング",
    description:
      "14経脈に属する各経穴の名称や所在、五要穴・五兪穴などの知識を問題形式で学習できるトレーニングアプリです。",
    url: "https://nyokki0371-collab.github.io/keiketsu-trainer/",
    icon: "📍",
    tag: "経絡・経穴"
  },
  {
    name: "東洋医学弁証論治トレーニング",
    description:
      "仮想の患者の症状や身体所見から、東洋医学に基づく証の判断や弁証論治を行う実践的なトレーニングアプリです。",
    url: "https://nyokki0371-collab.github.io/bensyo/",
    icon: "🩺",
    tag: "臨床実践"
  },
  {
    name: "ヴジュアル式経穴トレーニング",
    description:
      "イラストや身体の図を見ながら、経穴の位置を視覚的に学習できるトレーニングアプリです。",
    url: "https://nyokki0371-collab.github.io/keiketsu-visual/",
    icon: "🖼️",
    tag: "経絡・経穴"
  },
  {
    name: "経穴カルタ",
    description:
      "五兪穴・五要穴について、カルタ形式で楽しく学習できるサイトです。対戦機能も搭載しています。",
    url: "https://nyokki0371-collab.github.io/keiketu-karuta/",
    icon: "🎴",
    tag: "経絡・経穴"
  }
];
