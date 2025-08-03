// app/logout/page.tsx
'use client';

import { useEffect } from 'react';
import Cookies from 'js-cookie';
import { useRouter } from 'next/navigation';

export default function SignOut() {
    const router = useRouter();

    useEffect(() => {
        Cookies.remove('token'); // hapus token
        router.push('/sign-in'); // redirect ke halaman login
    }, [router]);

    return <p className="text-center mt-10">Logging out...</p>;
}