// Mock data for the academic application

// ============ Papers ============
export type Chunk = {
  id: string;
  section: string;
  content: string;
  position: number;
  usedByTags: string[];
  usedByRelations: string[];
};

export type Paper = {
  id: string;
  title: string;
  authors: string;
  year: number;
  abstract: string;
  url: string;
  citationCount: number;
  tags: string[];
  fields: string[];
  chunks: Chunk[];
};

export const papers: Paper[] = [
  {
    id: "p1",
    title: "Attention Is All You Need",
    authors: "Vaswani et al.",
    year: 2017,
    abstract: "The dominant sequence transduction models are based on complex recurrent or convolutional neural networks. We propose a new simple network architecture, the Transformer, based solely on attention mechanisms.",
    url: "https://arxiv.org/abs/1706.03762",
    citationCount: 98000,
    tags: ["t1", "t2", "t3"],
    fields: ["f1", "f2"],
    chunks: [
      { id: "c1", section: "§1 Introduction", content: "Recurrent neural networks, long short-term memory and gated recurrent neural networks have been firmly established as state of the art approaches in sequence modeling.", position: 0, usedByTags: ["t1"], usedByRelations: ["tr1"] },
      { id: "c2", section: "§3.2 Scaled Dot-Product Attention", content: "We compute the attention function on a set of queries simultaneously, packed together into a matrix Q. The keys and values are also packed into matrices K and V.", position: 1, usedByTags: ["t1", "t2"], usedByRelations: ["tr1"] },
      { id: "c3", section: "§3.3 Multi-Head Attention", content: "Multi-head attention allows the model to jointly attend to information from different representation subspaces at different positions.", position: 2, usedByTags: ["t2"], usedByRelations: [] },
    ],
  },
  {
    id: "p2",
    title: "BERT: Pre-training of Deep Bidirectional Transformers",
    authors: "Devlin et al.",
    year: 2018,
    abstract: "We introduce a new language representation model called BERT, which stands for Bidirectional Encoder Representations from Transformers.",
    url: "https://arxiv.org/abs/1810.04805",
    citationCount: 75000,
    tags: ["t1", "t4"],
    fields: ["f1"],
    chunks: [
      { id: "c4", section: "§2.1 Model Architecture", content: "We use multi-headed self-attention to encode the input sequence in both directions.", position: 0, usedByTags: ["t1"], usedByRelations: [] },
      { id: "c5", section: "§3 Pre-training", content: "We pre-train BERT using two unsupervised tasks: Masked LM and Next Sentence Prediction.", position: 1, usedByTags: ["t4"], usedByRelations: [] },
    ],
  },
  {
    id: "p3",
    title: "Language Models are Few-Shot Learners",
    authors: "Brown et al.",
    year: 2020,
    abstract: "We demonstrate that scaling up language models greatly improves task-agnostic, few-shot performance, sometimes even reaching competitiveness with prior state-of-the-art fine-tuning approaches.",
    url: "https://arxiv.org/abs/2005.14165",
    citationCount: 42000,
    tags: ["t5", "t6"],
    fields: ["f1", "f2"],
    chunks: [
      { id: "c6", section: "§2.1 Model Architecture", content: "We use the same model and architecture as GPT-2, including the modified initialization, pre-normalization, and reversible tokenization.", position: 0, usedByTags: ["t5"], usedByRelations: [] },
      { id: "c7", section: "§3 Results", content: "We find that in-context learning abilities improve dramatically with scale, with GPT-3 achieving strong results on many NLP benchmarks.", position: 1, usedByTags: ["t5", "t6"], usedByRelations: ["tr2"] },
    ],
  },
  {
    id: "p4",
    title: "Retrieval-Augmented Generation for Knowledge-Intensive NLP Tasks",
    authors: "Lewis et al.",
    year: 2020,
    abstract: "We explore a general-purpose fine-tuning recipe for retrieval-augmented generation (RAG) models that combine pre-trained parametric and non-parametric memory.",
    url: "https://arxiv.org/abs/2005.11401",
    citationCount: 3800,
    tags: ["t7"],
    fields: ["f1"],
    chunks: [
      { id: "c8", section: "§1 Introduction", content: "Retrieval-augmented generation combines the benefits of pre-trained language models with a non-parametric retrieval mechanism.", position: 0, usedByTags: ["t7"], usedByRelations: [] },
    ],
  },
  {
    id: "p5",
    title: "Training language models to follow instructions with human feedback",
    authors: "Ouyang et al.",
    year: 2022,
    abstract: "We show an avenue for aligning language models with user intent on a wide range of tasks by fine-tuning with human feedback.",
    url: "https://arxiv.org/abs/2203.02155",
    citationCount: 8500,
    tags: ["t8"],
    fields: ["f1", "f3"],
    chunks: [
      { id: "c9", section: "§2 Method", content: "Our methodology involves three steps: supervised fine-tuning, reward model training, and reinforcement learning via PPO.", position: 0, usedByTags: ["t8"], usedByRelations: ["tr3"] },
    ],
  },
];

// ============ Citations ============
export type Citation = { sourceId: string; targetId: string };

export const citations: Citation[] = [
  { sourceId: "p2", targetId: "p1" },
  { sourceId: "p3", targetId: "p1" },
  { sourceId: "p3", targetId: "p2" },
  { sourceId: "p4", targetId: "p1" },
  { sourceId: "p4", targetId: "p2" },
  { sourceId: "p5", targetId: "p3" },
];

// ============ Tags ============
export type Tag = {
  id: string;
  name: string;
  summary: string;
  chunkIds: string[];
  paperCount: number;
};

export const tags: Tag[] = [
  { id: "t1", name: "Self-Attention", summary: "Self-attention 是一种允许序列中每个位置关注其他所有位置的机制，通过 Q/K/V 矩阵计算注意力权重，是 Transformer 架构的核心组件。", chunkIds: ["c1", "c2", "c4"], paperCount: 42 },
  { id: "t2", name: "Transformer", summary: "Transformer 是一种完全基于注意力机制的神经网络架构，摒弃了传统的循环和卷积结构，在序列建模任务中取得了突破性成果。", chunkIds: ["c2", "c3"], paperCount: 156 },
  { id: "t3", name: "Seq2Seq", summary: "Sequence-to-sequence 是一种将输入序列映射到输出序列的框架，广泛用于机器翻译、文本摘要等任务。", chunkIds: ["c1"], paperCount: 89 },
  { id: "t4", name: "Pre-training", summary: "预训练是指在大规模无标注数据上训练语言模型，使其学习通用的语言表示，后续可通过微调适配下游任务。", chunkIds: ["c5"], paperCount: 230 },
  { id: "t5", name: "In-Context Learning", summary: "上下文学习是大型语言模型通过 prompt 中提供的少量示例来完成任务的能力，无需参数更新。", chunkIds: ["c6", "c7"], paperCount: 67 },
  { id: "t6", name: "Scaling Laws", summary: "缩放定律描述了模型性能与模型规模、数据量、计算量之间的幂律关系。", chunkIds: ["c7"], paperCount: 34 },
  { id: "t7", name: "RAG", summary: "检索增强生成结合了预训练语言模型与非参数检索机制，通过检索相关文档来增强生成质量。", chunkIds: ["c8"], paperCount: 128 },
  { id: "t8", name: "RLHF", summary: "基于人类反馈的强化学习是一种通过人类偏好信号来对齐语言模型行为的训练方法。", chunkIds: ["c9"], paperCount: 56 },
];

// ============ Tag Relations ============
export type TagRelation = {
  id: string;
  sourceTagId: string;
  targetTagId: string;
  relationType: string;
  summary: string;
  chunkIds: string[];
};

export const tagRelations: TagRelation[] = [
  { id: "tr1", sourceTagId: "t1", targetTagId: "t2", relationType: "组成部分", summary: "Self-Attention 是 Transformer 的核心组件，替代了传统 RNN 的序列处理方式，使得模型能够并行处理序列数据。", chunkIds: ["c1", "c2"] },
  { id: "tr2", sourceTagId: "t5", targetTagId: "t6", relationType: "依赖", summary: "In-Context Learning 能力的涌现强烈依赖于模型规模的扩大，这一现象被 Scaling Laws 所描述。", chunkIds: ["c7"] },
  { id: "tr3", sourceTagId: "t8", targetTagId: "t5", relationType: "优化", summary: "RLHF 可以被视为对 In-Context Learning 能力的进一步优化和对齐，使模型更好地遵循人类意图。", chunkIds: ["c9"] },
];

// ============ Fields ============
export type Field = {
  id: string;
  name: string;
  description: string;
  summary: string;
  chunkIds: string[];
  paperCount: number;
};

export const fields: Field[] = [
  { id: "f1", name: "Natural Language Processing", description: "自然语言处理", summary: "NLP 是人工智能的核心子领域，致力于让计算机理解、生成和处理人类语言。近年来随着预训练模型的发展取得了革命性进展。", chunkIds: ["c1", "c4", "c8"], paperCount: 3200 },
  { id: "f2", name: "Deep Learning", description: "深度学习", summary: "深度学习是机器学习的一个分支，使用多层神经网络来学习数据的层次化表示。", chunkIds: ["c2", "c6"], paperCount: 2800 },
  { id: "f3", name: "AI Alignment", description: "AI 对齐", summary: "AI 对齐研究如何确保人工智能系统的行为符合人类意图和价值观。", chunkIds: ["c9"], paperCount: 450 },
];

// ============ Field Relations ============
export type FieldRelation = {
  id: string;
  sourceFieldId: string;
  targetFieldId: string;
  relationType: string;
  summary: string;
  chunkIds: string[];
};

export const fieldRelations: FieldRelation[] = [
  { id: "fr1", sourceFieldId: "f1", targetFieldId: "f2", relationType: "子领域", summary: "NLP 是深度学习最成功的应用领域之一，现代 NLP 方法几乎完全基于深度学习技术。", chunkIds: ["c1", "c2"] },
  { id: "fr2", sourceFieldId: "f3", targetFieldId: "f1", relationType: "交叉", summary: "AI 对齐与 NLP 的交叉主要体现在语言模型的对齐研究上，RLHF 等方法是典型代表。", chunkIds: ["c9"] },
];

// ============ Sources ============
export type Source = {
  id: string;
  name: string;
  type: "api" | "crawler";
  url: string;
  frequency: string;
  lastSync: string;
  status: "active" | "warning" | "inactive";
};

export const sources: Source[] = [
  { id: "s1", name: "arXiv CS", type: "api", url: "https://arxiv.org", frequency: "每日", lastSync: "2025-04-02", status: "active" },
  { id: "s2", name: "Semantic Scholar", type: "api", url: "https://api.semanticscholar.org", frequency: "每周", lastSync: "2025-03-30", status: "active" },
  { id: "s3", name: "OpenReview", type: "crawler", url: "https://openreview.net", frequency: "每周", lastSync: "2025-03-28", status: "warning" },
];

// ============ Subscriptions ============
export type Subscription = {
  id: string;
  sourceId: string;
  name: string;
  keywords: string[];
  frequency: string;
  status: "active" | "paused";
  newPapers: number;
};

export const subscriptions: Subscription[] = [
  { id: "sub1", sourceId: "s1", name: "RAG", keywords: ["RAG", "retrieval-augmented"], frequency: "每日", status: "active", newPapers: 3 },
  { id: "sub2", sourceId: "s1", name: "Agent", keywords: ["agent", "tool-use"], frequency: "每日", status: "active", newPapers: 1 },
  { id: "sub3", sourceId: "s2", name: "RLHF", keywords: ["RLHF", "human feedback"], frequency: "每周", status: "active", newPapers: 0 },
];

// ============ Chat Sessions ============
export type ChatMessage = {
  role: "user" | "assistant";
  content: string;
  evidence?: { paperId: string; chunkId: string }[];
  tags?: string[];
};

export type ChatSession = {
  id: string;
  title: string;
  mode: "research" | "reading" | "learning";
  updatedAt: string;
  messages: ChatMessage[];
};

export const chatSessions: ChatSession[] = [
  {
    id: "chat1",
    title: "Transformer 注意力机制精读",
    mode: "reading",
    updatedAt: "3小时前",
    messages: [
      { role: "user", content: "帮我精读这篇 Attention Is All You Need" },
      {
        role: "assistant",
        content: "好的，我来逐章解析这篇论文。\n\n## 1. 核心贡献\n\nTransformer 完全基于 self-attention 机制，摒弃了传统的循环和卷积结构。这是第一个完全基于注意力的序列转换模型。\n\n## 2. Scaled Dot-Product Attention\n\n作者提出的注意力计算方式：Attention(Q,K,V) = softmax(QK^T/√dk)V\n\n计算复杂度为 O(n²·d)，其中 n 是序列长度，d 是维度。",
        evidence: [
          { paperId: "p1", chunkId: "c1" },
          { paperId: "p1", chunkId: "c2" },
        ],
        tags: ["t1", "t2"],
      },
      { role: "user", content: "self-attention 和传统 attention 的区别是什么？" },
      {
        role: "assistant",
        content: "传统 attention（如 Bahdanau attention）是在 encoder-decoder 之间计算的，query 来自 decoder，key/value 来自 encoder。\n\n而 Self-attention 的 Q、K、V 都来自同一个序列，让序列中每个位置都能关注其他所有位置。\n\n这使得模型能捕获长距离依赖，且可以完全并行化计算。",
        evidence: [
          { paperId: "p1", chunkId: "c2" },
          { paperId: "p1", chunkId: "c3" },
        ],
        tags: ["t1"],
      },
    ],
  },
  { id: "chat2", title: "RLHF 论文学习", mode: "learning", updatedAt: "昨天", messages: [] },
  { id: "chat3", title: "Diffusion Model 深度研究", mode: "research", updatedAt: "3天前", messages: [] },
];

// ============ Workspace Projects ============
export type ProjectStep = {
  name: string;
  status: "done" | "running" | "pending";
  detail?: string;
};

export type LogEntry = {
  time: string;
  content: string;
};

export type WorkspaceProject = {
  id: string;
  title: string;
  progress: number;
  steps: ProjectStep[];
  logs: LogEntry[];
  paperIds: string[];
  tagIds: string[];
};

export const projects: WorkspaceProject[] = [
  {
    id: "proj1",
    title: "LLM Survey",
    progress: 60,
    steps: [
      { name: "主题确定", status: "done" },
      { name: "文献检索", status: "done", detail: "42 篇" },
      { name: "标签提取", status: "done", detail: "18 个标签" },
      { name: "论文分析", status: "running", detail: "28/42" },
      { name: "领域关系建模", status: "pending" },
      { name: "大纲生成", status: "pending" },
      { name: "初稿撰写", status: "pending" },
      { name: "修订润色", status: "pending" },
    ],
    logs: [
      { time: "14:32", content: "提取标签 #In-Context Learning，关联 8 篇论文" },
      { time: "14:28", content: '发现关键论文: "Scaling Laws for Neural Language Models"' },
      { time: "14:15", content: "完成 Cluster 3 分析，主题: Instruction Tuning" },
      { time: "14:02", content: "识别出 5 个主题簇" },
      { time: "13:50", content: "开始文献聚类分析" },
      { time: "13:30", content: "文献检索完成，共 42 篇论文" },
    ],
    paperIds: ["p1", "p2", "p3", "p4", "p5"],
    tagIds: ["t1", "t2", "t4", "t5", "t6"],
  },
  {
    id: "proj2",
    title: "RAG 综述",
    progress: 30,
    steps: [
      { name: "主题确定", status: "done" },
      { name: "文献检索", status: "done", detail: "28 篇" },
      { name: "论文分析", status: "running", detail: "8/28" },
      { name: "大纲生成", status: "pending" },
      { name: "初稿撰写", status: "pending" },
    ],
    logs: [
      { time: "10:15", content: "正在分析第 9 篇论文..." },
      { time: "10:00", content: "文献检索完成，共 28 篇论文" },
    ],
    paperIds: ["p4"],
    tagIds: ["t7"],
  },
];

// ============ Helper functions ============
export function getPaperById(id: string) {
  return papers.find((p) => p.id === id);
}

export function getTagById(id: string) {
  return tags.find((t) => t.id === id);
}

export function getFieldById(id: string) {
  return fields.find((f) => f.id === id);
}

export function getChunkById(id: string) {
  for (const paper of papers) {
    const chunk = paper.chunks.find((c) => c.id === id);
    if (chunk) return { chunk, paper };
  }
  return undefined;
}

export function getChunksGroupedByPaper(chunkIds: string[]) {
  const grouped: Record<string, { paper: Paper; chunks: Chunk[] }> = {};
  for (const cid of chunkIds) {
    const result = getChunkById(cid);
    if (result) {
      if (!grouped[result.paper.id]) {
        grouped[result.paper.id] = { paper: result.paper, chunks: [] };
      }
      grouped[result.paper.id].chunks.push(result.chunk);
    }
  }
  return Object.values(grouped);
}
