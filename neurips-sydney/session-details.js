(() => {
  const n = 'https://neurips.cc/virtual/2026/';
  const oral = (id, topic, authors) => ({topic, people: `作者：${authors}`, link: `${n}oral/${id}`});
  const part = (time, topic, people) => ({time, topic, people});
  const session = (label, parts) => ({credits: [['主办', 'NeurIPS 2026 主会'], ['形式', '按论文作者列出，现场讲者未单独公布']], label, parts});
  const noTalk = (host, format) => ({credits: [['主办', host], ['形式', format]]});
  const poster = {credits: [['主办', 'NeurIPS 2026 主会'], ['形式', '海报交流；下列为论文作者，现场讲解人未单独公布']]};
  const systemsHosts = 'Divya Mahajan、Patrick Musau、Phitchaya Mangpo Phothilimthana、Haoran Qiu、Mimee Xu、Dan Zhang';

  window.SYDNEY_SESSION_DETAILS = {
    'expo-kernels': {
      credits: [['主办', 'Together AI'], ['讲者', 'Reyna Abhyankar（系统研究工程师）、Will Van Eaton（推理与微调产品营销）']],
      overview: 'Together Compiler 用 Agent 搜索更快的 GPU kernel 组合，再通过实测验证速度和正确性。它优化的是推理程序，不是芯片布局布线；候选生成和评估的流程可与 CoEvoP&R 对照。',
      links: [['Together Compiler 技术文章', 'https://www.together.ai/blog/together-compiler-continual-compilation-for-ai-inference']],
    },
    'dec6-lunch': {
      credits: [['形式', '自行午餐，不是会议供餐']],
      links: [['GOMEX 新用户优惠', 'https://www.guzmanygomez.com.au/gomex/']],
    },
    'expo-apple-on-device': {
      credits: [['主办', 'Apple Machine Learning Research'], ['讲者', 'Oncel Tuzel（Apple Distinguished Scientist）']],
      overview: '分享模型和训练方法如何一起设计以适应端侧硬件。例子包括 MobileCLIP、FastVLM 的速度与精度取舍，以及小模型如何按需从外部记忆读取知识。',
      links: [['Apple 官方参会日程', 'https://machinelearning.apple.com/updates/apple-at-neurips-2026']],
    },
    'expo-baseten-rl': {
      credits: [['主办', 'Baseten'], ['讲者', '官方场次页未列个人姓名']],
      label: '展开 workshop 内容',
      parts: [
        part('', '先查训练流程是否正确，再比较强化学习方法', ''),
        part('', '用可检查的奖励与多次采样结果评估训练，排查模型钻奖励漏洞', ''),
        part('', '议程计划演示 Loops：从接入任务和奖励，到发起训练、查看结果并部署', ''),
      ],
      links: [['Baseten Loops 技术介绍', 'https://www.baseten.co/blog/introducing-serverless-loops/']],
    },
    'dec6-hallway': {credits: [['形式', '自主交流时间，不是已预约会面，也不是官方活动']]},
    'expo-snacks': noTalk('NeurIPS Expo', '官方茶歇，无报告安排'),
    'intel-bottlenecks': {
      credits: [['主办', 'Intel'], ['讲者', 'Guy Tamir（Intel）']],
      overview: '用 INT4 压缩推理缓存，比较推测解码、多 token 预测与 DFlash，讨论它们怎样影响首 token 延迟、吞吐量、显存和能耗。',
      links: [['Intel 悉尼活动页', 'https://www.intel.com/content/www/us/en/developer/community/event/neurips-resources.html']],
    },
    'expo-scale-agents': {
      credits: [['主办', 'Scale AI'], ['议程列出的讲者', 'Mohamed Elfeki（Applied ML 负责人）、Ying Liu（Agents Research 负责人）']],
      overview: '把真实代码库和工作流程转成能验证结果的任务，再区分训练和测试环境。重点看自动检查、人工抽查和留出任务如何减少 Agent 投机。',
    },
    'dec6-haymarket-dinner': {credits: [['形式', '自行晚餐，不需要会议报名']]},
    'dec6-unplugged': noTalk('Craftship；活动页列 Jeremy Yee 等为主持团队', '桌游与自由交流，无正式报告；仅在候补转正后前往'),
    'tq-dinner': {
      credits: [['主办', 'TQ Ventures'], ['嘉宾', 'Gabriel Kreiman（Engramme 联合创始人兼 CEO）'], ['主持', 'Jonathan Waldorf（TQ Ventures 活动主持）']],
      overview: '从人类记忆研究出发，讨论 AI 应该记住什么、忘掉什么，以及怎么检验记忆机制是否有帮助。先对谈，后晚餐交流。已满，可候补。',
    },
    'tutorial-pareto': {
      credits: [['主办', 'NeurIPS Tutorials'], ['讲者', 'Jia (Kevin) Liu（Ohio State）、Chaosheng Dong（Pinterest）、Lisha Chen（University of Rochester）'], ['讨论嘉宾', 'Tianyi Chen（Cornell Tech）、Kaiyi Ji（University at Buffalo）']],
      overview: '先讲 Pareto 前沿、如何把多个指标合成一个目标，以及不同偏好如何改变解的选择，再讲分布式优化、双层优化和多目标 RL。对 ScorePlace 的 Pareto archive 最有用。',
      links: [['教程材料', 'https://moo-tutorial.github.io/']],
    },
    'tutorial-bandits': {
      credits: [['主办', 'NeurIPS Tutorials'], ['讲者', 'Aadirupa Saha（UIC）、Arun Verma（Singapore–MIT Alliance for Research and Technology）、Djallel Bouneffouf（IBM Research）']],
      label: '讲者分工与讨论嘉宾',
      parts: [
        part('', '模型选择与 Agent 自我改进', 'Aadirupa Saha'),
        part('', '适应、个性化、多 Agent 协调与人类反馈', 'Arun Verma'),
        part('', '实作演示', 'Djallel Bouneffouf'),
        part('', '讨论：有理论依据的方法能否比启发式方法更可靠？', 'Akshay Krishnamurthy、Branislav Kveton、John Langford、Lihong Li、Paul Liang、Armando Solar-Lezama；Aadirupa Saha 主持'),
      ],
      links: [['讲者发布的分议程', 'https://sites.google.com/view/neurips26-tutorial-rl-for-agen/home']],
    },
    welcome: noTalk('NeurIPS 2026', '主会欢迎酒会，未公布讲者名单'),
    'reactor-nvidia': noTalk('Reactor 与 NVIDIA', '两家公司团队参加；主办方明确不设报告，以 world models、实时运行和 physical AI 为交流主题'),
    'posters-one': poster,
    'poster-setup': {credits: [['形式', '布展准备，非报告；按 NeurIPS 官方布展时间执行']]},
    edisco: {credits: [['主办', 'NeurIPS 2026 主会'], ['现场展示', 'Ruogu Chen（University of Alberta）'], ['论文作者', 'Ruogu Chen、Jie Han']]},
    'prolific-dec8': {
      credits: [['主办', 'Prolific'], ['活动页列出的主持团队', 'Victoria Price、Bradley Fehler、Aaron Tian'], ['形式', '晚餐与自由交流，无正式报告安排']],
      overview: '21:30 开餐。适合聊如何用人工标注训练和评估模型。活动接近满额，收到批准和入场二维码后再去。',
    },
    'posters-three': poster,
    'oral-optimization': session('展开 6 篇口头报告与作者', [
      oral(155337, '同步与异步 SGD：什么时候值得用异步？', 'Grigory Begunov、Alexander Tyurin'),
      oral(148400, '根据单样本损失比较调整梯度', 'Israel Rodrigues Soares、Pedro Benedetti、Thanda Shwe、Israel Mendonca、Masayoshi Aritsugi'),
      oral(150987, '正则化跟随领先者算法在约束优化中的不收敛问题', 'Ioannis Anagnostides、Ioannis Panageas、Nikolas Patris、Tuomas Sandholm'),
      oral(154660, '随机顺序下的在线学习后悔界', 'Shinsaku Sakaue、Yuichi Yoshida'),
      oral(148312, '从校准误差到可检验的决策改进', 'Konstantina Bairaktari、Lunjia Hu、Huy Nguyen、Jonathan Ullman'),
      oral(150364, '不完美压缩下的预测与近似描述长度', 'Qian Li、Xinyu Mao、Shang-Hua Teng、Guangxu Yang'),
    ]),
    'posters-four': poster,
    'sglang-ricursive': {
      credits: [['主办', 'SGLang / LMSYS Org 与 Ricursive Intelligence'], ['短讲嘉宾', 'Alex Nails（RadixArk）、Dan Zhang（Ricursive Intelligence）、Qijia Shen（Eigent AI）']],
      label: '展开三位嘉宾的短讲主题',
      parts: [
        part('20:30 起', 'SGLang 如何支持多种硬件', 'Alex Nails · SGLang 核心贡献者'),
        part('', 'Ripple-65B 与本地模型能力', 'Dan Zhang · Ricursive LLM 负责人'),
        part('', '用 Miles 训练 DaisyRose-27B 的长程 Agentic RL', 'Qijia Shen'),
      ],
    },
    'diffusion-after-dark': noTalk('Rapidata', '开放交流；主题是扩散、生成媒体及人类反馈，活动页未列正式讲者'),
    'i14-breakfast': noTalk('i14（活动页主持：Michael Diamond）', 'i14 团队简短开场，随后自由交流；未公布单独讲者'),
    'posters-five': poster,
    'oral-diffusion': session('展开 5 篇口头报告与作者', [
      oral(149476, '随机过程的流映射学习', 'Sam McCallum、Zander Blasingame、Timothy Herschell、Niklas Rindtorff、Alexander Tong、James Foster'),
      oral(148998, '用相关噪声改变扩散采样', 'Hadar Davidson、Noam Issachar、Sagie Benaim'),
      oral(154173, 'ParetoSlider：对扩散生成的多项奖励做连续控制', 'Shelly Golan、Michael Finkelson、Ariel Bereslavsky、Yotam Nitzan、Or Patashnik'),
      oral(153570, '噪声能量分布怎样影响视觉预训练', 'Ching Lam Choi、Antonio Torralba、Phillip Isola、Stefanie Jegelka'),
      oral(151145, 'EntiRE：文本到图像模型的概念擦除', 'Fengyuan Yu、Yuyuan Li、Xiaohua Feng、Li Zhang、Jiaming Zhang、Xiang Liu、Jun Wang、Chaochao Chen'),
    ]),
    'posters-six': poster,
    'nvidia-researcher': noTalk('NVIDIA Research', '研究者酒会，以认识同行和延续会场交流为主；未公布正式报告'),
    diffulm: {
      credits: [['主办', 'DiffuLM 组委会：Jinjie Ni、Shansan Gong、Amin Karimi Monsefi 等'], ['上午邀约讲者', 'Stefano Ermon（Stanford）、Subham Sahoo（MBZUAI）、Arash Vahdat（NVIDIA Research）']],
      overview: '扩散语言模型的基础、采样效率和推理。重点看离散生成有哪些方法能迁移到组合优化。主办方公布了讲者和时段，未在分议程列这三场的正式题目。',
      label: '展开上午分议程',
      parts: [part('08:25–09:00','邀请报告','Stefano Ermon'),part('09:00–09:35','邀请报告','Subham Sahoo'),part('09:35–10:35','海报与茶歇',''),part('10:35–11:10','邀请报告','Arash Vahdat')],
    },
    'neur-reps': {
      credits: [['主办', 'NeurReps 组委会：Louisa Cornelis、Francisco Acosta、Alison Pouplin、David Klindt、Fatih Dinc、Nina Miolane'], ['下午讲者', 'Ekdeep Lubana（Goodfire AI）、Kanaka Rajan（Harvard）、Phillip Isola（MIT）、Peng (Paul) Yuan（复旦）等']],
      overview: '按主办方暂定分议程安排行程。优先听表示几何，以及 14:00 开始的论文短讲中的扩散算子几何。',
      label: '展开下午分议程（暂定）',
      parts: [
        part('13:00–13:30','表示几何与模型行为的可解释性','Ekdeep Lubana'),
        part('13:30–14:00','通过多 Agent 强化学习理解神经计算','Kanaka Rajan'),
        part('14:00–14:30','论文短讲：感觉感受野、扩散算子几何、归一化注意力的可辨识性','Agnese Adorante、Kanishka Reddy、James Amarel'),
        part('15:00–15:30','不同模型之间是否存在通用表示','Phillip Isola'),
        part('15:30–16:00','小鼠记忆加工中的神经活动与吸引子','Peng (Paul) Yuan'),
        part('16:00–16:30','讨论：拓扑、几何与神经科学','Aditya Nair、Hidenori Tanaka；David Klindt 主持'),
      ],
    },
    'workshop-reception': noTalk('NeurIPS 2026', 'Workshop 官方酒会，无正式报告；需 Workshop 通行证'),
    'mlsys-morning': {
      credits: [['主办', `ML for Systems 组委会：${systemsHosts}`], ['讲者', 'Saibal Mukhopadhyay（Georgia Tech）']],
      label: '展开上午分议程',
      parts: [part('09:55–10:25','Physical Intelligence：从算法到硬件','Saibal Mukhopadhyay'),part('10:40–11:40','嘉宾讨论','主办方列 Partha（Google）、Saibal Mukhopadhyay 等'),part('11:40–12:30','Workshop 海报','')],
      links: [['Workshop 组委会', 'https://mlforsystems.org/#organizing-committee']],
    },
    bento: {
      credits: [['主办', 'BeNTo 组委会：Minhyuk Sung、Jaihoon Kim、Molei Tao、Pranam Chatterjee、Sophia Tang、Nolan Dey、Subham Sekhar Sahoo'], ['邀请讲者', 'Jiaxin Shi（Meta Superintelligence Labs）、Volodymyr Kuleshov（Cornell Tech / Inception）']],
      overview: '专题是非自回归生成、离散扩散和流模型。安排听两场邀请报告，再听 15:00 的论文，随后转场到 ML for Systems。主办方分议程仍标注暂定。',
      label: '展开所选分议程',
      parts: [part('14:00–14:30','邀请报告','Jiaxin Shi · 题目未公布'),part('14:30–15:00','邀请报告','Volodymyr Kuleshov · 题目未公布'),part('15:00','Support Before Frequency in Discrete Diffusion','作者：Adrian Müller、Antoine Gonon、Zebang Shen、Ya-Ping Hsieh、Niao He')],
    },
    mlsys: {
      credits: [['主办', `ML for Systems 组委会：${systemsHosts}`], ['讲者', 'Samuel Kushnir、Kavya Sreedhar（Google DeepMind）；Sethu Sankaran（Google）']],
      label: '展开两场短报告',
      parts: [part('15:30–15:40','Coco：用 Agent 辅助软硬件协同设计流程','Samuel Kushnir、Kavya Sreedhar'),part('15:40–15:50','MaxKernel：用 Agent 生成 TPU kernel','Sethu Sankaran')],
    },
    'mlsys-happy-hour': {
      credits: [['活动页主办', 'chrissy、Dan Z、Monishee at Modal、Modal'], ['支持机构', 'Modal、Ricursive Intelligence、Google DeepMind'], ['形式', 'ML 与系统研究者交流，主办方未公布报告或讲者名单']],
    },
  };

  window.SYDNEY_PAPER_AUTHORS = {
    139579: 'Maohua Nie、Jiang Zhu、Jingqun Zhang、Zhichen Zeng、Jiayi Wang、Sibo Zhang、Jialin Wang、C-J R Shi',
    153347: 'Wenzheng Pan、Shuyi Yan、Nuoyan Chen、Yiyang Qu、Jiale Ma、Junchi Yan',
    152174: 'Zhipeng Zhong、Junquan Huang、Yu Huang、Boyuan Zheng、Jungang Li、Zihao Dongfang、Song Dai、Xuming Hu、Zong-Gan Chen',
    149604: 'Yu Wang、Qiaolin Lu、Yang Wu、Bohao Qu、Shirui Pan、Yi Chang、Chengqi Zhang',
    155167: 'Rongsheng Chen、Changliang Zhou、Canhong Yu、Yuanyao Chen、Yu Zhou、Zhuo Chen、Zhenkun Wang',
    151432: 'Seunghwan Jang、Wonje Jeung、SooJean Han',
    151369: 'Jiale Liu、Taiyu Zhou、Tianqi Jiang',
    139247: 'Pei-Huan Tsai、Kuan-Lin Chiu、William Baisi、Pin-Yu Chen、Luca P Carloni',
    155482: 'Yuming Zhang、Xianchen Zhou、Hongxia Wang',
    155420: 'Ni Zhang、Zhiqin Zhang、Ling Pan、Hoong Chuin Lau、Zhiguang Cao',
    154173: 'Shelly Golan、Michael Finkelson、Ariel Bereslavsky、Yotam Nitzan、Or Patashnik',
    150942: 'Junfeng Liu、Xingquan Li',
    152390: 'Siyuan Liang、Zixiao Wang、Chenghan Wang、Shanyi Li、Yushen Zhang、Leilei Jin、Zhen Zhuang、Ulf Schlichtmann、Bei Yu、Tsung-Yi Ho',
    149179: 'Bohao Li、Chenhao Yuan、Pei He、Ying Li、Yangming Guo',
  };
})();
