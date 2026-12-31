/* NOTO Re:Bloom site content data
   日々の更新は原則このファイルだけを編集します。
   - currentStatus: トップ「現在の状況」
   - journal: 活動記録
*/
window.RB_CONTENT = Object.freeze({
  currentStatus: Object.freeze({
    headingLines: Object.freeze(["9月20日の経験を、", "次の活動に生かします。"]),
    lead: "泥ん子運動会2026は終了しました。開催後の記録を整理し、次年度の運営に使えるようまとめています。",
    items: Object.freeze([
      Object.freeze({
        label: "イベント",
        title: "開催終了",
        description: "2026年9月20日の開催レポートと活動動画を公開中",
        href: "report.html",
        linkLabel: "開催レポート"
      }),
      Object.freeze({
        label: "土地",
        title: "2027年春へ",
        description: "今回使用した土地はレンコン栽培への活用を予定",
        href: "learn.html",
        linkLabel: "土地と企画"
      }),
      Object.freeze({
        label: "次へ",
        title: "2027年の活動を企画中",
        description: "地域の方と相談しながら、次の企画を考えています。内容・日程は未定です。",
        href: "thoughts.html",
        linkLabel: "活動の考え方"
      }),
      Object.freeze({
        label: "連携",
        title: "協賛パートナー募集",
        description: "2027年の活動への協賛や物品提供についてご相談を受け付けています",
        href: "partner.html#partnership",
        linkLabel: "協賛・協力"
      })
    ])
  }),
  journal: Object.freeze([
    Object.freeze({
      date: "2026-10-04",
      featured: true,
      category: "動画",
      title: "活動動画が完成しました",
      description: "泥ん子運動会2026の当日の様子をまとめた動画を公開しました。写真だけでは伝わりにくい、田んぼの空気や参加者の表情も見ることができます。",
      href: "https://youtu.be/320Msvza8g0",
      linkLabel: "YouTubeで見る"
    }),
    Object.freeze({
      date: "2026-10-01",
      featured: false,
      category: "掲載",
      title: "Mebaellでの掲載が始まりました",
      description: "MebaellにNOTO Re:Bloomの団体ページが公開されました。活動を知ってもらう新しい窓口になりました。",
      href: "https://mebaell.com/org-noto-re-bloom",
      linkLabel: "掲載ページを見る"
    }),
    Object.freeze({
      date: "2026-09-20",
      featured: true,
      category: "開催",
      title: "泥ん子運動会2026を開催しました",
      description: "珠洲市若山町洲巻の田んぼで、5つの泥競技とRe:Bloomレンゲカップを実施しました。競技参加者15名、見学を含め約30名が会場に集まりました。",
      href: "report.html",
      linkLabel: "開催レポート"
    }),
    Object.freeze({
      date: "2026-09-19",
      featured: true,
      category: "発表",
      title: "RE-BOOST STUDIOで活動を発表",
      description: "金沢香林坊で、これまでの活動と翌日に控えた泥ん子運動会について発表しました。",
      href: "https://reboost-studio.jp/",
      linkLabel: "RE-BOOST STUDIO"
    }),
    Object.freeze({
      date: "2026-08-15",
      featured: true,
      category: "支援",
      title: "クラウドファンディングを終了",
      description: "10名の方から合計186,000円のご支援をいただき、イベントの開催費用に活用しました。",
      href: "https://readyfor.jp/projects/kousakuhoukiti-saisei",
      linkLabel: "READYFORを見る"
    })
  ])
});
