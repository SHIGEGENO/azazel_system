import { cookies } from "next/headers";
import { randomUUID } from "crypto";//セッションID用乱数生成のため
import { prisma } from '../../../lib/prisma'

export async function POST(req) {
  const cookie_configuration = await cookies();//クッキーの構成を取得
  //↓↓↓コンログ↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓
  console.log("▽▽▽cookie_configuration▽▽▽");
  console.log(cookie_configuration);
  console.log("△△△cookie_configuration△△△");
  //↑↑↑コンログ↑↑↑↑↑↑↑↑↑↑↑↑↑↑↑↑↑↑↑↑↑↑↑↑↑↑↑↑↑↑↑↑↑↑↑↑↑↑↑↑↑↑↑↑↑↑↑↑↑↑↑↑↑↑↑

  const request_cookie_sessionid = cookie_configuration.get("sessionId")?.value;//セッションIDを取得
  //↓↓↓コンログ↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓
  console.log("▽▽▽request_cookie_sessionid▽▽▽");
  console.log(request_cookie_sessionid);
  console.log("△△△request_cookie_sessionid△△△");
  //↑↑↑コンログ↑↑↑↑↑↑↑↑↑↑↑↑↑↑↑↑↑↑↑↑↑↑↑↑↑↑↑↑↑↑↑↑↑↑↑↑↑↑↑↑↑↑↑↑↑↑↑↑↑↑↑↑↑↑↑
  const response = Response.json({ message: request_cookie_sessionid ? "既存のセッションIDがあります" : "新しいセッションIDを発行しました" });


  if (!request_cookie_sessionid) {
    const sessionId = randomUUID();
    cookie_configuration.set("sessionId", sessionId, { maxAge: 600 });
    //DBに仮アカウントを追加
    await prisma.account.create({
      data: {
        account_id: 'kari' + sessionId,
        password: 'kari' + sessionId,
        session_id: sessionId,
        login_fail_count: 0,
        azazel_mode: false
      }
    })

  }

  return response;
}
