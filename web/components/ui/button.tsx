import { ArrowLeftIcon, LoginIcon } from "./icon";

export const BackButton = ({ path }: { path: string }) => {
    return (
        <a
            href={path}
            className="inline-flex items-center justify-center gap-2 px-6 py-3 border border-gray-200 rounded-xl hover:bg-gray-50 transition text-sm text-gray-700 font-bold hover:text-blue-700"
        >
            <ArrowLeftIcon size={16} />
            ログイン画面に戻る
        </a>
    );
};

export const LoginButton = () => (
    <button
        type="button"
        className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white font-bold py-3.5 px-4 rounded-xl shadow-lg shadow-blue-500/30 transition transform hover:scale-[1.02] active:scale-[0.98] flex items-center justify-center gap-2"
    >
        <LoginIcon size={20} />
        ログイン
    </button>
);

export const GoogleButton = () => (
    <button className="flex items-center justify-center gap-2 px-4 py-2 border border-gray-200 rounded-lg hover:bg-gray-50 transition text-sm text-gray-700 font-medium">
        <svg className="w-5 h-5" viewBox="0 0 24 24">
            <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4" />
            <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853" />
            <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05" />
            <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335" />
        </svg>
        Google
    </button>
);

export const LineButton = () => (
    <button className="flex items-center justify-center gap-2 px-4 py-2 border border-gray-200 rounded-lg hover:bg-gray-50 transition text-sm text-gray-700 font-medium">
        <svg className="w-5 h-5 text-[#00B900]" fill="currentColor" viewBox="0 0 24 24">
            <path d="M19.365 9.863c.349 0 .648.256.717.582l.019.127v8.95c0 .356-.26.653-.604.704l-.132.012H4.635c-.35 0-.649-.256-.718-.582l-.018-.127v-8.95c0-.357.26-.653.604-.704l.132-.012h14.73ZM12.016 1.8c5.435 0 9.89 3.293 9.89 7.423 0 3.69-3.535 6.744-8.15 7.32.327.915.295 2.05-.184 2.894l-.1.164-.265.405c-.173.266-.376.401-.599.376-.29-.033-.483-.223-.59-.58l-.02-.083-.34-1.896c-.347-1.92-2.193-1.004-2.583-.943-4.945.748-9.075-2.315-9.075-7.657 0-4.13 4.455-7.423 9.89-7.423Z" />
        </svg>
        LINE
    </button>
);