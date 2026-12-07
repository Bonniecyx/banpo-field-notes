'use strict';
function fieldHandoff(){
 const lines=[
 T('陶器、柱洞和灶坑都记下了。这段弧线可能属于一座房屋，可是墙痕到了探方边缘就断了。','We have recorded pottery, postholes and a hearth. The curve may belong to a house, but it stops at the edge of our trench.'),
 T('旁边还有房屋吗？只看这一小块，我们无法判断遗迹之间的距离和方向，也画不出整个居住区。','Were there houses next door? One small patch cannot tell us their spacing or orientation, or reveal the residential layout.'),
 T('扩大范围以后，要怎样把每一处发现放回同一张图？我们需要更系统的发掘和记录方法。去看看其他考古人员怎样处理类似的问题。','If we extend the excavation, how can every find be placed on one plan? We need a systematic way to excavate and record. Let’s investigate how another team approached a similar question.')];
 const i=s.bridgeStep||0;
 return dialogue(lines[i],i===2?btn('outbound',T('展开地图，寻找方法','Open the map to investigate'),'cta'):btn('bridge',i?T('我们还需要什么？','What else do we need?'):T('看看探方外面','Look beyond our trench'),'cta'));
}
function fieldFrames(){return [
 [T('一座埋在地下的木城','A timber town beneath the ground'),T('苏联时期，大诺夫哥罗德涅列夫区，1951—1962年。潮湿土层保存了中世纪街道的木铺面和宅地上的建筑。一段木头究竟属于房屋，还是街道？','Nerevsky excavation, Novgorod, Soviet Union, 1951–1962. Waterlogged ground preserved medieval timber streets and buildings on urban plots. Is a single timber part of a house or a street?'),T('走近木迹','Examine the timbers')],
 [T('只露出一角，能认出街道吗？','Can one patch reveal a street?'),T('先看小窗内的木迹。打开相邻区域，观察木料的排列能否连续追踪。','Look through the small opening. Expose the adjacent area and follow the alignment of the timbers.'),T('揭开相邻区域','Expose the adjacent area')],
 [T('一张图需要共同的位置基准','Give the records a shared reference'),T('把记录纸对准参照线，再标出木铺面和邻近建筑。只有知道它们各自在哪里，才能比较方向和距离。','Align the drawing sheet, then mark the pavement and the nearby building. Their positions let you compare orientation and distance.'),T('对齐记录纸','Align the drawing sheet')],
 [T('同一处街道，也有不同年代','One street, several surfaces'),T('看原图中的街道剖面。居民曾反复重铺木路。平面帮助判断街道与建筑的位置，剖面帮助区分先后，避免把不同时期的木迹拼在一起。这是方法比较。接下来回到1950年，另查哪些交流确有文献记录。','Inspect the published street section. Residents resurfaced the road repeatedly. Plans locate streets relative to buildings. Sections separate successive surfaces so timbers of different dates stay distinct. This is a comparison. Now turn back to 1950 to trace independently documented exchanges.'),T('这些经验怎样传到中国？','How did field knowledge reach China?')]
]}
function channelFrames(){return [
 [T('学术交流的方向','Follow the exchange'),T('现在把地图当作一张交流图。时间拨回1950年。点亮路线，看讲学者和书面材料怎样把苏联考古研究带入中国学界。','Read this as a map of exchange. Turn back to 1950. Trace the route by which lectures and publications brought Soviet archaeological work to readers in China.'),T('标出传播方向','Trace the direction')],
 [T('听讲是一条接触渠道','Learning through lectures'),T('1950年3月，基谢廖夫来华讲学，讨论了仰韶彩陶等问题。打开听讲笔记，看面对面交流与阅读书面记录各能留下什么。黑板为教学设想。','In March 1950 S. V. Kiselev lectured in China, discussing Yangshao painted pottery among other topics. Open the listener’s notebook to compare spoken explanation with a written record. The blackboard is illustrative.'),T('打开听讲笔记','Open the listener’s notes')],
 [T('从书目到可以讨论的方法','From publications to field questions'),T('1956年，《考古通讯》刊载田野考古课程大纲和居址发掘文章的译文。翻开两张书目卡，看两类文献分别能帮助读者思考什么。','In 1956 Kaogu Tongxun published translations of a field archaeology syllabus and an article on settlement excavation. Turn the two catalogue cards to examine the different questions they support.'),T('翻开课程大纲','Turn the syllabus card')],
 [T('把方法带到自己的桌面','Try a method at the Chinese worktable'),T('回到半坡那段断开的墙痕。在图上试放单位编号和共同参照线：如果相邻单位都保留位置，能多回答什么问题？','Return to the wall trace at Banpo. Try adding unit numbers and a common reference. What becomes possible when neighbouring units retain their positions?'),T('放上编号和参照线','Add numbers and a reference line')],
 [T('带着一个问题回到半坡','Return with a question'),T('编号能保留位置，可是预定的探方边缘恰好截断了墙痕。学到的方法可以直接用吗？回到现场，由你来选择。','Numbers preserve location, yet the planned trench edge cuts across the wall trace. Can you apply the method unchanged? Return to the field and decide.'),T('回到半坡作出选择','Return to Banpo and decide')]
]}
function timberPlan(progress){
 return `<div class="timberChart ${progress>=1?'exposed':''} ${progress>=2?'surveyed':''} ${page==='fieldcase'&&s.fieldFrame===2&&s.sceneWork?'aligned':''}"><div class="woodRoad"></div><div class="woodHouse"></div><div class="woodHouse second"></div><div class="surveyMesh"></div><i class="soilCover"></i>${progress>=2?`<b class="fieldTag roadTag">① ${T('木铺面','Pavement')}</b><b class="fieldTag houseTag">② ${T('建筑木迹','Building timbers')}</b>`:''}</div>`;
}
function fieldVisual(i,n){
 if(i===0)return `<div class="fieldArrival">${sprite('guide','use')}<b>${T('大诺夫哥罗德 · 涅列夫区','Novgorod · Nerevsky End')}</b></div>`;
 if(i===1||i===2)return timberPlan(i===1?(n?1:0):(n>=2?2:1))+(i===2&&n===1?`<div class="alignStrip">⌖　① ┄┄ ②</div>`:'');
 return `<div class="compareField"><div class="fieldSummary">${timberPlan(2)}<small>${T('同层平面 · 教学示意','Same-horizon plan · Teaching diagram')}</small></div><div class="primaryPlate"><img src="${A('novgorod').img}" alt="${E(L('novgorod').caption)}"><small>${E(L('novgorod').caption)}</small></div></div>`;
}
function exchangeVisual(i,n){
 if(i===0)return `<div class="exchangeMap ${n?'traced':''}"><b>${T('苏联','Soviet Union')}</b><i></i><b>${T('中国','China')}</b></div>`;
 if(i===1)return `<div class="listeners" aria-hidden="true">${sprite('female','read')}${sprite('male','read')}</div><div class="lectureNotes">${sprite('guide','use')}${n?`<div class="memoLeaf"><b>${T('听讲笔记','Lecture notes')}</b><p>${T('仰韶彩陶 · 讲演经过翻译与出版，讨论得以传给更多读者。','Yangshao pottery · Translation and publication brought the talks to more readers.')}</p><small>${T('教学重现，非讲稿摘录','Illustration, not a lecture transcript')}</small></div>`:''}</div>`;
 if(i===2)return `<div class="translationCards">${[[T('田野考古方法教学大纲','Field archaeology syllabus'),T('阿乌杜辛 · 第1期，80—84页','Avdushin · No. 1, pp. 80–84'),T('课程如何组织田野训练？','How can a course organise field training?')],[T('特里波里居址的田野工作','Fieldwork at Tripolye settlements'),T('帕谢克 · 第3期，101—112页','Passek · No. 3, pp. 101–112'),T('怎样在居址范围内观察建筑？','How can buildings be studied across a settlement?')]].map(([title,author,msg],k)=>`<article class="${n>k?'turned':''}"><small>1956 · ${T('译介书目','Translated work')}</small><h3>${title}</h3><b>${author}</b>${n>k?`<p>${msg}</p>`:''}</article>`).join('')}</div>`;
 return `<div class="localDraft ${n||i===4?'numbered':''}"><i></i><b>①</b><b>②</b><span>${T('教学草图 · 半坡的局部墙痕','Teaching sketch · A partial wall at Banpo')}</span></div>`;
}
function researchScene(){
 const field=page==='fieldcase',i=field?(s.fieldFrame||0):(s.channelFrame||0),n=s.sceneWork||0;
 const frames=field?fieldFrames():channelFrames(),[title,body,action]=frames[i];
 const needed=field?[0,1,2,0][i]:[1,1,2,1,0][i],active=n<needed;
 const workLabel=n===1&&needed===2?(field?T('登记两处木迹','Register both features'):T('翻开居址发掘文章','Turn the settlement article')):action;
 const nextLabel=i===frames.length-1?action:(needed===0?action:T('继续调查','Continue the investigation'));
 const source=field?'novgorod':['exchange','lecture1950','translation1956','methods','banpo'][i];
 const feedback=field?[null,T('并排铺排的木料向相邻区域延续。现在可以沿着它追踪街面。','Parallel timbers continue into the next area. You can now trace the street surface.'),T('两条记录有了共同参照。把它们放到同一层的平面上，才能读出相对位置。','Both records now share a reference. Plot them on the same horizon to read their relative position.'),null][i]:[T('箭头指向中国。刚才的地图记录玩家的旅行，这张图追踪学术交流。','The arrow points to China. The travel map followed your journey. This one follows scholarly exchange.'),T('这次讲学提供了接触苏联考古研究的机会。课堂人物、笔记和黑板内容为教学重现。','The lectures offered access to Soviet archaeological research. The people, notes and blackboard here are a classroom reconstruction.'),T('课程大纲可以传递训练思路，居址研究提供具体案例。书目卡上的问题是本课的导读。','A syllabus can convey an approach to training. A settlement study supplies a worked case. The questions on these cards are lesson prompts.'),T('两个单位中的墙痕现在可以对照。是否扩大揭露范围，仍由现场证据和研究问题决定。','The two wall traces can now be compared. The field evidence and question guide the decision to extend excavation.'),null][i];
 return `<main class="workshop ${field?'fieldSet':'channelSet'} frame${i}"><header><div><small>${field?T('第二章 · 田野方法比较','Chapter 2 · Comparing field methods'):T('第二章 · 知识传播','Chapter 2 · Knowledge in motion')}　${i+1} / ${frames.length}</small><h1>${title}</h1></div>${ref(source,T('打开史料','Open source'))}</header><div class="stageCanvas">${field?fieldVisual(i,n):exchangeVisual(i,n)}<small class="sceneCredit">${field&&i===3?T('文献图版','Published figure'):T('教学情境重绘','Illustrated teaching scene')}</small></div><div class="studySpeech">${sprite(s.sex,'read')}<div><p>${body}</p>${n&&!active&&feedback?`<b>${feedback}</b>`:''}</div></div><footer>${i?btn('sceneBack',T('上一幕','Previous scene'),'chip'):''}${!field?btn('calendar',T('查阅交流年历','Consult calendar'),'chip'):''}${btn(active?'sceneWork':'sceneNext',active?workLabel:nextLabel,'cta')}</footer></main>`;
}
function roundAction(a,v){
 switch(a){
 case 'archiveSection':s.sect=v;audio('page');draw();return true;
 case 'bridge':s.bridgeStep=Math.min(2,(s.bridgeStep||0)+1);render();return true;
 case 'sceneWork':s.sceneWork=(s.sceneWork||0)+1;audio('page');render();return true;
 case 'sceneBack':case 'sceneNext':{
 const field=page==='fieldcase',key=field?'fieldFrame':'channelFrame',last=field?3:4;
 let step=s[key]||0;s.sceneWork=0;audio('page');
 if(a==='sceneNext'&&step===last){if(field)s.channelFrame=0;go(field?'exchangeScenes':'returning')}
 else{s[key]=Math.max(0,step+(a==='sceneNext'?1:-1));render()}return true}
 case 'calendar':go('timeline');return true;
 case 'returnExchange':go('exchangeScenes');return true;
 case 'observeF3':{const i=Number(v);if(i===f3Count()){add(s.observed,'f3'+i);add(s.labels,i);audio('found');s.f3Focus=i;render()}return true}
 case 'f3Next':s.f3Focus=null;render();return true;
 case 'bookFlip':s.bookSpread=1-Number(s.bookSpread||0);selected='';audio('page');render();return true;
 default:return false}
}
function f3Count(){return [0,1,2].find(i=>!s.observed.includes('f3'+i))??3}
function guidedHouse(){
 const count=f3Count(),focus=s.f3Focus,all=count===3,step=all?2:(focus!=null&&focus<count?focus:count);
 const questions=[T('房屋有多大？沿外圈找到边界。','How far did the house extend? Follow its outer edge.'),T('屋顶可能靠什么支撑？找到图中箭头所指的柱洞。','What might have supported the roof? Find the posthole indicated on the original drawing.'),T('室内哪里发生过用火活动？找到灶坑。','Where was fire used inside the house? Locate the hearth.')];
 const findings=[T('外圈的弧形痕迹圈出了大致的房屋范围。未保存的墙高仍然未知。','The curved trace gives us the approximate footprint. Wall height remains unknown.'),T('柱洞可能是木柱留下的痕迹。孔位的间距和分布为推测支撑方式提供依据。','A posthole may mark a former timber post. Spacing and distribution help us infer how the house was supported.'),T('灶坑位于房屋内部。把它与入口、边界和柱洞对照，可以研究用火活动和室内空间的安排。','The hearth lies inside the house. Its position relative to the entrance, boundary and posts helps us study fire use and interior space.')];
 const marks=['◇','○','△'],coords=[[13,51],[55.3,61.5],[47.7,49]];
 const pts=coords.map(([x,y],i)=>((i<=step||all)?btn('observeF3',marks[i],'f3Mark colour'+i,i,`style="left:${x}%;top:${y}%" aria-label="${features()[i]}" ${i!==count?'disabled':''}`):'')).join('');
 return head(T('从三处痕迹读懂一座房屋','Read a house from three traces'),T('任务 · 在三号房址的同一张原图上，依次寻找范围、支撑和室内活动的证据。','Mission · Use the original F3 drawing to investigate the footprint, supports and activities within the house.'))+`<div class="houseLab"><figure class="housePlate"><div class="plateCrop"><div class="f3Camera ${all?'wide':'focus'+step}"><img src="archive/f3.webp" alt="${T('三号房址原图','Published F3 drawing')}">${pts}</div></div><figcaption>${T('郭，2001，第4页，图1。彩色符号为游戏标记。','Guo, 2001, p. 4, fig. 1. Coloured symbols are game annotations.')}</figcaption></figure><section class="houseCard"><small>${T('三号房址 · 观察单','F3 · Observation sheet')}</small><h2>${all?T('三条线索合在一起','Bring the three clues together'):features()[step]}</h2><p>${all?findings[2]:questions[step]}</p>${all?features().slice(0,3).map((name,i)=>`<div class="clueLine">${marks[i]}　${name} · ${[T('范围','Extent'),T('支撑','Support'),T('用火位置','Fire use')][i]}</div>`).join(''):focus!=null&&focus<count?`<p class="clueLine">${findings[step]}</p>${btn('f3Next',T('看下一条线索','Inspect the next clue'),'cta')}`:btn('observeF3',T('观察图中','Inspect ')+marks[step]+' '+features()[step],'cta',step)}${all?`<p>${T('把边界圈出的范围、柱洞标出的位置和灶坑占用的空间叠在一起，才逐步读出了这座房屋的基本结构。','Together the outline, post positions and hearth reveal how the footprint, supporting structure and occupied space relate.')}</p>`:''}</section></div>${row(['collapsed','f3','postholes','hearth','f13','f1','limits'].map(k=>ref(k)).join(''))}${all?note(T('现在把这座房屋放回半坡。附近还有哪些房屋、工作区和墓地？回到研究室，用不同资料研究它们的位置关系。','Now place this house back at Banpo. What other houses, work areas and burials lay nearby? Combine the records to study their spatial relationships.'))+row(next('records',T('带着图纸回研究室','Take the drawing to the study'))):''}`;
}
const folioImages=['archive/excavation.jpg','archive/f3.webp','archive/f13-aa.webp','art/board.png'];
function binder(left,right){
 return `<div class="binder"><div class="folio">${left}</div><div class="bindingRings" aria-hidden="true">${'<i></i>'.repeat(6)}</div><div class="folio">${right}</div></div>`;
}
function recordBook(){
 const spread=s.bookSpread||0;
 function sheet(i){const done=s.records.includes(i);return `<div class="folioPicture"><img src="${folioImages[i]}" alt="${recs()[i]}"></div><h2>${recs()[i]}</h2>${btn('rec',done?'✓ '+T('已归档','Filed'):T('拿起资料','Pick up record'),'chip '+(selected==='rec:'+i?'on':''),i,drag('rec:'+i)+(done?' disabled':''))}<p>${done?uses()[i]:T('它保存了哪类信息？在下方选择资料用途。','What information survives in this record? Choose its use below.')}</p><small>${i===3?T('记录板为教学示意','Illustrated field board'):T('档案原图','Source image')} · ${i+1}/4</small>`;}
 return head(T('研究室 · 把证据装订成册','In the study · Bind the evidence'),T('先拿起一页上的资料，再选它能回答的问题，也可以把资料拖到用途上。翻页收齐四份记录。','Pick up a record and choose the question it answers, or drag it onto a use. Turn the pages to file all four.'))+binder(sheet(spread*2),sheet(spread*2+1))+row(btn('bookFlip',spread?T('翻回前两页','Previous spread'):T('翻到后两页','Next spread'),'chip')+ref('records',T('发掘报告档案','Report dossier')))+`<div class="bookAnswers">${[2,0,3,1].map(i=>btn('match',uses()[i]+(s.records.includes(i)?' ✓':''),'chip',i,`data-drop="rec:${i}" ${s.records.includes(i)?'disabled':''}`)).join('')}</div>${s.records.length===4?note(T('照片保存样貌，平面和剖面保存不同方向的位置，现场记录说明这些观察是怎样得到的。现在可以把它们放回聚落总图。','Photos preserve appearance. Plans and sections preserve position in different directions. Field notes explain how the observations were made. Now place these records on the settlement plan.'))+row(next('map',T('展开聚落总图','Unfold the settlement map'))):''}`;
}
function fusionSequence(){
 const d=$('.desk');if(!d){render();return}
 const cards=[...d.querySelectorAll('.card')];d.classList.add('merging');
 cards.forEach(card=>{card.disabled=true});
 const motifs=['▰','✦','☁','🦴','🖌'];
 const ring=document.createElement('div');ring.className='fusionBurst';ring.setAttribute('aria-hidden','true');
 ring.innerHTML=Array.from({length:18},(_,i)=>{const angle=i*2.4;return `<i style="--x:${Math.cos(angle)*(70+i%5*20)}px;--y:${Math.sin(angle)*(55+i%7*10)}px;--spin:${i*33}deg;--delay:${Math.floor(i/6)*110}ms;--size:${16+i%4*5}px">${i%5===4?art('brush'):motifs[i%5]}</i>`}).join('');d.append(ring);
 audio('ding');afterScene(lite()?50:1400,()=>{if(page==='opening'){render();toast(T('拼合成功！','Methods combined!'))}});
}
function summaryBook(){
 const left=`<div class="folioPicture"><img src="art/book.png" alt=""></div><h2>${T('我们怎样选用方法','How we chose methods')}</h2><p><b>${T('主动选择','Active selection')}</b> · ${T('讲学与译介提供了可供比较的经验。面对半坡的墙痕，你选择了能保存位置关系的记录方法。','Lectures and translations offered material for comparison. At Banpo you chose records that preserve spatial relationships.')}</p>${ref('translation1956',T('查看译介书目','Read the bibliography'))}`;
 const right=`<div class="folioPicture"><img src="archive/settlement.jpg" alt="${T('半坡聚落总图','Banpo settlement plan')}"></div><h2>${T('从房屋到聚落','From house to settlement')}</h2><p><b>${T('本土化调整','Adaptation')}</b> · ${T('把记录单位连接起来，随建筑遗迹延伸揭露范围，才看见更完整的空间关系。','Linking records across units and following features beyond a trench revealed more of their spatial relationships.')}</p>${ref('methods',T('查看发掘依据','Read field evidence'))}<p><b>${T('长期融入','Lasting integration')}</b> · ${T('要判断这些做法是否成为长期传统，还需比较后来遗址的记录、手册与训练制度。','Later excavation records, manuals and training practices are needed to establish a lasting tradition.')}</p>${ref('records',T('查看记录档案','Consult excavation records'))}`;
 return head(T('田野手账完成','Field journal complete'),T('知识传播 → 本土化调整 → 考古知识发展','Knowledge transfer → Local adaptation → Archaeological knowledge development'))+binder(left,right)+row(btn('home',T('返回探险营地','Return to base camp'),'cta')+btn('archive',T('重读历史档案','Revisit the archive'),'chip','list'));
}
