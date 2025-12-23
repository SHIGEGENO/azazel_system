"use client";//←ないとuseRouter使えません
//Reactコンポーネントは先頭が大文字というルールがあり、大文字にしないとuseRouterに警告が表示された！
import { useRouter } from 'next/navigation';

const Page = () => {
    const router = useRouter();
    const my_push = () => {
        router.push("http://localhost:3000/topPage/ConfirmRegistrationInformation");
    }

    return (
        <>
            <p>トップページです</p>
            <form className="h-screen w-screen flex flex-col justify-center items-center gap-4">
                <button type="button" onClick={my_push} className="rounded-sm border-1 border-solid hover:bg-sky-300 w-40">登録情報確認</button>
                <button type="button" className="rounded-sm border-1 border-solid hover:bg-sky-300 w-40">商品一覧へ</button>
            </form>
        </>
    )
}
export default Page;