export default function AdminUserShowPage() {
    // アイコンコンポーネント定義 (lucide-reactの代わり)
    const ClockIcon = ({ className, size }) => (
        <svg
            xmlns="http://www.w3.org/2000/svg"
            width={size}
            height={size}
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className={className}
        >
            <circle cx="12" cy="12" r="10" />
            <polyline points="12 6 12 12 16 14" />
        </svg>
    );

    const UserPlusIcon = ({ className, size }) => (
        <svg
            xmlns="http://www.w3.org/2000/svg"
            width={size}
            height={size}
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className={className}
        >
            <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
            <circle cx="9" cy="7" r="4" />
            <line x1="19" y1="8" x2="25" y2="8" />
            <line x1="22" y1="5" x2="22" y2="11" />
        </svg>
    );

    const TrendingUpIcon = ({ className, size }) => (
        <svg
            xmlns="http://www.w3.org/2000/svg"
            width={size}
            height={size}
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className={className}
        >
            <polyline points="22 7 13.5 15.5 8.5 10.5 2 17" />
            <polyline points="16 7 22 7 22 13" />
        </svg>
    );

    const CalendarIcon = ({ className, size }) => (
        <svg
            xmlns="http://www.w3.org/2000/svg"
            width={size}
            height={size}
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className={className}
        >
            <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
            <line x1="16" y1="2" x2="16" y2="6" />
            <line x1="8" y1="2" x2="8" y2="6" />
            <line x1="3" y1="10" x2="21" y2="10" />
        </svg>
    );

    const LogInIcon = ({ className, size }) => (
        <svg
            xmlns="http://www.w3.org/2000/svg"
            width={size}
            height={size}
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className={className}
        >
            <path d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4" />
            <polyline points="10 17 15 12 10 7" />
            <line x1="15" y1="12" x2="3" y2="12" />
        </svg>
    );

    const LogOutIcon = ({ className, size }) => (
        <svg
            xmlns="http://www.w3.org/2000/svg"
            width={size}
            height={size}
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className={className}
        >
            <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
            <polyline points="16 17 21 12 16 7" />
            <line x1="21" y1="12" x2="9" y2="12" />
        </svg>
    );

    return (
        <div
            className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-50"
            style={{
                fontFamily:
                    '"Hiragino Sans", "Hiragino Kaku Gothic ProN", Meiryo, sans-serif',
            }}
        >
            <div className="max-w-6xl mx-auto px-4 py-8">
                <div className="mb-8 flex justify-between items-start">
                    <div>
                        <h1 className="text-4xl font-bold text-gray-900 mb-2 flex items-center gap-3">
                            <ClockIcon className="text-blue-600" size={40} />
                            勤怠管理システム
                        </h1>
                    </div>
                </div>

                {/* ユーザー名入力 */}
                <div className="bg-white rounded-2xl shadow-lg p-6 mb-6">
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                        ユーザー名
                    </label>
                    <input
                        type="text"
                        defaultValue="山田太郎"
                        placeholder="山田太郎"
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition"
                    />
                </div>

                {/* 統計情報 (ダミーデータ表示中) */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
                    {/* 今月の勤務時間 */}
                    <div className="bg-white rounded-2xl shadow-lg p-6">
                        <div className="flex items-center gap-3 mb-2">
                            <TrendingUpIcon className="text-green-600" size={24} />
                            <h3 className="text-lg font-semibold text-gray-900">
                                今月の勤務時間
                            </h3>
                        </div>
                        <p className="text-3xl font-bold text-gray-900">160時間 30分</p>
                    </div>

                    {/* 今日の記録 */}
                    <div className="bg-white rounded-2xl shadow-lg p-6">
                        <div className="flex items-center gap-3 mb-2">
                            <CalendarIcon className="text-blue-600" size={24} />
                            <h3 className="text-lg font-semibold text-gray-900">
                                今日の記録
                            </h3>
                        </div>
                        <p className="text-3xl font-bold text-gray-900">2件</p>
                    </div>

                    {/* 現在の状態 */}
                    <div className="bg-white rounded-2xl shadow-lg p-6">
                        <div className="flex items-center gap-3 mb-2">
                            <ClockIcon className="text-purple-600" size={24} />
                            <h3 className="text-lg font-semibold text-gray-900">
                                現在の状態
                            </h3>
                        </div>
                        {/* 勤務中の場合: text-green-600, 退勤済みの場合: text-gray-400 */}
                        <p className="text-2xl font-bold text-green-600">勤務中</p>
                    </div>
                </div>

                {/* 勤怠履歴 */}
                <div className="bg-white rounded-2xl shadow-lg p-6">
                    <h2 className="text-2xl font-bold text-gray-900 mb-4">勤怠履歴</h2>

                    <div className="overflow-x-auto">
                        <table className="w-full">
                            <thead>
                                <tr className="border-b border-gray-200">
                                    <th className="text-left py-3 px-4 font-semibold text-gray-700">
                                        日時
                                    </th>
                                    <th className="text-left py-3 px-4 font-semibold text-gray-700">
                                        種別
                                    </th>
                                    <th className="text-left py-3 px-4 font-semibold text-gray-700">
                                        記録元
                                    </th>
                                </tr>
                            </thead>
                            <tbody>
                                {/* 履歴アイテム 1 (出勤) */}
                                <tr className="border-b border-gray-100 hover:bg-gray-50 transition">
                                    <td className="py-3 px-4 text-gray-900">2024/05/20 09:00</td>
                                    <td className="py-3 px-4">
                                        <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-sm font-medium bg-green-100 text-green-800">
                                            <LogInIcon size={16} className="" />
                                            出勤
                                        </span>
                                    </td>
                                    <td className="py-3 px-4">
                                        <span className="inline-block px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-sm font-medium">
                                            LINE
                                        </span>
                                    </td>
                                </tr>

                                <tr className="border-b border-gray-100 hover:bg-gray-50 transition">
                                    <td className="py-3 px-4 text-gray-900">2024/05/19 18:00</td>
                                    <td className="py-3 px-4">
                                        <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-sm font-medium bg-blue-100 text-blue-800">
                                            <LogOutIcon size={16} className="" />
                                            退勤
                                        </span>
                                    </td>
                                    <td className="py-3 px-4">
                                        <span className="inline-block px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-sm font-medium">
                                            WEB
                                        </span>
                                    </td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </div>
    );
}