'use client';

import React from 'react';
import { useState } from 'react';
import { ChevronLeftIcon, ChevronRightIcon, ClockIcon, FileTextIcon, HomeIcon, MenuIcon, SearchIcon, SettingsIcon, UserIcon, UserPlusIcon } from '../../../components/ui/icon';
import { AdminHeader } from '../../../components/layout/header';
import { AdminSidebar } from '../../../components/layout/sidebar';

const initialUsers = [
    { id: 1, name: "山田 太郎", email: "yamada@example.com", status: "アクティブ", lastLogin: "2024/05/22 10:30" },
    { id: 2, name: "佐藤 花子", email: "sato@example.com", status: "アクティブ", lastLogin: "2024/05/21 15:45" },
    { id: 3, name: "田中 健太", email: "tanaka@example.com", status: "保留中", lastLogin: "2024/05/22 09:00" },
    { id: 4, name: "鈴木 美咲", email: "suzuki@example.com", status: "退職済", lastLogin: "2024/03/01 11:00" },
    { id: 5, name: "高橋 誠", email: "takahashi@example.com", status: "アクティブ", lastLogin: "2024/05/22 11:20" },
    { id: 6, name: "伊藤 翼", email: "ito@example.com", status: "アクティブ", lastLogin: "2024/05/20 18:00" },
    { id: 7, name: "渡辺 結衣", email: "watanabe@example.com", status: "保留中", lastLogin: "2024/05/19 14:00" },
    { id: 8, name: "山本 晃", email: "yamamoto@example.com", status: "アクティブ", lastLogin: "2024/05/22 12:00" },
    { id: 9, name: "中村 恵", email: "nakamura@example.com", status: "アクティブ", lastLogin: "2024/05/22 13:00" },
    { id: 10, name: "小林 直樹", email: "kobayashi@example.com", status: "退職済", lastLogin: "2024/04/15 09:30" },
    { id: 11, name: "加藤 史", email: "kato@example.com", status: "アクティブ", lastLogin: "2024/05/22 14:00" },
];

// ユーザー一覧メインコンテンツ (状態管理を導入)
const UsersContent = ({
    users,
    setUsers,
    selectedUserIds,
    setSelectedUserIds,
    sortConfig,
    setSortConfig,
    currentPage,
    setCurrentPage,
    searchTerm,
    setSearchTerm,
    usersPerPage,
}) => {
    // ----------------------------------------------------
    // 1. ヘルパー関数
    // ----------------------------------------------------

    const getStatusBadge = (status) => {
        switch (status) {
            case 'アクティブ':
                return <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-green-100 text-green-800">アクティブ</span>;
            case '退職済':
                return <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-red-100 text-red-800">退職済</span>;
            case '保留中':
                return <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-yellow-100 text-yellow-800">保留中</span>;
            default:
                return <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-gray-100 text-gray-800">{status}</span>;
        }
    };

    // ----------------------------------------------------
    // 2. フィルタリングとソート
    // ----------------------------------------------------

    // 検索語によるフィルタリング
    const filteredUsers = users.filter(user =>
        user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        user.email.toLowerCase().includes(searchTerm.toLowerCase())
    );

    // ソートの実行 (Memoizeしてパフォーマンス向上)
    const sortedUsers = React.useMemo(() => {
        let sortableItems = [...filteredUsers];
        if (sortConfig.key) {
            sortableItems.sort((a, b) => {
                const aValue = a[sortConfig.key] || '';
                const bValue = b[sortConfig.key] || '';

                if (aValue < bValue) {
                    return sortConfig.direction === 'asc' ? -1 : 1;
                }
                if (aValue > bValue) {
                    return sortConfig.direction === 'asc' ? 1 : -1;
                }
                return 0;
            });
        }
        return sortableItems;
    }, [filteredUsers, sortConfig]);

    // ----------------------------------------------------
    // 3. ページネーション
    // ----------------------------------------------------

    const totalPages = Math.ceil(sortedUsers.length / usersPerPage);
    const indexOfLastUser = currentPage * usersPerPage;
    const indexOfFirstUser = indexOfLastUser - usersPerPage;
    const currentUsers = sortedUsers.slice(indexOfFirstUser, indexOfLastUser);

    const paginate = (pageNumber) => {
        if (pageNumber > 0 && pageNumber <= totalPages) {
            setCurrentPage(pageNumber);
            setSelectedUserIds(new Set()); // ページ変更時に選択を解除
        }
    };

    // ----------------------------------------------------
    // 4. 選択/削除ロジック
    // ----------------------------------------------------

    const handleSelectAll = (e) => {
        if (e.target.checked) {
            const newSelectedIds = new Set(currentUsers.map(user => user.id));
            setSelectedUserIds(prevIds => {
                // 既存の選択IDを保持しつつ、現在のページのIDを追加する
                const newIds = new Set(prevIds);
                newSelectedIds.forEach(id => newIds.add(id));
                return newIds;
            });
        } else {
            // 現在選択されているIDから、現在のページにいるユーザーのIDだけを解除
            setSelectedUserIds(prevIds => {
                const newIds = new Set(prevIds);
                currentUsers.forEach(user => newIds.delete(user.id));
                return newIds;
            });
        }
    };

    const handleSelectUser = (id) => {
        const newSelectedIds = new Set(selectedUserIds);
        if (newSelectedIds.has(id)) {
            newSelectedIds.delete(id);
        } else {
            newSelectedIds.add(id);
        }
        setSelectedUserIds(newSelectedIds);
    };

    // 個別削除
    const handleDeleteUser = (id, name) => {
        // window.confirmをカスタムモーダルの代わりとして使用
        const confirmed = window.confirm(`ユーザー「${name}」を本当に削除しますか？`);
        if (confirmed) {
            setUsers(prevUsers => prevUsers.filter(user => user.id !== id));
            setSelectedUserIds(prevIds => {
                const newIds = new Set(prevIds);
                newIds.delete(id);
                return newIds;
            });
            console.log(`ユーザーID: ${id} を削除しました。`);
        }
    };

    // 一括削除
    const handleBulkDelete = () => {
        if (selectedUserIds.size === 0) {
            window.confirm("削除するユーザーを選択してください。");
            return;
        }

        const confirmed = window.confirm(`選択された ${selectedUserIds.size} 名のユーザーを本当に削除しますか？`);
        if (confirmed) {
            setUsers(prevUsers => prevUsers.filter(user => !selectedUserIds.has(user.id)));
            setSelectedUserIds(new Set());
            console.log(`選択された ${selectedUserIds.size} 名のユーザーを一括削除しました。`);
        }
    };

    // ----------------------------------------------------
    // 5. CSVエクスポートロジック (新規追加)
    // ----------------------------------------------------

    const handleExportCsv = () => {
        // 1. ヘッダー定義
        const headers = ["ID", "名前", "メールアドレス", "ステータス", "最終ログイン"];

        // 2. データをCSV行に変換 (sortedUsersがフィルター・ソート済みの全データ)
        const csvRows = sortedUsers.map(user => [
            user.id,
            user.name,
            user.email,
            user.status,
            user.lastLogin
        ].map(field => `"${String(field).replace(/"/g, '""')}"`).join(',')); // フィールドを引用符で囲み、内部の引用符をエスケープ

        // 3. ヘッダーとデータを結合
        const csvContent = [
            headers.join(','),
            ...csvRows
        ].join('\n');

        // 4. Blobを作成し、ダウンロードをトリガー (BOMを追加して日本語の文字化けを防止)
        const blob = new Blob([
            new Uint8Array([0xEF, 0xBB, 0xBF]), // UTF-8 BOM
            csvContent
        ], { type: 'text/csv;charset=utf-8;' });

        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = 'user_list_' + new Date().toISOString().slice(0, 10).replace(/-/g, '') + '.csv';

        // ダウンロード実行
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
        console.log("CSVファイルをエクスポートしました。");
    };


    // ----------------------------------------------------
    // 6. ソートインジケーター
    // ----------------------------------------------------

    const requestSort = (key) => {
        let direction = 'asc';
        if (sortConfig.key === key && sortConfig.direction === 'asc') {
            direction = 'desc';
        }
        setSortConfig({ key, direction });
    };

    const getSortIndicator = (key) => {
        if (sortConfig.key !== key) return null;
        return sortConfig.direction === 'asc' ? ' ▲' : ' ▼';
    };

    const HeaderCell = ({ sortKey, title }) => (
        <th
            className="text-left py-4 px-6 font-semibold text-gray-700 cursor-pointer hover:text-blue-600 transition whitespace-nowrap"
            onClick={() => requestSort(sortKey)}
        >
            {title}
            <span className="text-blue-500">{getSortIndicator(sortKey)}</span>
        </th>
    );

    // ----------------------------------------------------
    // 7. レンダリング
    // ----------------------------------------------------

    // 現在のページの全ユーザーが選択されているか
    const allSelectedOnPage = currentUsers.length > 0 && currentUsers.every(user => selectedUserIds.has(user.id));

    return (
        <div className="max-w-7xl mx-auto px-4 py-8">
            <div className="mb-8 flex flex-col sm:flex-row justify-between items-start sm:items-center">
                <h2 className="text-3xl font-bold text-gray-900 flex items-center gap-2 mb-4 sm:mb-0">
                    <UserIcon className="text-blue-600" size={30} />
                    ユーザー一覧
                </h2>

                {/* アクションボタン群 */}
                <div className="flex space-x-3">
                    {/* CSV出力ボタン (新規追加) */}
                    <button
                        onClick={handleExportCsv}
                        className="bg-green-500 hover:bg-green-600 text-white font-medium py-2.5 px-6 rounded-xl shadow-md transition transform hover:scale-[1.02] flex items-center gap-2 text-base"
                    >
                        <FileTextIcon size={20} className="" />
                        CSV出力
                    </button>

                    {/* 一括削除ボタン */}
                    <button
                        onClick={handleBulkDelete}
                        disabled={selectedUserIds.size === 0}
                        className={`font-medium py-2.5 px-6 rounded-xl shadow-md transition transform text-white flex items-center gap-2 text-base ${selectedUserIds.size > 0
                                ? 'bg-red-500 hover:bg-red-600 hover:scale-[1.02]'
                                : 'bg-gray-400 cursor-not-allowed'
                            }`}
                    >
                        {selectedUserIds.size > 0 ? `${selectedUserIds.size}名一括削除` : '一括操作'}
                    </button>

                    {/* 新規ユーザー追加ボタン */}
                    <button className="bg-gradient-to-r from-purple-500 to-purple-600 hover:from-purple-600 hover:to-purple-700 text-white font-medium py-2.5 px-6 rounded-xl shadow-lg transition transform hover:scale-105 flex items-center gap-2 text-base">
                        <UserPlusIcon size={20} className="" />
                        新規追加
                    </button>
                </div>
            </div>

            {/* 統計情報 (2項目に削減) */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                <div className="bg-white rounded-2xl shadow-lg p-6">
                    <h3 className="text-lg font-semibold text-gray-600 mb-1">総ユーザー数</h3>
                    <p className="text-4xl font-extrabold text-gray-900">
                        {users.length}名
                    </p>
                </div>
                <div className="bg-white rounded-2xl shadow-lg p-6">
                    <h3 className="text-lg font-semibold text-gray-600 mb-1">アクティブユーザー</h3>
                    <p className="text-4xl font-extrabold text-green-600">
                        {users.filter(u => u.status === 'アクティブ').length}名
                    </p>
                </div>
            </div>

            {/* 検索バー (フィルターを削除) */}
            <div className="bg-white rounded-2xl shadow-lg p-6 mb-8 flex flex-col sm:flex-row gap-4 items-center">
                {/* 検索入力 */}
                <div className="relative w-full">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                        <SearchIcon className="text-gray-400" size={20} />
                    </div>
                    <input
                        type="text"
                        placeholder="名前、メールアドレスで検索..."
                        value={searchTerm}
                        onChange={(e) => {
                            setSearchTerm(e.target.value);
                            setCurrentPage(1); // 検索時は1ページ目に戻る
                        }}
                        className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition"
                    />
                </div>
            </div>

            {/* ユーザー一覧テーブル */}
            <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full min-w-[800px]">
                        <thead className="bg-gray-50 border-b border-gray-200">
                            <tr>
                                {/* チェックボックス */}
                                <th className="p-4 w-12 text-center">
                                    <input
                                        type="checkbox"
                                        checked={currentUsers.length > 0 && allSelectedOnPage}
                                        onChange={handleSelectAll}
                                        className="rounded text-blue-600 border-gray-300 focus:ring-blue-500"
                                    />
                                </th>
                                {/* ソート可能なヘッダー */}
                                <HeaderCell sortKey="name" title="名前" />
                                <HeaderCell sortKey="email" title="メールアドレス" />
                                <HeaderCell sortKey="status" title="ステータス" />
                                <HeaderCell sortKey="lastLogin" title="最終ログイン" />

                                <th className="text-center py-4 px-6 font-semibold text-gray-700 w-24">
                                    アクション
                                </th>
                            </tr>
                        </thead>
                        <tbody>
                            {currentUsers.length === 0 ? (
                                <tr>
                                    <td colSpan="6" className="text-center py-10 text-gray-500">
                                        ユーザーが見つかりませんでした。
                                    </td>
                                </tr>
                            ) : (
                                currentUsers.map((user) => (
                                    <tr
                                        key={user.id}
                                        className={`border-b border-gray-100 hover:bg-gray-50 transition ${selectedUserIds.has(user.id) ? 'bg-blue-50' : ''}`}
                                    >
                                        {/* チェックボックス */}
                                        <td className="p-4 text-center">
                                            <input
                                                type="checkbox"
                                                checked={selectedUserIds.has(user.id)}
                                                onChange={() => handleSelectUser(user.id)}
                                                className="rounded text-blue-600 border-gray-300 focus:ring-blue-500"
                                            />
                                        </td>
                                        <td className="py-4 px-6 text-gray-900 font-medium flex items-center gap-3 whitespace-nowrap">
                                            <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center text-blue-600 text-sm font-bold flex-shrink-0">
                                                {user.name.charAt(0)}
                                            </div>
                                            {user.name}
                                        </td>
                                        <td className="py-4 px-6 text-sm text-gray-600 truncate">
                                            {user.email}
                                        </td>
                                        <td className="py-4 px-6">
                                            {getStatusBadge(user.status)}
                                        </td>
                                        <td className="py-4 px-6 text-sm text-gray-500 whitespace-nowrap">
                                            {user.lastLogin}
                                        </td>
                                        <td className="py-4 px-6 text-center space-x-2 flex items-center justify-center whitespace-nowrap">
                                            <button
                                                onClick={() => console.log(`ユーザー ${user.name} の編集画面へ`)}
                                                className="text-blue-600 hover:text-blue-800 font-medium text-sm p-1 rounded-lg hover:bg-blue-50 transition"
                                            >
                                                編集
                                            </button>
                                            <button
                                                onClick={() => handleDeleteUser(user.id, user.name)}
                                                className="text-red-500 hover:text-red-700 font-medium text-sm p-1 rounded-lg hover:bg-red-50 transition"
                                            >
                                                削除
                                            </button>
                                        </td>
                                    </tr>
                                ))
                            )}
                        </tbody>
                    </table>
                </div>

                {/* ページネーション */}
                <div className="p-6 flex justify-between items-center border-t border-gray-100">
                    <p className="text-sm text-gray-600">
                        {/* 表示範囲の計算 */}
                        {sortedUsers.length > 0 ? `${indexOfFirstUser + 1}〜${Math.min(indexOfLastUser, sortedUsers.length)}件目を表示 / 全${sortedUsers.length}件` : "0件表示 / 全0件"}
                    </p>
                    <div className="flex items-center space-x-2">
                        <button
                            onClick={() => paginate(currentPage - 1)}
                            disabled={currentPage === 1}
                            className="p-2 border border-gray-300 rounded-lg text-gray-500 hover:bg-gray-100 transition disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                            <ChevronLeftIcon size={16} />
                        </button>
                        <span className="text-sm font-semibold text-gray-700">
                            {totalPages > 0 ? `${currentPage} / ${totalPages}` : '0 / 0'}
                        </span>
                        <button
                            onClick={() => paginate(currentPage + 1)}
                            disabled={currentPage === totalPages || totalPages === 0}
                            className="p-2 border border-gray-300 rounded-lg text-gray-500 hover:bg-gray-100 transition disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                            <ChevronRightIcon size={16} />
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};


export default function UsersPage() {
    const [users, setUsers] = useState(initialUsers);
    const [selectedUserIds, setSelectedUserIds] = useState(new Set());
    const [searchTerm, setSearchTerm] = useState("");
    const [sortConfig, setSortConfig] = useState({ key: 'name', direction: 'asc' });
    const [currentPage, setCurrentPage] = useState(1);
    const usersPerPage = 5;

    return (
        <UsersContent
            users={users}
            setUsers={setUsers}
            selectedUserIds={selectedUserIds}
            setSelectedUserIds={setSelectedUserIds}
            sortConfig={sortConfig}
            setSortConfig={setSortConfig}
            currentPage={currentPage}
            setCurrentPage={setCurrentPage}
            searchTerm={searchTerm}
            setSearchTerm={setSearchTerm}
            usersPerPage={usersPerPage}
        />
    );
}