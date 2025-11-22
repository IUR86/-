import { LockIcon, MailIcon } from "../ui/icon";

export const LoginInputLabel = () => (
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
);

export const PasswordInputLabel = () => (
    <div className="space-y-2">
        <div className="flex items-center justify-between">
            <label htmlFor="password" className="text-sm font-medium text-gray-700">
                パスワード
            </label>
            <a href="/reset" className="text-sm text-blue-600 hover:text-blue-700 font-medium">
                忘れた場合
            </a>
        </div>
        <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <LockIcon className="text-gray-400" size={20} />
            </div>
            <input
                id="password"
                type="password"
                placeholder="••••••••"
                className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition bg-gray-50 focus:bg-white"
            />
        </div>
    </div>
);