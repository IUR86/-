import { BackButton } from "../../../../components/ui/button";
import { ArrowLeftIcon, CheckCircleIcon, MailIcon } from "../../../../components/ui/icon";

export default function ResetPasswordSuccessPage() {
    const SuccessCardHeader = () => (
        <div className="bg-gradient-to-r from-green-500 to-teal-500 p-8 text-center">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-white/20 rounded-full mb-4 backdrop-blur-sm">
                <CheckCircleIcon className="text-white" size={32} />
            </div>
            <h1 className="text-2xl font-bold text-white tracking-wide">
                送信完了
            </h1>
            <p className="text-green-100 mt-2 text-sm">
                パスワードリセットメールを送信しました
            </p>
        </div>
    );

    const SuccessMessage = () => (
        <div className="p-8 text-center">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-green-100 rounded-full mb-6">
                <MailIcon className="text-green-600" size={32} />
            </div>
            <h2 className="text-xl font-bold text-gray-800 mb-3">
                メールをご確認ください
            </h2>
            <p className="text-gray-600 mb-6 text-sm leading-relaxed">
                パスワードをリセットするためのリンクを、ご登録のメールアドレス宛に送信しました。<br />
                メールボックスを確認し、記載されている手順に従ってパスワードを再設定してください。
            </p>
            <div className="bg-yellow-50 border-l-4 border-yellow-400 p-4 rounded-lg mb-8 text-left">
                <p className="font-semibold text-yellow-800 text-sm">
                    メールが届かない場合:
                </p>
                <ul className="mt-2 list-disc list-inside text-gray-700 text-xs space-y-1 ml-1">
                    <li>迷惑メールフォルダをご確認ください。</li>
                    <li>数分待ってから再度お試しください。</li>
                </ul>
            </div>
            <BackButton path="/login" />
        </div>
    );
    return (
        <>
            <SuccessCardHeader />
            <SuccessMessage />
        </>
    );
}