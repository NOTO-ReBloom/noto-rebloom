/* NOTO Re:Bloom site content data
   日々の更新は原則このファイルだけを編集します。
   - currentStatus: トップ「現在の状況」
   - journal: 活動記録
*/
window.RB_CONTENT = Object.freeze({
  currentStatus: Object.freeze({
    headingLines: Object.freeze(["9月20日の経験を、", "次の活動に生かします。"]),
    lead: "泥ん子運動会2026は終了しました。当日の写真や収支を公開し、準備で分かったことを次の学生に引き継いでいます。",
    items: Object.freeze([
      Object.freeze({
        label: "イベント",
        title: "開催終了",
        description: "2026年9月20日の開催レポートと活動動画を公開しています。",
        href: "report.html",
        linkLabel: "開催レポート"
      }),
      Object.freeze({
        label: "土地",
        title: "2027年春へ",
        description: "会場の田んぼには、レンコンが植えられる予定です。",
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
        description: "2027年の活動へのご協賛や物品提供について、ご相談を受け付けています。",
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
      description: "泥ん子運動会2026の動画を公開しました。田んぼでの競技や、子どもたちと学生が泥だらけで笑う様子をご覧ください。",
      href: "https://youtu.be/320Msvza8g0",
      linkLabel: "YouTubeで見る"
    }),
    Object.freeze({
      date: "2026-10-01",
      featured: false,
      category: "掲載",
      title: "Mebaellに団体ページを開設しました",
      description: "NOTO Re:Bloomの活動や、私たちが大切にしていることを紹介しています。",
      href: "https://mebaell.com/org-noto-re-bloom",
      linkLabel: "掲載ページを見る"
    }),
    Object.freeze({
      date: "2026-09-20",
      featured: true,
      category: "開催",
      title: "泥ん子運動会2026を開催しました",
      description: "珠洲市若山町洲巻の田んぼに、見学の方を含めて約30名が集まりました。15名が5種目の競技に参加し、競技後はレンゲの種をまいたカップを作りました。",
      href: "report.html",
      linkLabel: "開催レポート"
    }),
    Object.freeze({
      date: "2026-09-19",
      featured: true,
      category: "発表",
      title: "RE-BOOST STUDIOで活動を発表",
      description: "金沢市の香林坊で、これまでの活動と翌日に控えた泥ん子運動会について発表しました。",
      href: "https://www.instagram.com/p/DcF4fvGkrkQ/",
      linkLabel: "発表会の案内を見る"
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
