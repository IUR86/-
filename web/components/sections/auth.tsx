import { ClockIcon, KeyIcon } from "../ui/icon";

export default function LoginHeader() {
    return (
        <div className="bg-gradient-to-r from-blue-600 to-indigo-600 p-8 text-center">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-white/20 rounded-full mb-4 backdrop-blur-sm">
                <ClockIcon className="text-white" size={32} />
            </div>
            <h1 className="text-2xl font-bold text-white tracking-wide">
                勤怠管理システム
            </h1>
        </div>
    );
}

export const ResetCardHeader = () => (
    <div className="bg-gradient-to-r from-blue-600 to-indigo-600 p-8 text-center">
        <div className="inline-flex items-center justify-center w-16 h-16 bg-white/20 rounded-full mb-4 backdrop-blur-sm">
            <KeyIcon className="text-white transform rotate-45" size={32} />
        </div>
        <h1 className="text-2xl font-bold text-white tracking-wide">
            パスワードリセット
        </h1>
        <p className="text-blue-100 mt-2 text-sm">
            登録済みのメールアドレスを入力してください
        </p>
    </div>
);