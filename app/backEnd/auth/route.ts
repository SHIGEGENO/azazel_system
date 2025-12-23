import { prisma } from '../../../lib/prisma'
import nodemailer from "nodemailer";

export async function POST(req) {
  //▽▽▽▽▽▽▽▽▽▽▽▽▽メール送信用関数▽▽▽▽▽▽▽▽▽▽▽//
  const sendMail = async () => {
    const transporter = nodemailer.createTransport({
      service: "Gmail",
      auth: {
        user: "hatashige2020@gmail.com",
        pass: "kaya hswp uoec qkev"
      },
      tls: {
        rejectUnauthorized: false
      }
    });

    const info = await transporter.sendMail({
      from: '"アザゼル" <hatashige2020@gmail.com>',
      to: "hatashige2020@gmail.com",
      subject: "攻撃を検知しました",
      text: "ECサイトが攻撃されています。対応を検討してください。"
    });
  };
  //△△△△△△△△△△△△△メール送信用関数△△△△△△△△△△△//
  //count++;
  //const response = Response.json({ message: count});
  const req_cookie_sessionId = req.cookies.get("sessionId").value;
  const { id, password } = await req.json();

  // sessionIDが既に登録済みであるか確認←DBに登録されていないことはあり得ないからいらんかも


  //認証失敗時の処理※アザゼルモードになったと同時に通知する



  //認証成功であればカウントをリセットし、urlを返す※アザゼルモードの場合は異なる

  const result_select = await prisma.account.findUnique({
    where: {
      account_id: id,
      password: password
    }
  })
  console.log("ここです", id);


  if (result_select) {//認証成功の場合
    const result_select_session = await prisma.account.findUnique({
      where: {
        session_id: req_cookie_sessionId
      }
    })
    if (result_select_session.azazel_mode) {//もしアザゼルモードであれば
      await new Promise((resolve, reject) => setTimeout(resolve, 10000));
      return Response.json({ redirectTo: 'http://localhost:3000/specialPage' });
      //アザゼルモードは解除されない。カウントもリセットしないので、今後ずっとスペシャルページに遷移させる
    } else {
      await prisma.account.update({
        where: {
          session_id: req_cookie_sessionId
        },
        data: {
          login_fail_count: 0
        },
      });

      return Response.json({ redirectTo: 'http://localhost:3000/topPage' })
    }
  } else {//認証失敗の場合
    const update_count_up = await prisma.account.update({
      where: {
        session_id: req_cookie_sessionId,
      },
      data: {
        login_fail_count: {
          increment: 1
        },
      },
    })
    //30回認証失敗時、アザゼルモードにする。かつ通知する
    if (update_count_up.login_fail_count == 30) {
      await prisma.account.update({
        where: {
          session_id: req_cookie_sessionId,
        },
        data: {
          azazel_mode: true
        },
      });
      await sendMail();
    }

    return Response.json({ a: 100 }, { status: 401 });
  }

}
