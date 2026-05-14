// 加载 .env 文件中的环境变量，这样就可以通过 process.env 访问密钥等配置
// .env 文件的好处：敏感信息不用硬编码在代码里，避免泄露
require("dotenv").config();

// 导入 openai 库，这是一个官方的 SDK（开发工具包）
// 火山引擎的 API 接口兼容 OpenAI 格式，所以可以直接用这个库来调用
const OpenAI = require("openai");

// 创建一个 AI 客户端实例，后续所有 API 调用都通过这个客户端发出
const client = new OpenAI({
    // API Key：你的身份凭证，从 .env 文件中读取，相当于"钥匙"
    apiKey: process.env.VOLC_API_KEY,

    // baseURL：API 的服务器地址，默认是 OpenAI 的地址
    // 这里改成火山引擎的地址，这样请求就会发到火山的服务器而不是 OpenAI
    baseURL: "https://ark.cn-beijing.volces.com/api/v3",
});

// 定义一个异步函数，用来发送消息给 AI 并获取回复
// async/await 是 JavaScript 处理异步操作的方式，让异步代码看起来像同步代码
async function chat(message) {
    // 调用 AI 的"对话补全"接口
    const res = await client.chat.completions.create({
        // model：指定使用哪个模型，这里填的是火山引擎的接入点 ID（如 ep-xxxxxxxx）
        model: process.env.VOLC_ENDPOINT_ID,

        // messages：对话消息数组，每条消息有 role（角色）和 content（内容）
        // role 有三种：
        //   "system"  - 系统指令，设定 AI 的行为和人设（可选）
        //   "user"    - 用户发的话
        //   "assistant" - AI 的回复（用于多轮对话时传入历史记录）
        // 这里只发了一条用户消息，是最简单的单轮对话
        messages: [{ role: "user", content: message }],
    });

    // 解析返回结果：
    // res.choices 是一个数组，包含 AI 生成的候选回复
    // choices[0] 取第一个（通常只有一个）
    // .message.content 取回复的文本内容
    console.log(res, "ai返回的");
    return res.choices[0].message.content;
}

// 使用示例：调用 chat 函数，传入问题
// .then() 是 Promise 的写法，当 chat 函数执行完毕后，会自动执行回调函数
// reply 参数就是 AI 的回复内容
chat("你好，请用一句话介绍你自己").then((reply) => {
    console.log("AI:", reply);
});