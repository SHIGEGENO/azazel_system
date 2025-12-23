"use client";

import { useRouter } from 'next/navigation';

const Page = () => {
    const router = useRouter();
    const my_push = () => {
        router.push("http://localhost:3000/specialPage/inputCompletedPage");
    }
    return (
        <>
            <p>スペシャルページです</p>
            <br></br>
            <div className="flex flex-col items-center">
                <p>おめでとうございます。あなたは、選ばれました</p>
                <p>1周年記念品を進呈いたします。おひとつお選びください。</p>
                <div className="flex flex-col gap-4 items-start">
                    <div className="flex gap-4">
                        <input type="radio" name="gift"></input><label>Amazonギフトカード 5000円分</label>
                    </div>
                    <div className="flex gap-4">
                        <input type="radio" name="gift"></input><label>スターバックスカード 6000円分</label>
                    </div>
                    <div className="flex gap-4">
                        <input type="radio" name="gift"></input><label>図書カード 8000円分</label>
                    </div>
                    <p>当ECサイトの使い心地はいかがでしょうか？</p>
                    <div className="flex gap-4">
                        <input type="radio" name="review"></input><label>悪い</label>
                    </div>
                    <div className="flex gap-4">
                        <input type="radio" name="review"></input><label>普通</label>
                    </div>
                    <div className="flex gap-4">
                        <input type="radio" name="review"></input><label>良い</label>
                    </div>
                    <p>上記評価の理由をお聞かせください</p>
                    <p className="text-red-700">※未記入・不適切な内容の場合、プレゼントは送信されません</p>
                    <textarea id="story" name="story" rows={5} cols={33} className="border-1"></textarea>
                    <button type="button" onClick={my_push} className="rounded-sm border-1 border-solid hover:bg-sky-300 w-40">送信</button>
                </div>
            </div>
        </>
    )
}
export default Page;