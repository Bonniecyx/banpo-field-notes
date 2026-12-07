(() => {
  const guo = "https://www.jstor.org/stable/41613827";
  const shi = "https://www.thepaper.cn/newsDetail_forward_14951295";
  const zhang = "https://doi.org/10.1017/S0003598X00068484";
  const wang = "https://sciup.org/dissemination-of-the-soviet-and-russian-archaeological-literature-in-china-147220307";
  const map = "https://www.banpomuseum.com.cn/index.php?a=show&c=index&catid=71&id=673&m=content";
  const catalog = "https://www.library.pref.ishikawa.lg.jp/shosho/detail/bib/1000001136625";
  const photoZh = "半坡发掘现场历史照片，石兴邦口述节选配图，澎湃新闻，2021年。图注未标明具体房址。";
  const photoEn = "Historical photograph of the Banpo excavations, published with Shi’s recollections in The Paper in 2021. The caption identifies no individual house.";
  const fig1Zh = "期刊原图节选，第4页图1。原图保留英文标注、指北标和比例尺。";
  const fig1En = "Published drawing, p. 4, fig. 1. Original labels, north arrow and scale retained.";
  const fig3Zh = "期刊原图节选，第5页图3。原图同时刊出平面和两条剖面。";
  const fig3En = "Published drawing, p. 5, fig. 3. Both sections appear alongside the plan.";
  const dateZh = "仰韶文化半坡遗址 · 2001年刊图";
  const dateEn = "Yangshao-period Banpo · Drawing published 2001";
  const fieldZh = "1954—1957年发掘 · 2013年口述出版";
  const fieldEn = "Excavated 1954–57 · Memoir published 2013";
  const data = {};
  function add(id, url, img, zh, en, imageUrl = url) {
    const localize = ([title,date,body,task,credit,caption]) => ({title,date,body,task,credit,caption});
    data[id] = { url, img: "archive/" + img, imageUrl, zh: localize(zh), en: localize(en) };
  }
  add("collapsed",shi,"excavation.jpg",
    ["倒塌的圆形房屋",fieldZh,"石兴邦回忆，发掘队把显露的痕迹留在原位，等相邻地面揭开后，再一起观察。他描述了一座原位倒塌的圆形房屋。口述节选没有给出房址编号。","观察同一片地面上的痕迹如何衔接。现有文字支持对房屋整体的讨论，具体内部构件仍需核对发掘记录。","（石兴邦，2013，2021年节选）",photoZh],
    ["The collapsed round house",fieldEn,"Shi recalled leaving traces in place while adjacent ground was exposed. Among the discoveries he described was a round house that had collapsed in place. His account gives no field number for it.","Observe the whole exposed surface before interpreting individual marks. Details of the interior would require separate excavation records.","(Shi, 2013, excerpt republished 2021)",photoEn]);
  add("f3",guo,"f3.webp",
    ["三号房址的平面图",dateZh,"图1记录三号房址的近圆形边界、入口、灶坑和柱洞。俯视图保留其相对位置，图上方另绘有穿过灶坑的剖面。","沿外圈寻找房屋边界，再从入口向内找灶坑。比较小圆点和灶坑的大小与分布。","（郭，2001，第4页，图1）",fig1Zh],
    ["The plan of house F3",dateEn,"Figure 1 records a roughly circular edge, an entrance, a hearth and postholes. Their relative positions survive on the plan. A section through the hearth is drawn above it.","Trace the outside edge and follow the entrance inward to the hearth. Compare the size and distribution of the smaller postholes.","(Guo, 2001, p. 4, fig. 1)",fig1En]);
  add("postholes",guo,"f3.webp",
    ["柱洞与建筑支撑",dateZh,"木材朽失后，柱子埋入地面的位置仍可能留下痕迹。图1用引线指向一处柱洞。孔的位置提供支撑布局的线索，还原屋顶形态则需要其他材料。","找到引线末端的小孔，再与其他孔的位置比较。标注时只标可见痕迹。","（郭，2001，第4页，图1）",fig1Zh],
    ["Postholes and structural support",dateEn,"A buried post may leave a trace after the wood decays. A leader line identifies a posthole in figure 1. Their positions suggest possible supports. Restoring the roof would require additional evidence.","Find the small hole at the end of the leader line and compare it with other holes. Label the recorded trace.","(Guo, 2001, p. 4, fig. 1)",fig1En]);
  add("hearth",guo,"f3.webp",
    ["灶坑与室内空间",dateZh,"在三号房址平面图中，可以看出灶坑和入口的位置关系。上方剖面记录了灶坑向下凹入地面的形态。","先定位灶坑，再看同一处的剖面。分别记录它的水平位置和垂直形态。","（郭，2001，第4页，图1）",fig1Zh],
    ["The hearth and the interior",dateEn,"The F3 drawing identifies a hearth. The plan locates it in relation to the entrance, while the section above shows its hollow extending below the surface.","Locate the hearth and inspect its section. Record its horizontal location and vertical form separately.","(Guo, 2001, p. 4, fig. 1)",fig1En]);
  add("f13",guo,"f13.webp",
    ["十三号房址的平面与剖面",dateZh,"图3记录方形房间的边界、入口、灶坑及柱洞。甲线横穿房间，乙线从入口方向纵穿房间。图的下边和左边分别刊出两条切线上的垂直剖面。","先找出甲、乙两条线，再看对应剖面。只有落在该切线上的痕迹才会出现在剖面里。","（郭，2001，第5页，图3）",fig3Zh],
    ["House F13 in plan and section",dateEn,"Figure 3 records the angular room, entrance, hearth and postholes. A–A cuts across the room. B–B follows its length toward the entrance. Their vertical profiles appear below and to the left of the plan respectively.","Locate each cut on the plan before opening its section. A section records what the corresponding line passes through.","(Guo, 2001, p. 5, fig. 3)",fig3En]);
  add("f1",guo,"f1.webp",
    ["一号大型房屋","仰韶文化半坡遗址 · 2001年研究","一号房址平面约为10.8米×10.5米，中央有四根直径约45厘米的柱子。研究者结合建筑规模与其邻近聚落中央空间的位置，提出集会或仪式等用途的可能。","区分可测量的尺寸、支撑位置和对用途的解释。单凭建筑较大，无法确定其中举行过哪种活动。","（郭，2001，第6页）","论文第6页介绍一号房址的段落开头。论文该页另刊的建筑图属于大地湾遗址。"],
    ["The large house F1","Yangshao-period Banpo · Study published 2001","F1 measures about 10.8 by 10.5 metres. Guo describes four central posts about 45 centimetres in diameter. Its size and position near the central space informed an interpretation that gatherings or ceremonies may have taken place here.","Distinguish measured size and support positions from proposed uses. Size alone cannot identify a specific activity.","(Guo, 2001, p. 6)","Opening of the passage on F1, p. 6. The building illustrated nearby in the paper is at Dadiwan."]);
  add("limits",shi,"field50.jpg",
    ["大型房屋的记录缺口",fieldZh,"石兴邦回忆，一座大房屋在处理过程中没有留下所需的图纸和照片。部分遗迹随后被分段拆解，后人很难把取下的构件准确放回原位。该记述没有提供可与一号房址核对的编号。","如果现在只剩一件构件，能确定它原来支撑哪里吗？先说明需要什么位置记录，再决定哪些细节可以复原。","（石兴邦，2013，2021年节选）","口述节选配发的20世纪50年代半坡遗址照片，用于交代时代背景。"],
    ["A gap in the large-house record",fieldEn,"Shi recalled that a large house lacked the drawings and photographs he had hoped for. Later dismantling made the original relationships difficult to recover. The published recollection gives no number linking this building to F1.","If a structural piece survived alone, could you tell where it stood? Identify the missing positional evidence before attempting reconstruction.","(Shi, 2013, excerpt republished 2021)","Banpo in the 1950s, pictured in the oral-history excerpt. This contextual image dates the excavation."]);
  add("records",catalog,"excavation.jpg",
    ["从现场记录到发掘报告","1954—1957年发掘 · 1963年出版","中国科学院考古研究所和陕西省西安半坡博物馆合编《西安半坡》，由文物出版社出版。照片保存揭露时的状态，平面图记录水平分布，剖面图记录沿切线的垂直关系。现场笔记将观察与地点和操作步骤联系起来。","把四种记录放到对应位置。单独一张平面图无法保存土色、深度、揭露顺序等全部信息。","（中国科学院考古研究所、陕西省西安半坡博物馆，1963；石兴邦，2013）",photoZh],
    ["From field records to the excavation report","Excavated 1954–57 · Report published 1963","The Institute of Archaeology, Chinese Academy of Sciences, and the Xi’an Banpo Museum compiled the 1963 report. Photographs preserve appearance, plans record horizontal relationships and sections preserve vertical relationships along a cut. Notes attach observations to a place and an action.","Match each record to its contribution. A plan alone cannot preserve colour, depth and excavation sequence together.","(Institute of Archaeology, CAS & Xi’an Banpo Museum, 1963; Shi, 2013)",photoEn],shi);
  add("settlement",map,"settlement.jpg",
    ["半坡聚落的空间布局","西安半坡博物馆 · 2018年发布","馆方布局图展示居住区、制陶区、墓葬区及居住区周围的环壕。这些空间关系综合了多次调查和发掘。馆方示意图适合观察相对位置，不能据此量取区域的精确边界。","依次定位四类空间，比较制陶区、墓葬区和居住区的相对位置。对环壕用途的判断还需要更多证据。","（西安半坡博物馆，2018；郭，2001，第4页）","西安半坡博物馆《遗址平面布局图》。保留馆方原图及原文标注。"],
    ["The layout of the Banpo settlement","Xi’an Banpo Museum · Published 2018","The museum map places the residential area, pottery-making area, cemetery and the ditch around the living area in relation to one another. It combines findings from multiple investigations. Its schematic lines are unsuitable for exact boundary measurements.","Locate all four features. Compare the pottery area and cemetery with the residential area. The ditch’s purpose remains open to interpretation.","(Xi’an Banpo Museum, 2018; Guo, 2001, p. 4)","Map of Banpo Site, published by Xi’an Banpo Museum. Original bilingual lettering retained."]);
  add("methods",zhang,"excavation.jpg",
    ["为什么把小单位连起来？","20世纪50年代田野实践 · 2011年研究","张良仁讨论苏联田野课程时指出，小单位有助于测绘与控制地层，将相邻单位连起来揭露则有助于观察空间联系。石兴邦特别强调先保留痕迹，再据可见关系安排下一步。","本练习采用2米×2米教学网格。它让发现能够被再次定位，不能据此推定半坡所有探方的尺寸。","（张良仁，2011，第1053—1055页；石兴邦，2013）",photoZh],
    ["Why connect small excavation units?","1950s fieldwork · Historical study published 2011","Zhang relates small units to mapping and stratigraphic control in Soviet field teaching. Extending exposure across units can reveal spatial relationships. Shi recalled keeping traces in place and planning the next step after observation.","The exercise uses a two-by-two-metre teaching grid to record locations. This simulation cannot establish that all Banpo units had those dimensions.","(Zhang, 2011, pp. 1053–1055; Shi, 2013)",photoEn],shi);
  add("exchange",wang,"exchange.webp",
    ["考古知识如何传到中国？","1950年起的交流 · 2013年研究","1950年，苏联考古学家基谢廖夫访华讲学。讲座、译著与田野教学为中国学者提供了了解国外研究的渠道。解释半坡发掘者的选择，还需要对读其回忆和方法史研究。","把两种经验放在一起，再决定借鉴哪一项做法。检验长期采用，还需要后续案例和教学记录。","（王鹏、科米萨罗夫，2013；张良仁，2011）","王鹏、科米萨罗夫2013年论文题名页节选。"],
    ["How did archaeological knowledge travel?","Exchanges from 1950 · Study published 2013","Soviet archaeologist S. V. Kiselev lectured in China in 1950. Lectures, translations and teaching brought foreign research into reach. Understanding choices at Banpo also requires the excavator’s account and histories of field methods.","Bring the two experiences together and decide what serves the question at hand. Long-term adoption calls for evidence from later sites and teaching records.","(Wang & Komissarov, 2013; Zhang, 2011)","Title-page detail from the paper by Wang and Komissarov, 2013."]);
  window.ARCHIVES = data;
})();
