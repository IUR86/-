"use client";

import { LoginInputLabel, PasswordInputLabel } from "../../../components/form/label";
import LoginHeader from "../../../components/sections/auth";
import { GoogleButton, LineButton, LoginButton } from "../../../components/ui/button";

export default function LoginPage() {
    return (
        <>
            <LoginHeader />
            <div className="p-8">
                <form className="space-y-6">
                    <LoginInputLabel />
                    <PasswordInputLabel />
                    <LoginButton />
                </form>
                <div className="mt-8 pt-6 border-t border-gray-100">
                    <div className="grid grid-cols-2 gap-4">
                        <GoogleButton />
                        <LineButton />
                    </div>
                </div>
            </div>
        </>
    );
}