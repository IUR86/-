'use client';

import React, { useState } from "react";
import { AdminHeader } from "../../../components/layout/header";
import { AdminSidebar } from "../../../components/layout/sidebar";

// --- 1. アイコンコンポーネント定義 (lucide-reactの代わり) ---

const MenuIcon = ({ className, size = 24 }) => (
    <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
        <line x1="4" y1="12" x2="20" y2="12" />
        <line x1="4" y1="6" x2="20" y2="6" />
        <line x1="4" y1="18" x2="20" y2="18" />
    </svg>
);

const HomeIcon = ({ className, size = 24 }) => (
    <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
        <path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
        <polyline points="9 22 9 12 15 12 15 22" />
    </svg>
);

const SettingsIcon = ({ className, size = 24 }) => (
    <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
        <path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.44.25a2 2 0 0 0-2 0l-.1-.06a2 2 0 0 0-1.74-.03L4.3 6.6l-.28-.31a2 2 0 0 0-2 0L1 7.23l.71.55a2 2 0 0 0-.03 2.14l.05.18a2 2 0 0 0 1.73 1.05l.25.44a2 2 0 0 0 0 2l-.25.44a2 2 0 0 0-1.73 1.05l-.05.18a2 2 0 0 0 .03 2.14l.71.55a2 2 0 0 0 2 0l.28-.31a2 2 0 0 0 1.74-.03l.1.06a2 2 0 0 0 2 0l.44-.25a2 2 0 0 1 1-1.73V22a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.44-.25a2 2 0 0 0 2 0l.1.06a2 2 0 0 0 1.74.03l.28.31a2 2 0 0 0 2 0l.71-.55a2 2 0 0 0-.03-2.14l-.05-.18a2 2 0 0 0-1.73-1.05l-.25-.44a2 2 0 0 0 0-2l.25-.44a2 2 0 0 0-1.73-1.05l-.05-.18a2 2 0 0 0-.03-2.14l-.71-.55a2 2 0 0 0-2 0l-.28.31a2 2 0 0 0-1.74-.03l-.1.06a2 2 0 0 0-2 0l-.44.25a2 2 0 0 1-1 1.73V2a2 2 0 0 0-2-2z" />
        <circle cx="12" cy="12" r="3" />
    </svg>
);

const ClockIcon = ({ className, size = 24 }) => (
    <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
        <circle cx="12" cy="12" r="10" />
        <polyline points="12 6 12 12 16 14" />
    </svg>
);

const UserPlusIcon = ({ className, size = 24 }) => (
    <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
        <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
        <circle cx="9" cy="7" r="4" />
        <line x1="19" y1="8" x2="25" y2="8" />
        <line x1="22" y1="5" x2="22" y2="11" />
    </svg>
);

const UserIcon = ({ className, size = 24 }) => (
    <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
        <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2" />
        <circle cx="12" cy="7" r="4" />
    </svg>
);

const SearchIcon = ({ className, size = 24 }) => (
    <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
        <circle cx="11" cy="11" r="8" />
        <line x1="21" y1="21" x2="16.65" y2="16.65" />
    </svg>
);

const ChevronRightIcon = ({ className, size = 24 }) => (
    <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
        <polyline points="9 18 15 12 9 6" />
    </svg>
);

const ChevronLeftIcon = ({ className, size = 24 }) => (
    <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
        <polyline points="15 18 9 12 15 6" />
    </svg>
);

const FileTextIcon = ({ className, size = 24 }) => (
    <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
        <path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7z" />
        <path d="M14 2v4a2 2 0 0 0 2 2h4" />
        <line x1="16" y1="13" x2="8" y2="13" />
        <line x1="16" y1="17" x2="8" y2="17" />
        <line x1="10" y1="9" x2="8" y2="9" />
    </svg>
);

const CalendarIcon = ({ className, size = 24 }) => (
    <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
        <rect width="18" height="18" x="3" y="4" rx="2" ry="2" />
        <line x1="16" y1="2" x2="16" y2="6" />
        <line x1="8" y1="2" x2="8" y2="6" />
        <line x1="3" y1="10" x2="21" y2="10" />
    </svg>
);

const MapPinIcon = ({ className, size = 24 }) => (
    <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
        <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0z" />
        <circle cx="12" cy="10" r="3" />
    </svg>
);

const AlertTriangleIcon = ({ className, size = 24 }) => (
    <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
        <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z" />
        <line x1="12" y1="9" x2="12" y2="13" />
        <line x1="12" y1="17" x2="12.01" y2="17" />
    </svg>
);

const ZapIcon = ({ className, size = 24 }) => (
    <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
        <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
    </svg>
);

const SmileIcon = ({ className, size = 24 }) => (
    <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
        <circle cx="12" cy="12" r="10" />
        <path d="M8 14s1.5 2 4 2 4-2 4-2" />
        <line x1="9" y1="9" x2="9.01" y2="9" />
        <line x1="15" y1="9" x2="15.01" y2="9" />
    </svg>
);

// --- アイコン定義 終了 ---

// ダミーデータ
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

// UsersContent (ユーザー一覧)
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

    const filteredUsers = users.filter(user =>
        user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        user.email.toLowerCase().includes(searchTerm.toLowerCase())
    );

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
    // 4. 選択/削除ロジック (window.confirmをconsole.logに変更)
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
        // プレビュー環境のため、window.confirmをconsole.logに置き換え
        console.log(`[確認] ユーザー「${name}」を本当に削除しますか？ (ID: ${id})`);
        // if (confirmed) { ... 
        setUsers(prevUsers => prevUsers.filter(user => user.id !== id));
        setSelectedUserIds(prevIds => {
            const newIds = new Set(prevIds);
            newIds.delete(id);
            return newIds;
        });
        console.log(`ユーザーID: ${id} を削除しました。（模擬実行）`);
    };

    // 一括削除
    const handleBulkDelete = () => {
        if (selectedUserIds.size === 0) {
            console.log("[確認] 削除するユーザーを選択してください。");
            return;
        }

        // プレビュー環境のため、window.confirmをconsole.logに置き換え
        console.log(`[確認] 選択された ${selectedUserIds.size} 名のユーザーを本当に削除しますか？`);
        // if (confirmed) { ... 
        setUsers(prevUsers => prevUsers.filter(user => !selectedUserIds.has(user.id)));
        setSelectedUserIds(new Set());
        console.log(`選択された ${selectedUserIds.size} 名のユーザーを一括削除しました。（模擬実行）`);
    };

    // ----------------------------------------------------
    // 5. CSVエクスポートロジック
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
                    {/* CSV出力ボタン */}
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

            {/* 統計情報 */}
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

            {/* 検索バー */}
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


// ----------------------------------------------------
// 新規コンポーネント: 勤務規則設定 (働き方対応)
// ----------------------------------------------------
const WorkPolicySettings = () => {
    const [useGeoFencing, setUseGeoFencing] = useState(true);
    const [officeRadius, setOfficeRadius] = useState("500");
    const [autoRest, setAutoRest] = useState(true);
    const [restMinutes, setRestMinutes] = useState("45");

    const handleSave = () => {
        // window.alertの代わりにconsole.logで代替
        console.log(`[保存] 勤務規則設定を保存しました。
- GeoFencing利用: ${useGeoFencing ? "ON" : "OFF"} (半径: ${officeRadius}m)
- 自動休憩適用: ${autoRest ? "ON" : "OFF"} (付与時間: ${restMinutes}分)
`);
    };

    return (
        <div className="space-y-8 p-6">
            <h3 className="text-2xl font-bold text-gray-800 border-b pb-3 flex items-center gap-2">
                <MapPinIcon className="text-green-600" size={24} />
                勤務規則設定（働き方の多様性）
            </h3>

            {/* 1. リモートワーク打刻管理 (GeoFencing) */}
            <div className="bg-white p-6 rounded-xl shadow-md border border-green-100">
                <div className="flex justify-between items-center mb-4">
                    <h4 className="text-lg font-semibold text-gray-700">リモート・オフィス勤務打刻管理</h4>
                    <label className="relative inline-flex items-center cursor-pointer">
                        <input type="checkbox" checked={useGeoFencing} onChange={(e) => setUseGeoFencing(e.target.checked)} className="sr-only peer" />
                        <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-green-300 dark:peer-focus:ring-green-800 rounded-full peer dark:bg-gray-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-gray-600 peer-checked:bg-green-600"></div>
                        <span className="ml-3 text-sm font-medium text-gray-900">{useGeoFencing ? "GeoFencing ON" : "GeoFencing OFF"}</span>
                    </label>
                </div>

                <p className="text-sm text-gray-500 mb-4">
                    GPS情報やIPアドレスを利用して、従業員の打刻時の勤務場所を記録・検証します。
                </p>

                {useGeoFencing && (
                    <div>
                        <label htmlFor="officeRadius" className="block text-sm font-medium text-gray-700 mb-1">
                            オフィスとみなす打刻可能範囲 (半径: メートル)
                        </label>
                        <select
                            id="officeRadius"
                            value={officeRadius}
                            onChange={(e) => setOfficeRadius(e.target.value)}
                            className="w-full sm:w-1/2 p-3 border border-gray-300 rounded-xl bg-white focus:ring-green-500 focus:border-green-500 transition shadow-sm"
                        >
                            <option value="100">100m (厳格)</option>
                            <option value="300">300m (標準)</option>
                            <option value="500">500m (広域)</option>
                            <option value="1000">1,000m (地域)</option>
                        </select>
                    </div>
                )}
            </div>

            {/* 2. 自動休憩設定 */}
            <div className="bg-white p-6 rounded-xl shadow-md border border-green-100">
                <div className="flex justify-between items-center mb-4">
                    <h4 className="text-lg font-semibold text-gray-700">自動休憩取得機能</h4>
                    <label className="relative inline-flex items-center cursor-pointer">
                        <input type="checkbox" checked={autoRest} onChange={(e) => setAutoRest(e.target.checked)} className="sr-only peer" />
                        <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-green-300 dark:peer-focus:ring-green-800 rounded-full peer dark:bg-gray-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-gray-600 peer-checked:bg-green-600"></div>
                        <span className="ml-3 text-sm font-medium text-gray-900">{autoRest ? "ON" : "OFF"}</span>
                    </label>
                </div>

                <p className="text-sm text-gray-500 mb-4">
                    労働時間が法定の時間を超えた場合、自動で休憩時間を計上し、休憩の取り忘れによる法令違反を防ぎます。（例：6時間超で45分、8時間超で60分）
                </p>

                {autoRest && (
                    <div>
                        <label htmlFor="restMinutes" className="block text-sm font-medium text-gray-700 mb-1">
                            8時間超労働時に自動付与する休憩時間 (分)
                        </label>
                        <select
                            id="restMinutes"
                            value={restMinutes}
                            onChange={(e) => setRestMinutes(e.target.value)}
                            className="w-full sm:w-1/2 p-3 border border-gray-300 rounded-xl bg-white focus:ring-green-500 focus:border-green-500 transition shadow-sm"
                        >
                            <option value="45">45分 (法定最低)</option>
                            <option value="60">60分 (法定最低)</option>
                            <option value="90">90分</option>
                        </select>
                    </div>
                )}
            </div>

            {/* 保存ボタン */}
            <div className="flex justify-end">
                <button
                    onClick={handleSave}
                    className="bg-green-600 hover:bg-green-700 text-white font-medium py-3 px-8 rounded-xl shadow-lg transition transform hover:scale-105 text-lg"
                >
                    勤務規則を保存
                </button>
            </div>
        </div>
    );
};


// ----------------------------------------------------
// 新規コンポーネント: コンプライアンス・アラート設定
// ----------------------------------------------------
const ComplianceAlertSettings = () => {
    const [overtimeThreshold, setOvertimeThreshold] = useState("45");
    const [overtimeAlertLevel, setOvertimeAlertLevel] = useState("70");
    const [usePCLogCheck, setUsePCLogCheck] = useState(true);
    const [pcLogTolerance, setPcLogTolerance] = useState("30");

    const handleSave = () => {
        // window.alertの代わりにconsole.logで代替
        console.log(`[保存] コンプライアンス・アラート設定を保存しました。
- 時間外労働上限: ${overtimeThreshold} 時間/月
- アラート発動基準: 上限の ${overtimeAlertLevel} %
- PCログ照合: ${usePCLogCheck ? "ON" : "OFF"} (許容差: ${pcLogTolerance}分)
`);
    };

    return (
        <div className="space-y-8 p-6">
            <h3 className="text-2xl font-bold text-gray-800 border-b pb-3 flex items-center gap-2">
                <AlertTriangleIcon className="text-red-600" size={24} />
                コンプライアンスとリスク管理の強化
            </h3>

            {/* 1. 36協定・時間外労働アラート */}
            <div className="bg-white p-6 rounded-xl shadow-md border border-red-100">
                <h4 className="text-lg font-semibold text-gray-700 mb-4">時間外労働の上限規制アラート</h4>
                <p className="text-sm text-gray-500 mb-4">
                    労働基準法および36協定に基づき、月間の時間外労働が規定値に近づいた際に、本人と上長に自動で警告を発します。
                </p>

                <div className="space-y-4">
                    <div>
                        <label htmlFor="overtimeThreshold" className="block text-sm font-medium text-gray-700 mb-1">
                            月間の時間外労働上限 (時間)
                        </label>
                        <select
                            id="overtimeThreshold"
                            value={overtimeThreshold}
                            onChange={(e) => setOvertimeThreshold(e.target.value)}
                            className="w-full sm:w-1/2 p-3 border border-gray-300 rounded-xl bg-white focus:ring-red-500 focus:border-red-500 transition shadow-sm"
                        >
                            <option value="45">45時間 (原則)</option>
                            <option value="60">60時間 (特別条項)</option>
                            <option value="80">80時間 (過労死ライン目安)</option>
                        </select>
                    </div>

                    <div>
                        <label htmlFor="overtimeAlertLevel" className="block text-sm font-medium text-gray-700 mb-1">
                            アラート発動基準 (上限に対する割合 %)
                        </label>
                        <select
                            id="overtimeAlertLevel"
                            value={overtimeAlertLevel}
                            onChange={(e) => setOvertimeAlertLevel(e.target.value)}
                            className="w-full sm:w-1/2 p-3 border border-gray-300 rounded-xl bg-white focus:ring-red-500 focus:border-red-500 transition shadow-sm"
                        >
                            <option value="50">50%</option>
                            <option value="70">70%</option>
                            <option value="80">80%</option>
                            <option value="90">90% (緊急)</option>
                        </select>
                    </div>
                </div>
            </div>

            {/* 2. 打刻情報とPCログオン/ログオフの照合 */}
            <div className="bg-white p-6 rounded-xl shadow-md border border-red-100">
                <div className="flex justify-between items-center mb-4">
                    <h4 className="text-lg font-semibold text-gray-700">PCログとの乖離チェック</h4>
                    <label className="relative inline-flex items-center cursor-pointer">
                        <input type="checkbox" checked={usePCLogCheck} onChange={(e) => setUsePCLogCheck(e.target.checked)} className="sr-only peer" />
                        <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-red-300 dark:peer-focus:ring-red-800 rounded-full peer dark:bg-gray-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-gray-600 peer-checked:bg-red-600"></div>
                        <span className="ml-3 text-sm font-medium text-gray-900">{usePCLogCheck ? "ON" : "OFF"}</span>
                    </label>
                </div>

                <p className="text-sm text-gray-500 mb-4">
                    勤怠打刻とPCのログオン/ログオフ時刻に大きな乖離がある場合、サービス残業の可能性として上長に通知します。（PCログ連携機能が必要です）
                </p>

                {usePCLogCheck && (
                    <div>
                        <label htmlFor="pcLogTolerance" className="block text-sm font-medium text-gray-700 mb-1">
                            打刻時刻とPCログの許容差 (分)
                        </label>
                        <select
                            id="pcLogTolerance"
                            value={pcLogTolerance}
                            onChange={(e) => setPcLogTolerance(e.target.value)}
                            className="w-full sm:w-1/2 p-3 border border-gray-300 rounded-xl bg-white focus:ring-red-500 focus:border-red-500 transition shadow-sm"
                        >
                            <option value="15">15分 (厳格)</option>
                            <option value="30">30分 (標準)</option>
                            <option value="60">60分 (緩やか)</option>
                        </select>
                    </div>
                )}
            </div>

            {/* 保存ボタン */}
            <div className="flex justify-end">
                <button
                    onClick={handleSave}
                    className="bg-red-600 hover:bg-red-700 text-white font-medium py-3 px-8 rounded-xl shadow-lg transition transform hover:scale-105 text-lg"
                >
                    アラート設定を保存
                </button>
            </div>
        </div>
    );
};


// ----------------------------------------------------
// 新規コンポーネント: エンゲージメント設定
// ----------------------------------------------------
const EngagementSettings = () => {
    const [useWeeklyReport, setUseWeeklyReport] = useState(true);
    const [useVacationAlert, setUseVacationAlert] = useState(true);
    const [vacationAlertDays, setVacationAlertDays] = useState("5");

    const handleSave = () => {
        // window.alertの代わりにconsole.logで代替
        console.log(`[保存] エンゲージメント設定を保存しました。
- 週次勤務レポート: ${useWeeklyReport ? "ON" : "OFF"}
- 有給消化促進アラート: ${useVacationAlert ? "ON" : "OFF"} (残日数 ${vacationAlertDays} 日で通知)
`);
    };

    return (
        <div className="space-y-8 p-6">
            <h3 className="text-2xl font-bold text-gray-800 border-b pb-3 flex items-center gap-2">
                <SmileIcon className="text-yellow-600" size={24} />
                エンゲージメントと振り返り設定
            </h3>

            {/* 1. 週次/月次勤務レポート */}
            <div className="bg-white p-6 rounded-xl shadow-md border border-yellow-100">
                <div className="flex justify-between items-center mb-4">
                    <h4 className="text-lg font-semibold text-gray-700">週次勤務レポート（従業員マイページ）</h4>
                    <label className="relative inline-flex items-center cursor-pointer">
                        <input type="checkbox" checked={useWeeklyReport} onChange={(e) => setUseWeeklyReport(e.target.checked)} className="sr-only peer" />
                        <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-yellow-300 dark:peer-focus:ring-yellow-800 rounded-full peer dark:bg-gray-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-gray-600 peer-checked:bg-yellow-600"></div>
                        <span className="ml-3 text-sm font-medium text-gray-900">{useWeeklyReport ? "ON" : "OFF"}</span>
                    </label>
                </div>
                <p className="text-sm text-gray-500">
                    従業員自身が自分の残業時間、有給消化率などをグラフで自動生成し、自己管理を促します。 [Image of employee performance dashboard]
                </p>
            </div>

            {/* 2. 有給消化促進アラート */}
            <div className="bg-white p-6 rounded-xl shadow-md border border-yellow-100">
                <div className="flex justify-between items-center mb-4">
                    <h4 className="text-lg font-semibold text-gray-700">有給消化促進アラート（年5日取得義務対応）</h4>
                    <label className="relative inline-flex items-center cursor-pointer">
                        <input type="checkbox" checked={useVacationAlert} onChange={(e) => setUseVacationAlert(e.target.checked)} className="sr-only peer" />
                        <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-yellow-300 dark:peer-focus:ring-yellow-800 rounded-full peer dark:bg-gray-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-gray-600 peer-checked:bg-yellow-600"></div>
                        <span className="ml-3 text-sm font-medium text-gray-900">{useVacationAlert ? "ON" : "OFF"}</span>
                    </label>
                </div>
                <p className="text-sm text-gray-500 mb-4">
                    年5日取得義務に向け、残日数が特定の値を下回った際に本人と上長に通知し、計画的な取得を促します。
                </p>

                {useVacationAlert && (
                    <div>
                        <label htmlFor="vacationAlertDays" className="block text-sm font-medium text-gray-700 mb-1">
                            有給休暇の残日数がこの値を下回ったらアラート (日)
                        </label>
                        <select
                            id="vacationAlertDays"
                            value={vacationAlertDays}
                            onChange={(e) => setVacationAlertDays(e.target.value)}
                            className="w-full sm:w-1/2 p-3 border border-gray-300 rounded-xl bg-white focus:ring-yellow-500 focus:border-yellow-500 transition shadow-sm"
                        >
                            <option value="3">3日</option>
                            <option value="5">5日 (法定最低ライン)</option>
                            <option value="10">10日</option>
                        </select>
                    </div>
                )}
            </div>

            {/* 3. 勤務時間に対する簡易アンケート */}
            <div className="bg-white p-6 rounded-xl shadow-md border border-yellow-100">
                <div className="flex justify-between items-center mb-4">
                    <h4 className="text-lg font-semibold text-gray-700">退勤時 簡易アンケート（負荷度チェック）</h4>
                    <label className="relative inline-flex items-center cursor-pointer">
                        <input type="checkbox" defaultChecked={true} className="sr-only peer" />
                        <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-yellow-300 dark:peer-focus:ring-yellow-800 rounded-full peer dark:bg-gray-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-gray-600 peer-checked:bg-yellow-600"></div>
                        <span className="ml-3 text-sm font-medium text-gray-900">ON</span>
                    </label>
                </div>
                <p className="text-sm text-gray-500">
                    退勤打刻時に「今日の業務の負荷は？（5段階）」などの簡易質問を表示し、従業員のメンタルヘルスや負荷状況の初期兆候をデータとして収集します。
                </p>
            </div>

            {/* 保存ボタン */}
            <div className="flex justify-end">
                <button
                    onClick={handleSave}
                    className="bg-yellow-600 hover:bg-yellow-700 text-white font-medium py-3 px-8 rounded-xl shadow-lg transition transform hover:scale-105 text-lg"
                >
                    エンゲージメント設定を保存
                </button>
            </div>
        </div>
    );
};


// ----------------------------------------------------
// 更新: SettingsContent (タブ切り替え機能を追加)
// ----------------------------------------------------
const SettingsContent = () => {
    // 初期ビューは「勤務規則・多様性」に設定（お客様の要望に合わせる）
    const [activeTab, setActiveTab] = useState('work_policy');

    const tabs = [
        { id: 'account', name: '一般・アカウント', icon: UserIcon, component: () => <AccountAndDataRetentionSettings /> },
        { id: 'work_policy', name: '勤務規則・多様性', icon: MapPinIcon, component: WorkPolicySettings },
        { id: 'compliance', name: 'コンプライアンス', icon: AlertTriangleIcon, component: ComplianceAlertSettings },
        { id: 'engagement', name: 'エンゲージメント', icon: SmileIcon, component: EngagementSettings },
    ];

    const ActiveComponent = tabs.find(t => t.id === activeTab)?.component || AccountAndDataRetentionSettings;

    return (
        <div className="max-w-7xl mx-auto px-4 py-8">
            <h2 className="text-3xl font-bold text-gray-900 flex items-center gap-2 mb-8">
                <SettingsIcon className="text-blue-600" size={30} />
                システム設定
            </h2>

            {/* タブナビゲーション */}
            <div className="border-b border-gray-200 mb-6">
                <nav className="-mb-px flex space-x-8 overflow-x-auto" aria-label="Tabs">
                    {tabs.map((tab) => (
                        <button
                            key={tab.id}
                            onClick={() => setActiveTab(tab.id)}
                            className={`flex items-center gap-2 py-4 px-1 text-sm font-medium border-b-2 transition duration-200 whitespace-nowrap
                                ${activeTab === tab.id
                                    ? 'border-blue-600 text-blue-600'
                                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                                }`}
                        >
                            <tab.icon size={20} />
                            {tab.name}
                        </button>
                    ))}
                </nav>
            </div>

            {/* アクティブな設定コンポーネントをレンダリング */}
            <div>
                <ActiveComponent />
            </div>
        </div>
    );
};

// ----------------------------------------------------
// 既存の一般設定と保持期間設定を統合したコンポーネント
// ----------------------------------------------------
const AccountAndDataRetentionSettings = () => {
    // アカウント情報ステート
    const [name, setName] = useState("管理者 太郎");
    const [email, setEmail] = useState("admin@system.com");

    // データ保持期間ステート (単位: ヶ月) - 以前の保持期間設定
    const [attendanceRetention, setAttendanceRetention] = useState("36");
    const [logRetention, setLogRetention] = useState("12");
    const [inactiveDataRetention, setInactiveDataRetention] = useState("60");

    const handleSave = () => {
        // window.alertの代わりにconsole.logで代替
        console.log(`[保存] 一般設定とデータ保持期間設定を保存しました。
- 管理者名: ${name}
- 勤怠履歴保持期間: ${attendanceRetention} ヶ月
- 操作ログ保持期間: ${logRetention} ヶ月
- 退職者データ保持期間: ${inactiveDataRetention} ヶ月
`);
    };

    const RetentionSelect = ({ label, value, onChange, description, options }) => (
        <div className="border-b border-gray-100 pb-4">
            <label htmlFor={label} className="block text-base font-medium text-gray-800 mb-1">
                {label}
            </label>
            <p className="text-sm text-gray-500 mb-3">{description}</p>
            <select
                id={label}
                value={value}
                onChange={(e) => onChange(e.target.value)}
                className="w-full sm:w-1/2 p-3 border border-gray-300 rounded-xl bg-white focus:ring-blue-500 focus:border-blue-500 transition shadow-sm"
            >
                {options.map(opt => (
                    <option key={opt.value} value={opt.value}>
                        {opt.label}
                    </option>
                ))}
            </select>
        </div>
    );

    const retentionOptions = [
        { value: "6", label: "6ヶ月" },
        { value: "12", label: "12ヶ月 (1年)" },
        { value: "24", label: "24ヶ月 (2年)" },
        { value: "36", label: "36ヶ月 (3年)" },
        { value: "60", label: "60ヶ月 (5年)" },
        { value: "120", label: "120ヶ月 (10年)" },
    ];


    return (
        <div className="space-y-8 p-6">

            {/* 1. アカウント情報 */}
            <div className="bg-white rounded-2xl shadow-xl p-6">
                <h3 className="text-xl font-semibold border-b pb-3 mb-4 text-gray-700 flex items-center gap-2">
                    <UserIcon size={22} className="text-gray-500" />
                    管理者アカウント情報
                </h3>
                <div className="space-y-4">
                    <div>
                        <label htmlFor="adminName" className="block text-sm font-medium text-gray-700 mb-1">
                            管理者名
                        </label>
                        <input
                            type="text"
                            id="adminName"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            className="w-full p-3 border border-gray-300 rounded-xl focus:ring-blue-500 focus:border-blue-500 transition"
                        />
                    </div>
                    <div>
                        <label htmlFor="adminEmail" className="block text-sm font-medium text-gray-700 mb-1">
                            メールアドレス
                        </label>
                        <input
                            type="email"
                            id="adminEmail"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            readOnly
                            className="w-full p-3 border border-gray-300 rounded-xl bg-gray-50 cursor-not-allowed text-gray-600"
                        />
                    </div>
                    <div>
                        <button className="w-full text-left bg-blue-50 hover:bg-blue-100 text-blue-700 font-medium py-3 px-4 rounded-xl transition">
                            パスワードを変更
                        </button>
                    </div>
                </div>
            </div>

            {/* 2. データ保持期間設定 */}
            <div className="bg-white rounded-2xl shadow-xl p-6">
                <h3 className="text-xl font-semibold border-b pb-3 mb-4 text-gray-700 flex items-center gap-2">
                    <CalendarIcon size={22} className="text-gray-500" />
                    データ保持期間設定
                </h3>

                <div className="space-y-6 pt-2">
                    <RetentionSelect
                        label="勤怠履歴データ"
                        value={attendanceRetention}
                        onChange={setAttendanceRetention}
                        description="従業員の打刻記録や申請履歴の保存期間を設定します。"
                        options={retentionOptions}
                    />
                    <RetentionSelect
                        label="システム操作ログ"
                        value={logRetention}
                        onChange={setLogRetention}
                        description="管理者や従業員が行った操作のログ（アクセス履歴、変更履歴など）の保存期間を設定します。"
                        options={retentionOptions.filter(o => o.value <= 36)}
                    />
                    <RetentionSelect
                        label="退職者データ（ユーザー情報）"
                        value={inactiveDataRetention}
                        onChange={setInactiveDataRetention}
                        description="退職済みの従業員の基本情報の保存期間を設定します。法令遵守のため長めの設定を推奨します。"
                        options={retentionOptions.filter(o => o.value >= 36)}
                    />
                </div>
            </div>


            {/* 保存ボタン */}
            <div className="flex justify-end pt-4">
                <button
                    onClick={handleSave}
                    className="bg-blue-600 hover:bg-blue-700 text-white font-medium py-3 px-8 rounded-xl shadow-lg transition transform hover:scale-105 text-lg"
                >
                    設定を保存
                </button>
            </div>
        </div>
    );
};


// --- 3. メインコンポーネント (状態の保持とビュー切り替え) ---
export default function UsersPage() {
    // UI状態
    const [isSidebarOpen, setIsSidebarOpen] = useState(true);
    // メインコンテンツのビューを管理する新しい状態
    const [currentView, setCurrentView] = useState('settings'); // 初期ビューは「設定」に変更

    // データ状態 (ユーザー一覧で使用)
    const [users, setUsers] = useState(initialUsers);
    const [selectedUserIds, setSelectedUserIds] = useState(new Set());
    const [searchTerm, setSearchTerm] = useState("");

    // テーブル表示状態 (ユーザー一覧で使用)
    const [sortConfig, setSortConfig] = useState({ key: 'name', direction: 'asc' });
    const [currentPage, setCurrentPage] = useState(1);
    const usersPerPage = 5; // 1ページあたりの表示数

    // サイドバーの幅を計算
    const sidebarWidth = isSidebarOpen ? '256px' : '80px';

    // 現在のビューに応じてコンテンツをレンダリング
    const renderContent = () => {
        switch (currentView) {
            case 'users':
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
            case 'settings':
                return <SettingsContent />;
            case 'dashboard':
            case 'history':
                return (
                    <div className="p-8 text-center pt-24 min-h-[calc(100vh-64px)] flex flex-col justify-center items-center">
                        <h2 className="text-4xl font-bold text-gray-400">
                            「{currentView === 'dashboard' ? 'ダッシュボード' : '勤怠履歴'}」
                        </h2>
                        <p className="text-xl text-gray-500 mt-4">この画面は現在開発中です。</p>
                        <div className="mt-8">
                            <button
                                onClick={() => setCurrentView('settings')}
                                className="bg-blue-600 hover:bg-blue-700 text-white font-medium py-2.5 px-6 rounded-xl shadow-md transition transform hover:scale-[1.02]"
                            >
                                設定画面へ戻る
                            </button>
                        </div>
                    </div>
                );
            default:
                return null;
        }
    };

    return (
        <>
            {renderContent()}
        </>
    );
}