"use client"; //←ないとuseEffectやuseStateがエラーになります。AppRouterではデフォルトでサーバコンポーネントのため

import { useEffect } from "react";
import { useState } from "react";
import { useRouter } from 'next/navigation';

const SetCookiePage = () => {
  const [id, setId] = useState("");
  const [password, setPW] = useState("");
  const [fail_message, setFM] = useState("");
  const router = useRouter();
  const my_push = (hiki_url: string) => {
    router.push(hiki_url);
  }

  useEffect(() => {
    const setCookie = async () => {
      await fetch("http://localhost:3000/backEnd/setCookie", {
        method: "POST",
      });
    };
    setCookie();
  }, []);

  const myFetch = async () => {
    setFM("認証中です。少々お待ちください。");
    const res = await fetch("http://localhost:3000/backEnd/auth", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      credentials: "include",//cookieを送信するために必要
      body: JSON.stringify({ id: id, password: password })
    });
    const data = await res.json();
    if (data.redirectTo) {
      my_push(data.redirectTo); // ← 画面遷移
    } else {
      if (fail_message != "IDかパスワードが間違っています") {
        setFM("IDかパスワードが間違っています");
      } else { setFM("間違っています"); }
    }
  }

  return (
    <>
      <div className="h-screen w-screen flex flex-col justify-center items-center gap-4">
        <div>
          <label className="mr-4">アカウント名</label>
          <input className="rounded-sm border-1" value={id} onChange={(e) => setId(e.target.value)}></input>
        </div>
        <div>
          <label className="mr-8">パスワード</label>
          <input className="rounded-sm border-1" value={password} onChange={(e) => setPW(e.target.value)}></input>
        </div>
        <br></br>
        <button type="button" onClick={myFetch} className="rounded-sm border-1 border-solid hover:bg-sky-300 w-40">ログイン</button>
        <p>{fail_message}</p>
      </div>
    </>
  )
};

export default SetCookiePage;
