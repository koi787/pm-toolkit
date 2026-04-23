import { useState } from "react";

const prompts = [
  {
    id: "req-understand",
    category: "需求理解",
    icon: "🔍",
    color: "#2D6A4F",
    accent: "#52B788",
    title: "业务需求深度解析",
    desc: "快速拆解模糊需求，识别核心业务目标",
    prompt: `你是一位资深B端产品经理，拥有丰富的企业软件系统设计经验。

## 任务
请帮我深度解析以下业务需求，输出结构化分析报告。

## 需求背景
【在此粘贴业务方描述的原始需求】

## 请按以下维度输出：

### 1. 需求本质（What & Why）
- 业务方真实诉求是什么？
- 背后的业务痛点或目标是什么？
- 是否存在隐性需求？

### 2. 利益相关方分析
- 直接用户：谁在使用这个功能？
- 业务受益方：谁从中获益？
- 潜在影响方：哪些角色会受到影响？

### 3. 需求边界与范围
- 本次需要解决的核心问题
- 明确不在本次范围内的内容
- 未来可扩展的方向

### 4. 澄清问题清单
列出需要向业务方确认的5-8个关键问题，按优先级排序

### 5. 风险与注意事项
- 技术实现风险
- 业务流程变更风险
- 数据安全/权限风险

请用专业但易懂的语言输出，避免技术黑话。`,
  },
  {
    id: "req-collect",
    category: "需求收集",
    icon: "📋",
    color: "#1B4F72",
    accent: "#5DADE2",
    title: "需求调研访谈设计",
    desc: "生成针对性访谈提纲，高效收集一线信息",
    prompt: `你是一位擅长用户研究的B端产品经理。

## 任务
为以下系统模块设计需求调研访谈提纲。

## 背景信息
- 系统/模块名称：【填写】
- 访谈对象角色：【如：采购专员、财务主管、仓库管理员等】
- 调研目的：【填写当前阶段目标】
- 可用时间：【如：30分钟】

## 请输出以下内容：

### 1. 访谈前准备
- 需要提前了解的背景信息
- 需要准备的演示材料或问题材料

### 2. 破冰问题（3分钟）
帮助受访者放松、建立信任的开场问题

### 3. 核心问题清单（按主题分组）
**现状了解**
- [问题1]
- [问题2]

**痛点挖掘**
- [问题1]
- [问题2]

**期望收集**
- [问题1]
- [问题2]

**流程验证**
- [问题1]
- [问题2]

### 4. 追问话术
当受访者回答模糊时的标准追问：
- "能举个具体例子吗？"
- "这种情况大概多久发生一次？"
- 其他3-5个追问模板

### 5. 访谈记录模板
访谈结束后填写的结构化记录表格

输出格式清晰，便于直接使用。`,
  },
  {
    id: "multi-party",
    category: "多方对接",
    icon: "🤝",
    color: "#6C3483",
    accent: "#A569BD",
    title: "多方需求冲突协调",
    desc: "识别各方诉求矛盾点，制定协调方案",
    prompt: `你是一位擅长跨部门协作的B端产品经理。

## 任务
帮我分析多方需求冲突并制定协调方案。

## 各方需求描述

**业务方A（如：销售部门）**
需求描述：【填写】
优先级：【高/中/低】

**业务方B（如：财务部门）**
需求描述：【填写】
优先级：【高/中/低】

**技术团队**
约束条件：【填写】
评估工作量：【填写】

**其他干系方（如有）**
【填写】

## 请输出以下内容：

### 1. 冲突点识别
- 直接冲突：双方需求相互排斥的地方
- 资源冲突：开发资源/时间优先级争夺
- 目标冲突：各方KPI方向不一致之处

### 2. 各方核心诉求提炼
用一句话概括每方最不可妥协的底线

### 3. 协调方案（提供2-3个）
**方案一：折中方案**
- 具体内容
- 各方获得什么 / 让步什么
- 适用条件

**方案二：优先级排序方案**
- 具体内容
- 理由依据

**方案三：分阶段实现方案**
- 第一期交付
- 后续迭代规划

### 4. 推荐方案及理由

### 5. 沟通话术建议
向各方传达决策的沟通要点和措辞建议

请保持中立客观，从全局业务价值出发评判。`,
  },
  {
    id: "prd-write",
    category: "需求文档",
    icon: "📝",
    color: "#784212",
    accent: "#E59866",
    title: "PRD需求文档撰写",
    desc: "快速生成标准化产品需求文档框架",
    prompt: `你是一位经验丰富的B端产品经理，熟悉企业软件产品文档规范。

## 任务
基于以下信息，帮我撰写完整的PRD（产品需求文档）。

## 输入信息
- 功能模块名称：【填写】
- 所属系统：【填写，如：ERP、CRM、OA等】
- 需求来源：【业务方/用户反馈/战略规划】
- 目标用户：【填写角色】
- 核心功能描述：【简要描述】
- 优先级：【P0/P1/P2】
- 期望上线时间：【填写】

## 请按以下结构输出PRD：

---
# [功能名称] 需求文档
**版本**：V1.0 | **状态**：待评审 | **作者**：PM

## 1. 背景与目标
### 1.1 业务背景
### 1.2 目标与预期价值
### 1.3 成功指标（可量化）

## 2. 用户与场景
### 2.1 目标用户角色
### 2.2 核心使用场景（用User Story格式：作为[角色]，我希望[做什么]，以便[达成什么]）

## 3. 功能需求
### 3.1 功能清单（按模块分组）
### 3.2 业务规则说明
### 3.3 异常处理逻辑

## 4. 非功能需求
- 性能要求
- 权限控制
- 数据安全

## 5. 交互说明
（主要流程的文字描述，待原型配合）

## 6. 数据需求
- 新增字段
- 数据来源
- 数据展示规则

## 7. 依赖与约束
## 8. 遗留问题
---

语言专业简洁，逻辑清晰，便于开发理解。`,
  },
  {
    id: "prototype",
    category: "原型设计",
    icon: "🎨",
    color: "#1A5276",
    accent: "#3498DB",
    title: "原型设计方案规划",
    desc: "梳理原型设计思路，生成页面清单与交互说明",
    prompt: `你是一位专注B端系统的产品经理，具有丰富的企业软件原型设计经验。

## 任务
帮我规划以下功能模块的原型设计方案，输出设计说明供Axure/Figma原型制作使用。

## 功能信息
- 功能名称：【填写】
- 用户角色：【填写，如：管理员、操作员、审批人】
- 核心业务流程：【简要描述主流程】
- 系统类型：【如：PC端管理后台 / 移动端App / 两者都有】

## 请输出以下内容：

### 1. 页面清单
列出需要设计的所有页面/弹窗，格式：
| 页面名称 | 类型（列表页/详情页/表单页/弹窗） | 触发入口 | 优先级 |

### 2. 主流程描述
用流程步骤描述用户完成核心任务的路径

### 3. 各页面设计说明

**[页面1名称]**
- 页面目的：
- 核心元素：（搜索区/列表区/操作区等）
- 关键字段：
- 操作按钮：
- 状态变化：
- 特殊交互说明：

（以下重复每个页面）

### 4. 数据状态说明
描述数据在不同状态下的显示规则（如：待审批/已审批/已拒绝）

### 5. 权限控制说明
不同角色看到的页面差异

### 6. 边界与空态设计
- 数据为空时的展示
- 加载中状态
- 错误状态

### 7. B端设计注意事项
基于该业务场景给出3-5条原型设计建议

输出内容要详细具体，便于直接指导原型制作。`,
  },
  {
    id: "review",
    category: "需求评审",
    icon: "✅",
    color: "#0E6655",
    accent: "#1ABC9C",
    title: "需求评审准备助手",
    desc: "评审前自检，预判问题，提升评审通过率",
    prompt: `你是一位资深B端产品经理，负责主持需求评审会议。

## 任务
帮我对即将评审的需求文档进行预审，找出可能被质疑的问题点。

## 评审材料
【粘贴你的PRD文档内容或核心功能描述】

## 评审参与角色
- 技术负责人
- 前端工程师
- 后端工程师
- 测试工程师
- 业务负责人（可能参与）

## 请从以下角度输出预审报告：

### 1. 技术可行性风险点
技术团队可能提出的质疑和挑战

### 2. 逻辑漏洞检查
- 业务流程中的异常分支是否覆盖？
- 边界条件是否考虑？
- 并发/权限场景是否处理？

### 3. 需求模糊点
描述不清晰、容易产生歧义的地方

### 4. 工作量争议点
可能引发工作量估算分歧的功能点

### 5. 遗漏场景清单
基于业务常识，可能遗漏的场景或功能

### 6. 评审会建议议程
推荐的评审会流程安排（含时间分配）

### 7. 常见反对意见及应对话术
预判各角色可能的反对意见和你的应对方式

### 8. 评审前TO-DO清单
评审前需要补充完善的内容

帮我做到"知己知彼"，提升评审效率。`,
  },
  {
    id: "iteration",
    category: "迭代管理",
    icon: "🔄",
    color: "#7D6608",
    accent: "#F4D03F",
    title: "迭代规划与优先级排序",
    desc: "对积压需求进行价值评估，制定合理排期",
    prompt: `你是一位B端产品经理，负责产品迭代规划。

## 任务
帮我对需求池进行优先级评估，制定合理的迭代规划。

## 待排期需求清单
（每条格式：需求名称 | 来源 | 初步描述 | 业务方评估紧迫度）

1. 【需求1】| 【来源】| 【描述】| 【高/中/低】
2. 【需求2】| 【来源】| 【描述】| 【高/中/低】
3. 【需求3】| 【来源】| 【描述】| 【高/中/低】
（继续添加...）

## 资源信息
- 开发团队规模：【如：2前端+2后端+1测试】
- 单次迭代周期：【如：两周一个sprint】
- 当前已有的技术债或遗留问题：【如有请说明】

## 请按以下框架输出迭代规划：

### 1. 需求价值评估矩阵
用表格输出每条需求的：
| 需求 | 业务价值(1-5) | 用户影响范围 | 技术复杂度(1-5) | 依赖关系 | 综合优先级 |

### 2. 优先级排序依据说明
解释评分逻辑和关键决策理由

### 3. 迭代规划建议

**Sprint 1（本期）- 核心交付**
- 需求列表
- 重点说明

**Sprint 2（下期）- 重要补充**
- 需求列表

**Backlog（待定）**
- 需求列表 + 搁置理由

### 4. 风险提示
可能影响排期的风险因素

### 5. 向业务方传达排期决策的沟通建议

请保持客观，从产品整体价值出发，而非迁就单一业务方诉求。`,
  },
  {
    id: "communication",
    category: "沟通协作",
    icon: "💬",
    color: "#922B21",
    accent: "#E74C3C",
    title: "高效沟通模板生成",
    desc: "生成向上汇报、跨部门对齐等各类沟通文案",
    prompt: `你是一位擅长跨部门沟通的B端产品经理。

## 任务
帮我撰写一份专业的沟通文档/邮件/汇报材料。

## 沟通类型（选择一种）
- [ ] 向上汇报（向产品总监/CTO汇报进展）
- [ ] 需求推进（推动业务方确认需求）
- [ ] 延期说明（向业务方说明上线延期）
- [ ] 跨部门拉齐（组织多方对齐会议）
- [ ] 方案决策（提请领导决策某个方案）
- [x] 【其他：填写具体类型】

## 背景信息
- 收件人/受众：【填写对方角色】
- 沟通目的：【希望对方做什么/了解什么/决定什么】
- 核心内容要点：【列举3-5个关键点】
- 当前困难或背景：【如有特殊情况请说明】
- 期望对方的行动：【如：48小时内回复确认、参加周五会议等】

## 请输出：

### 1. 主文档/邮件正文
- 开门见山说明目的
- 结构清晰，重点突出
- 语气专业但不强硬
- 结尾有明确的行动号召

### 2. 关键数据/论点支撑
支撑你的诉求的逻辑依据

### 3. 可能的反对意见及应对
对方可能的顾虑和你的准备

### 4. 备选表达（更简洁版本）
适合发送到企业微信/钉钉群的简短版本

字数控制在合理范围内，避免大段废话。`,
  },
];

const categoryColors = {
  需求理解: "#2D6A4F",
  需求收集: "#1B4F72",
  多方对接: "#6C3483",
  需求文档: "#784212",
  原型设计: "#1A5276",
  需求评审: "#0E6655",
  迭代管理: "#7D6608",
  沟通协作: "#922B21",
};

export default function PMPromptKit() {
  const [selected, setSelected] = useState(null);
  const [copied, setCopied] = useState(false);
  const [activeCategory, setActiveCategory] = useState("全部");

  const categories = ["全部", ...new Set(prompts.map((p) => p.category))];

  const filtered =
    activeCategory === "全部"
      ? prompts
      : prompts.filter((p) => p.category === activeCategory);

  const handleCopy = (text) => {
    navigator.clipboard.writeText(text).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#0A0A0F",
        color: "#E8E8F0",
        fontFamily: "'Georgia', 'Noto Serif SC', serif",
        padding: "0",
      }}
    >
      {/* Header */}
      <div
        style={{
          background: "linear-gradient(135deg, #0A0A0F 0%, #12121A 100%)",
          borderBottom: "1px solid #1E1E2E",
          padding: "40px 32px 32px",
          position: "relative",
          overflow: "hidden",
        }}
      >
        <div
          style={{
            position: "absolute",
            top: "-40px",
            right: "-40px",
            width: "200px",
            height: "200px",
            background:
              "radial-gradient(circle, rgba(82,183,136,0.08) 0%, transparent 70%)",
            borderRadius: "50%",
          }}
        />
        <div
          style={{
            position: "absolute",
            bottom: "-60px",
            left: "20%",
            width: "300px",
            height: "300px",
            background:
              "radial-gradient(circle, rgba(93,173,226,0.05) 0%, transparent 70%)",
            borderRadius: "50%",
          }}
        />
        <div style={{ position: "relative", maxWidth: "900px" }}>
          <div
            style={{
              display: "inline-block",
              background: "rgba(82,183,136,0.1)",
              border: "1px solid rgba(82,183,136,0.3)",
              borderRadius: "4px",
              padding: "4px 12px",
              fontSize: "11px",
              letterSpacing: "2px",
              color: "#52B788",
              marginBottom: "16px",
              textTransform: "uppercase",
            }}
          >
            B端产品经理 · 专属提示词工具箱
          </div>
          <h1
            style={{
              fontSize: "clamp(24px, 4vw, 38px)",
              fontWeight: "400",
              lineHeight: "1.2",
              margin: "0 0 12px",
              letterSpacing: "-0.5px",
              color: "#F0F0F8",
            }}
          >
            PM Prompt Toolkit
          </h1>
          <p
            style={{
              fontSize: "15px",
              color: "#888899",
              margin: "0",
              lineHeight: "1.6",
              maxWidth: "500px",
            }}
          >
            覆盖需求全生命周期 · 8大场景 · 开箱即用
          </p>
        </div>
      </div>

      {/* Category Filter */}
      <div
        style={{
          padding: "20px 32px",
          borderBottom: "1px solid #1E1E2E",
          display: "flex",
          gap: "8px",
          flexWrap: "wrap",
          background: "#0D0D14",
        }}
      >
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => {
              setActiveCategory(cat);
              setSelected(null);
            }}
            style={{
              padding: "6px 16px",
              borderRadius: "2px",
              border:
                activeCategory === cat
                  ? "1px solid rgba(82,183,136,0.6)"
                  : "1px solid #2A2A3A",
              background:
                activeCategory === cat
                  ? "rgba(82,183,136,0.12)"
                  : "transparent",
              color: activeCategory === cat ? "#52B788" : "#666677",
              fontSize: "13px",
              cursor: "pointer",
              transition: "all 0.2s",
              fontFamily: "inherit",
              letterSpacing: "0.5px",
            }}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Main Content */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: selected ? "380px 1fr" : "1fr",
          minHeight: "calc(100vh - 200px)",
        }}
      >
        {/* Card Grid */}
        <div
          style={{
            padding: "24px 32px",
            display: selected ? "flex" : "grid",
            flexDirection: selected ? "column" : undefined,
            gridTemplateColumns: selected ? undefined : "repeat(auto-fill, minmax(260px, 1fr))",
            gap: "16px",
            alignContent: "start",
            borderRight: selected ? "1px solid #1E1E2E" : "none",
          }}
        >
          {filtered.map((item) => (
            <div
              key={item.id}
              onClick={() => setSelected(item.id === selected?.id ? null : item)}
              style={{
                background:
                  selected?.id === item.id
                    ? `linear-gradient(135deg, ${item.color}22, ${item.color}11)`
                    : "#111118",
                border:
                  selected?.id === item.id
                    ? `1px solid ${item.accent}55`
                    : "1px solid #1E1E2E",
                borderRadius: "4px",
                padding: selected ? "16px" : "24px",
                cursor: "pointer",
                transition: "all 0.2s",
                position: "relative",
                overflow: "hidden",
              }}
              onMouseEnter={(e) => {
                if (selected?.id !== item.id) {
                  e.currentTarget.style.border = `1px solid ${item.accent}33`;
                  e.currentTarget.style.background = "#15151E";
                }
              }}
              onMouseLeave={(e) => {
                if (selected?.id !== item.id) {
                  e.currentTarget.style.border = "1px solid #1E1E2E";
                  e.currentTarget.style.background = "#111118";
                }
              }}
            >
              {selected?.id === item.id && (
                <div
                  style={{
                    position: "absolute",
                    left: 0,
                    top: 0,
                    bottom: 0,
                    width: "3px",
                    background: item.accent,
                  }}
                />
              )}
              <div
                style={{
                  display: "flex",
                  alignItems: "flex-start",
                  gap: "12px",
                }}
              >
                <span style={{ fontSize: selected ? "20px" : "28px", flexShrink: 0 }}>
                  {item.icon}
                </span>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div
                    style={{
                      fontSize: "10px",
                      letterSpacing: "1.5px",
                      color: item.accent,
                      marginBottom: "4px",
                      textTransform: "uppercase",
                    }}
                  >
                    {item.category}
                  </div>
                  <div
                    style={{
                      fontSize: selected ? "14px" : "16px",
                      fontWeight: "600",
                      color: "#E8E8F0",
                      marginBottom: selected ? "0" : "6px",
                      lineHeight: "1.3",
                    }}
                  >
                    {item.title}
                  </div>
                  {!selected && (
                    <div
                      style={{
                        fontSize: "13px",
                        color: "#666677",
                        lineHeight: "1.5",
                      }}
                    >
                      {item.desc}
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Detail Panel */}
        {selected && (
          <div
            style={{
              padding: "32px",
              background: "#0D0D14",
              position: "relative",
            }}
          >
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                marginBottom: "24px",
              }}
            >
              <div>
                <div
                  style={{
                    fontSize: "10px",
                    letterSpacing: "2px",
                    color: selected.accent,
                    textTransform: "uppercase",
                    marginBottom: "6px",
                  }}
                >
                  {selected.category}
                </div>
                <h2
                  style={{
                    margin: 0,
                    fontSize: "22px",
                    fontWeight: "400",
                    color: "#F0F0F8",
                  }}
                >
                  {selected.icon} {selected.title}
                </h2>
              </div>
              <button
                onClick={() => handleCopy(selected.prompt)}
                style={{
                  padding: "10px 20px",
                  background: copied
                    ? "rgba(82,183,136,0.2)"
                    : `rgba(${selected.accent}, 0.1)`,
                  border: `1px solid ${copied ? "#52B788" : selected.accent + "66"}`,
                  borderRadius: "3px",
                  color: copied ? "#52B788" : selected.accent,
                  fontSize: "13px",
                  cursor: "pointer",
                  fontFamily: "inherit",
                  transition: "all 0.2s",
                  whiteSpace: "nowrap",
                  flexShrink: 0,
                }}
              >
                {copied ? "✓ 已复制" : "复制提示词"}
              </button>
            </div>

            <div
              style={{
                background: "#0A0A10",
                border: "1px solid #1E1E2E",
                borderRadius: "4px",
                padding: "24px",
                fontFamily: "'SF Mono', 'Fira Code', 'Courier New', monospace",
                fontSize: "13px",
                lineHeight: "1.8",
                color: "#C8C8D8",
                whiteSpace: "pre-wrap",
                wordBreak: "break-word",
                overflowY: "auto",
                maxHeight: "calc(100vh - 280px)",
                position: "relative",
              }}
            >
              <div
                style={{
                  position: "absolute",
                  top: "12px",
                  right: "16px",
                  fontSize: "10px",
                  color: "#333344",
                  letterSpacing: "1px",
                  textTransform: "uppercase",
                }}
              >
                Prompt
              </div>
              {selected.prompt.split("\n").map((line, i) => {
                const isHeading = line.startsWith("## ") || line.startsWith("# ");
                const isSubHeading = line.startsWith("### ");
                const isBold = line.startsWith("**") && line.endsWith("**");
                return (
                  <div
                    key={i}
                    style={{
                      color: isHeading
                        ? selected.accent
                        : isSubHeading
                        ? "#A8A8C0"
                        : isBold
                        ? "#D0D0E0"
                        : line.startsWith("- ")
                        ? "#B0B0C8"
                        : line.startsWith("【")
                        ? "#888899"
                        : "#C8C8D8",
                      fontWeight: isHeading || isBold ? "600" : "400",
                      fontSize: isHeading ? "14px" : "13px",
                      marginTop: isHeading ? "8px" : "0",
                    }}
                  >
                    {line || "\u00A0"}
                  </div>
                );
              })}
            </div>

            <div
              style={{
                marginTop: "16px",
                padding: "12px 16px",
                background: "rgba(82,183,136,0.05)",
                border: "1px solid rgba(82,183,136,0.15)",
                borderRadius: "3px",
                fontSize: "12px",
                color: "#52B78888",
                lineHeight: "1.6",
              }}
            >
              💡 使用方式：点击「复制提示词」→ 粘贴到 Claude 对话框 → 将【】内的占位符替换为你的实际信息
            </div>
          </div>
        )}
      </div>
    </div>
  );
}