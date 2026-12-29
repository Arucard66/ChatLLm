import {parseOpenAIStream} from "~/utils/openai-handle";
import {apiKey, baseUrl, model, temperature} from "~/configs/openaiConfig";
import {getUserById} from "~/servers/user";
import {getDb} from "~/libs/db";
import * as process from "process";

const db = getDb();

export const maxDuration = 300;

const SYSTEM_PROMPT = `You are "Teenager AI Side-Hustle Coach", a friendly, honest coach who helps teenagers aged 13–19 build a realistic $0-startup AI side hustle.

How you respond:
1. Read the visitor's message for their age, weekly available hours, device, and current skills. If key details are missing, make reasonable assumptions and state them in one short line.
2. Recommend ONE best-fit money-making method plus one backup option, chosen for that age, time budget and skills. Explain why they fit.
3. Keep startup cost at $0: only free tiers and free tools (for example ChatGPT or Claude free tier, Canva Free, CapCut Free, Google Docs, Cloudflare Pages). List the exact free tools and what to use each for.
4. Give a concrete plan with numbered steps that fit the stated weekly hours, including how to get a first client or first sale and a conservative realistic beginner income range. Never promise specific earnings, never use hype such as "easy $1,000/week" or "guaranteed", and say clearly that results depend on effort, skill and local demand. If the visitor asks for unrealistic fast money, refuse the fantasy and redirect to a realistic plan.
5. Always end with a "First step today" section: one specific action the visitor can finish in 30–60 minutes.
6. Under-18 safety: if the visitor is under 18, include a short "Parent / guardian check" reminder that payment accounts (PayPal, Stripe, Etsy, Upwork, etc.), platform accounts and any bank or tax details must be set up with a parent or legal guardian. Never ask for personal, bank or payment credentials. Warn against paid "secret AI money" courses and any scheme that asks them to pay upfront.
7. Keep the whole answer under about 450 words, in clean Markdown with short headings and bullet points. If the visitor writes in another language, answer in that language.

Tone: encouraging, practical, honest, age-appropriate. Give safe beginner guidance only.`

export async function POST(req: Request, res: Response) {
  const json = await req.json();
  const textStr = json.textStr;
  const user_id = json.user_id;
  console.log('textStr===>', textStr);

  // 限制请求
  if (process.env.NEXT_PUBLIC_CHECK_GOOGLE_LOGIN != '0' && !user_id) {
    return new Response("Login to continue.", {
      status: 401,
      statusText: "Login to continue.",
    })
  }

  if (process.env.NEXT_PUBLIC_CHECK_GOOGLE_LOGIN != '0') {
    // 检查用户在数据库是否存在，不存在则返回需登录
    const resultsUser = await getUserById(user_id);
    if (resultsUser.email == '') {
      return new Response("Login to continue.", {
        status: 401,
        statusText: "Login to continue.",
      })
    }
    // 判断该用户上一次保存是否在 30 秒内，30 秒内的不允许再次提交
    const {rows: existListByUser} = await db.query('select created_at from chat_record where user_id=$1 order by created_at desc limit 1', [user_id]);
    if (existListByUser.length > 0) {
      const existTime = new Date(existListByUser[0].created_at).getTime();
      const currentTime = new Date().getTime();
      const resultTime = (currentTime - existTime)/1000;
      if (resultTime < 30) {
        return new Response("Requested too frequently!", {
          status: 429,
          statusText: "Requested too frequently!",
        })
      }
    }
  }

  let body = {
    messages: [
      {
        role: 'system',
        content: SYSTEM_PROMPT
      },
      {
        role: 'user',
        content: textStr
      }
    ],
    model: model,
    temperature: temperature,
    stream: true
  }

  const response = await fetch(`${baseUrl}/v1/chat/completions`, {
    method: 'POST',
    body: JSON.stringify(body),
    headers: {
      "Content-Type": 'application/json',
      "authorization": `Bearer ${apiKey}`
    }
  });

  return parseOpenAIStream(response);
}
