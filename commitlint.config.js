export default {
  // @refer: https://commitlint.nodejs.cn/

  // extends：继承已有的规则集合，避免从零配置
  // 此处继承官方推荐的约定式提交规范（Conventional Commits）规则
  extends: ["@commitlint/config-conventional"],

  // rules：自定义规则，覆盖或扩展 extends 中的规则
  // 规则元组格式：[level, when, value?]
  //   - level: 0 = 关闭（off），1 = 警告（warning，不阻止提交），2 = 错误（error，阻止提交）
  //   - when : "always" = 正向校验，"never"  = 反向校验（禁止）
  //   - value: 规则参数（可选）
  rules: {
    // body-leading-blank：要求提交信息的 body（正文）前必须有一行空行
    // [2, "always"] = 强制校验：body 前总是需要空行
    "body-leading-blank": [2, "always"],

    // footer-leading-blank：要求提交信息的 footer（注脚）前必须有一行空行
    // [2, "always"] = 强制校验：footer 前总是需要空行
    "footer-leading-blank": [2, "always"],

    // header-max-length：标题行（type + scope + subject）最大字符数
    // [2, "always", 108] = 强制校验：标题行总长度不超过 108 字符
    "header-max-length": [2, "always", 108],

    // subject-empty：禁止 subject（描述）为空
    // [2, "always"] = 强制校验：subject 永远不能为空（此处应为「never」？但 config 用了 always 表示要求其存在）
    "subject-empty": [2, "always"],

    // type-empty：禁止 type（类型）为空
    // [2, "always"] = 强制校验：type 永远不能为空
    "type-empty": [2, "always"],

    // subject-case：subject（描述）大小写格式检查
    // [0] = 关闭该规则（不做大小写强制，允许任意写法）
    "subject-case": [0],

    // type-enum：type（类型）必须属于指定枚举列表
    // [2, "always", [...]] = 强制校验：type 必须是下列值之一
    "type-enum": [
      2,
      "always",
      [
        "feat", // 新功能（Feature）
        "fix", // Bug 修复
        "docs", // 文档变更
        "style", // 样式、格式调整（不影响逻辑，如空格、分号等）
        "refactor", // 代码重构（非新功能也非修复 Bug）
        "perf", // 性能优化（Performance）
        "test", // 新增或修改测试
        "build", // 构建系统或外部依赖变更（npm/webpack/vite 等）
        "ci", // CI/CD 配置变更（GitHub Actions、Jenkins 等）
        "chore", // 杂项：构建流程/辅助工具变更，不影响源码
        "revert", // 回滚之前的提交
        "workflow", // 工作流改进
        "types", // 类型定义变更（TypeScript 类型）
        "release", // 发布新版本
      ],
    ],
  },

  // prompt：交互式提交提示配置（配合 commitizen / cz-git 使用）
  prompt: {
    // types：交互菜单中显示的提交类型选项
    // value = 实际写入 commit 的 type 值；name = 终端展示的说明文字（带 emoji）
    types: [
      { value: "feat", name: "🌟新功能：新增功能" },
      { value: "fix", name: "🪲修复：修复问题" },
      { value: "docs", name: "📝文档：文档变更" },
      { value: "refactor", name: "🔄重构：代码重构" },
      { value: "perf", name: "🚀性能：性能优化" },
      { value: "test", name: "🧪测试：新增测试" },
      { value: "chore", name: "🔧工具：更改构建流程或辅助工具" },
      { value: "revert", name: "🔄回滚：代码回滚" },
      { value: "style", name: "🎨样式：格式调整" },
    ],

    // scopes：预定义的影响范围选项
    // root = 根项目，admin / client / server = 对应 monorepo 子模块
    scopes: ["root", "admin", "client", "server"],

    // allowCustomScopes：是否允许在预设 scopes 之外手动输入自定义 scope
    // true = 可以自定义输入任意 scope
    allowCustomScopes: true,

    // skipQuestions：跳过某些交互提问，减少流程步骤
    // "body"          = 不询问详细描述
    // "footerPrefix"  = 不询问 footer 前缀（如 BREAKING CHANGE / ISSUE 编号类型）
    // "footer"        = 不询问 footer 内容
    // "breaking"      = 不询问是否为破坏性变更
    skipQuestions: ["body", "footerPrefix", "footer", "breaking"],

    // messages：自定义交互提示语（中文化，更友好）
    messages: {
      type: "📌请选择提交类型",
      scope: "🎯请选择影响的范围",
      subject: "📝请输入提交的描述",
      body: "🔎请输入提交的详细描述（可选）",
      footer: "🔗请输入关联的ISSUE 或 BREAKING CHANGE（可选）",
      confirmCommit: "✅确认提交？",
    },
  },
};
