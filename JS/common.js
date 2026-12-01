
// ==============================
// 郵便屋さん Webサイト
// 共通JavaScript
// ==============================

document.addEventListener("DOMContentLoaded", function () {

    console.log("郵便屋さんサイトを読み込みました！");


    // ==============================
    // メンバーのお手紙データ
    // ==============================

    const letters = {

        "member-a": {
            name: "ねるねこ",
            message: `さくたん誕生日おめでとう！
            もう3回目だね……早いなってほんとに感じるよ。
            活動2周年を迎えて、そして2つの『 さくたんの曲』も出せて、
            さくたんが思いっきり活動出来てるって感じられてほんとに嬉しいよ！
            ファンボのグッズだったりでファンを大切に思って色々頑張ってくれてほんとにありがとう！
            さくたんがこれからも楽しく、幸せに過ごせることを心から願ってるよ！
            いつまでもずっと全力で応援してるよ！
            誕生日ほんとにおめでとう！大好きだよ！`
        },

        "member-b": {
            name: "ラーメン大好きねここさん",
            message: `さくなこくおー！！
            お誕生日おめでとうございますにゃ～🎊👏👏👏
            来年発売ににゃる「さくなばーす」はじめ、素敵にゃコンテンツの数々で
            さくなだふぁみりあを魅了し、新たなさくふぁみを増やし
            よりさくなだ王国が賑わうよう願っておりますにゃm(_ _)m
            最後になりますが、寒さが厳しくなる時期ですので
            どうぞ体調に気をつけご自愛くださいませにゃあ🐾

            さくなだふぁみりあの郵便屋さん　ねここ`
        },

        "member-c": {
            name: "ラムネ",
            message: `さくたんデビューから3回目のお誕生日本当におめでとう!!
            3回目のお誕生日なんてさくたんと一緒に過ごす時間の流れは早いな…
            オリ曲や配信、さくまで、企業さんとのコラボで
            さくたんのしたい活動ができていてとってもうれしい！
            これからも体調に気をつけて、こくおーとして、さくなだ王国が
            たくさんの思い出で色づき盛り上がっていきますように!!
            これからも永遠にさくたんのこと応援しているよ！

            さくなだふぁみりあの郵便屋さん ラムネ`
        },

        "member-d": {
            name: "ひかるん",
            message: `さくたんへ誕生日おめでとう！
            今年は色んなところでさくたんを見れてさくたん尽くしの一年で幸せだったよ！！
            今年はオリ曲を二つ出してくれて本当にありがとう！！
            Re,bloom *は全体にエモい感じで色んなさくたんが
            今のさくたんの背中を押してくれてるところや終盤のライブのシーンが凄く好き！！
            サビと終盤に入るところのシーンや歌詞が自分はとても好き！！
            にゃんにゃんきゅるるん猫濃度はさくたんの可愛さや可愛さが歌詞に表れていて凄く好きで
            さくたんの踊ってるシーンや猫さくたんがとても可愛いかった！！
            来年もさくな色に染めてまた周年や誕生日を迎えようね！大好きだよ！！

            ひかるんより`
        },

        "member-e": {
            name: "はねびと",
            message: `さくたんへ
            さくたん10003歳の誕生日おめでとう！！🎂🎊
            最近多忙であまり配信は追えてなかったけど、さくたんのツイートにはいつも目を通してたよ！
            やりたいことがどんどん実現できていてすっごく嬉しかったし楽しかった！！
            忙しい日々の中で普段楽しめてたことが楽しめなかったこともあったけど、
            隙間時間にさくたんの配信やショート動画、ツイートを見てたときには
            たくさんの癒しや幸せをもらえて助かりました！
            今年はオリ曲が2つも出て、配信頻度も多くて、コラボも多かったから
            さくたんも充実した一年を送れてそうで良かった！！
            オリ曲どっちも毎日聴くくらい大好き！素敵なオリ曲を本当にありがとう！🎤✨
            来年も良い一年を過ごせますように！
            これからもずうーーーっと応援していくね！
            
            はねびとより`
        },

        "member-f": {
            name: "kazuitu",
            message: `こんさくな～🎀🐾さくたん誕生日おめでとう！！！今年で10003歳だね！
            いつも楽しめるコラボや配信等をたくさんありがとう！
            ゲームや歌枠、コラボなど楽しく視聴させてもらってるよ！
            さくたんの配信で仕事の疲れや嫌なことも全部吹き飛んでるよ！
            この一年振り返るとたくさんのイベントや企画、
            「Re,bloom*」「にゃんにゃんきゅるるん猫濃度」のフルMV公開など
            たくさんのことがあったね！アニメイトや推し旅、コラボイヤホン、
            サクモデウス等々...あったけど！
            個人的な一番の思い出は新衣装の制服！衣装もだけどいろんな衣装や表情、もぐもぐが見れて最高！
            さくたんの活動を応援してるし、最大限の推し活・恩返しできるように
            私でできる最大限の推し活をこれからもしていくよ！
            これからもさくなだ王国の国民として尽力します！いつも楽しい時間をありがとう！
            これからも応援してるよ！さくたん大好き！`

        },

    };


    // ==============================
    // お手紙を開く処理
    // ==============================

    const envelopeList = document.getElementById("envelope-list");

    const letterView = document.getElementById("letter-view");

    const letterName = document.getElementById("letter-name");

    const letterContent = document.getElementById("letter-content");

    const closeButton = document.getElementById("letter-close");


    if (envelopeList && letterView) {

        // 封筒をクリック
        envelopeList.addEventListener("click", function (event) {

            const envelope = event.target.closest(".envelope-card");

            if (!envelope) return;

            const memberId = envelope.dataset.member;

            const letter = letters[memberId];

            if (!letter) return;

            // 手紙の内容を表示
            letterName.textContent = letter.name;

            letterContent.textContent = letter.message
                .split("\n")
                .map(line => line.trim())
                .join("\n");

            // 一覧を隠して手紙を表示
            envelopeList.hidden = true;

            letterView.hidden = false;



        });


        // 一覧に戻る
        closeButton.addEventListener("click", function () {

            letterView.hidden = true;

            envelopeList.hidden = false;

            envelopeList.scrollIntoView({
                behavior: "smooth",
                block: "start"
            });

        });

    }

});
