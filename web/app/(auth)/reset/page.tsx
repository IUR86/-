'use client';

import { ResetCardHeader } from "../../../components/sections/auth";
import { BackButton } from "../../../components/ui/button";
import { ArrowLeftIcon, KeyIcon, MailIcon } from "../../../components/ui/icon";

export default function ResetPage() {
    const ResetPasswordForm = () => (
        <div className="p-8">
            <form className="space-y-6">
                <div className="space-y-2">
                    <label
                        htmlFor="email"
                        className="text-sm font-medium text-gray-700 block"
                    >
                        メールアドレス
                    </label>
                    <div className="relative">
                        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                            <MailIcon className="text-gray-400" size={20} />
                        </div>
                        <input
                            id="email"
                            type="email"
                            placeholder="name@company.com"
                            className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition bg-gray-50 focus:bg-white"
                        />
                    </div>
                </div>
                <button
                    type="button"
                    className="w-full bg-gradient-to-r from-pink-500 to-red-500 hover:from-pink-600 hover:to-red-600 text-white font-bold py-3.5 px-4 rounded-xl shadow-lg shadow-red-500/30 transition transform hover:scale-[1.02] active:scale-[0.98] flex items-center justify-center gap-2"
                >
                    <KeyIcon size={20} className="transform rotate-45" />
                    リセットリンクを送信
                </button>
            </form>
            <div className="mt-8 text-center">
                <BackButton path="/login" />
            </div>
        </div>
    );

    return (
        <>
            <ResetCardHeader />
            <ResetPasswordForm />
        </>
    );
}