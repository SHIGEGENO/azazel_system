"use client";

import { useRouter } from 'next/navigation';

const Page = () => {
  const router = useRouter();
  const my_push = () => {
    router.push("http://localhost:3000/topPage");
  }

  return (
    <>
      <div className="h-screen w-screen flex flex-col justify-center items-center gap-4">
        <p>入力ありがとうございました。プレゼントの到着をお待ちください</p>
        <p>プレゼントは翌日、登録住所宛てに送信します。登録住所をご確認いただき、変更が必要な場合は本日中にお願いいたします。</p>
        <button type="button" onClick={my_push} className="rounded-sm border-1 border-solid hover:bg-sky-300 w-40">トップページへ</button>
      </div>
    </>
  )
}
export default Page;