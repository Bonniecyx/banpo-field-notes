(() => {
  const article = "https://edspace.american.edu/silkroadjournal/v16_2018_rodionova_frenkel/";
  const wang = "https://sciup.org/dissemination-of-the-soviet-and-russian-archaeological-literature-in-china-147220307";
  const methodHistory = "https://doi.org/10.1017/S0003598X00068484";
  const referenceImage = "https://www.kashikoken.jp/under_construction/wp-content/uploads/2020/03/kiyo43-liu.pdf#page=10";
  Object.assign(window.ARCHIVES, {
    novgorod: {
      img: "archive/novgorod-pavement.jpg", url: article, imageUrl: article,
      zh: {
        title: "诺夫哥罗德的木铺街道",
        date: "涅列夫斯基发掘区 · 1951—1962年",
        body: "在中世纪的诺夫哥罗德，街面随着泥土堆积而抬高，人们在旧木路上续铺新路。潮湿土层保存了木材。照片中，每一排原木的端头都能和相邻原木对照；沿剖面向上看，还能辨认一层层重铺的街面。研究者可用木材年轮帮助判定铺设年代。",
        task: "沿同一层横向找相连的木材，再上下比较几层。把这种对空间关系的观察带回半坡。这两个遗址提供了可比较的问题，关于半坡直接采用此地工序的证据仍然不足。",
        credit: "（罗季奥诺娃、弗连克尔，2018，第58页，图12；图源为科尔钦、亚宁，1982，第30页，图9）",
        caption: "大街木铺路面剖面，涅列夫斯基发掘区。照片右侧为发掘时的原始编号标记。"
      },
      en: {
        title: "A timber street at Novgorod",
        date: "Nerevsky excavation · 1951–1962",
        body: "As mud and debris raised the surface of medieval Novgorod’s streets, residents laid fresh timbers over earlier paving. Wet soil preserved the wood. The cut through Velikaya Street reveals how logs lay beside one another and how new surfaces accumulated above old ones. Tree rings help date the timbers.",
        task: "Follow one course sideways, then compare it with courses above and below. Take this question about spatial relationships back to Banpo. The comparison alone cannot establish a direct transfer of this excavation procedure.",
        credit: "(Rodionova & Frenkel’, 2018, p. 58, fig. 12, after Kolchin & Ianin, 1982, p. 30, fig. 9)",
        caption: "Cut through the successive timber pavements of Velikaya Street at the Nerevsky excavation. The numbered markers at right are original to the photograph."
      }
    },
    lecture1950: {
      img: "archive/lecture-record.webp", url: wang, imageUrl: wang,
      zh: {
        title: "讲座如何成为可传播的文字",
        date: "1950年3月 · 苏联学者访华",
        body: "基谢廖夫（文献也译作吉谢列夫）应邀访华，向中国听众介绍苏联历史科学、考古研究，并讨论仰韶彩陶等问题。这些讲演随后得到翻译和出版。讲座与译本让没有到过苏联的读者也能接触相关讨论。",
        task: "区分三件事：学者到访、听众接触一种观点、发掘者实际采用一种方法。后两者各需要不同的史料。",
        credit: "（王鹏、科米萨罗夫，2013，第45—46页；张良仁，2011）",
        caption: "王鹏、科米萨罗夫中文论文第45页局部，原文采用“吉谢列夫”的译名。"
      },
      en: {
        title: "From a lecture to a publication",
        date: "March 1950 · A Soviet scholar visits China",
        body: "Invited to China, S. V. Kiselev introduced Soviet historical and archaeological research and discussed subjects including Yangshao painted pottery. His talks were translated and published, giving readers who had never visited the Soviet Union a route to those discussions.",
        task: "Distinguish a scholar’s visit, exposure to an idea and adoption of a field technique. Each claim calls for its own evidence.",
        credit: "(Wang & Komissarov, 2013, pp. 45–46; Zhang, 2011)",
        caption: "Detail from the published Chinese text of Wang and Komissarov, p. 45, dating Kiselev’s visit."
      }
    },
    translation1956: {
      img: "archive/translation-record.webp", url: methodHistory, imageUrl: referenceImage,
      zh: {
        title: "两篇进入中文期刊的田野材料",
        date: "1956年 · 《考古通讯》第1期与第3期",
        body: "第1期刊登了阿乌杜辛的《“田野考古工作方法”教学大纲》（第80—84页）。第3期刊登了帕谢克关于特黎波里居址田野考查的译文（第101—112页）。读者既能看到如何安排田野训练，也能读到以居址为对象的具体讨论。",
        task: "把教学大纲放在“训练”一栏，把居址研究放在“案例”一栏。两种文献都在半坡主要发掘已经开始后刊行；出版年不能证明第一季发掘采用了其中的工序。",
        credit: "（阿乌杜辛，1956；帕谢克，1956；张良仁，2011，第1053—1055页）",
        caption: "刘斌、张婷2020年论文的注28、29列出两篇1956年译介材料。此处展示书目记录。"
      },
      en: {
        title: "Two field texts in a Chinese journal",
        date: "1956 · Issues 1 and 3 of Kaogu Tongxun",
        body: "Issue 1 published D. A. Avdushin’s field-methods syllabus (pp. 80–84). Issue 3 carried a translation of T. S. Passek’s study of field investigation at Trypillia settlements (pp. 101–112). Readers could compare the organisation of field training with a discussion of work on a particular kind of settlement.",
        task: "File the syllabus under training and the settlement study under cases. Both appeared after excavation at Banpo had begun. Publication dates alone cannot explain its first field season.",
        credit: "(Avdushin, 1956; Passek, 1956; Zhang, 2011, pp. 1053–1055)",
        caption: "Notes 28 and 29 in Liu and Zhang’s 2020 study identify the two translations. This image is a bibliographic excerpt."
      }
    }
  });
})();
