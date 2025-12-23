const page = () => {
    return (
        <>
            <br></br>

            <p className="flex justify-center">登録情報</p>
            <br></br>
            <div className="flex flex-col items-center">
                <div className="flex flex-col gap-4 items-start">
                    <div className="flex gap-4">
                        <p>名前</p>
                        <p>プロビ太郎</p>
                    </div>
                    <div className="flex gap-4">
                        <p>住所</p>
                        <p>北海道 〇〇市 △△町 1-22-1 □□コーポ 1234号室</p>
                    </div>
                    <div className="flex gap-4">
                        <p>電話番号</p>
                        <p>xxx-xxxx-xxxx</p>
                    </div>
                </div>
            </div>
        </>
    )
}
export default page;