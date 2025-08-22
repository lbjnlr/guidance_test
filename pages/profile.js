import { useSession, signOut } from 'next-auth/react';
import { useRouter } from 'next/router';

export default function Profile() {
  const { data: session, status } = useSession();
  const router = useRouter();

  if (status === 'loading') {
    return <div>Loading...</div>;
  }

  if (!session) {
    router.push('/login');
    return null;
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <div className="max-w-md w-full space-y-8 p-8 bg-white rounded-lg shadow-md">
        <h2 className="text-2xl font-bold text-center">Profile</h2>
        <div className="space-y-4">
          {/* <div>
            <p className="text-sm font-medium text-gray-700">Name:</p>
            <p className="text-lg">{session.user.name}</p>
          </div> */}
          <div>
            <p className="text-sm font-medium text-gray-700">Email:</p>
            <p className="text-lg">{session.user.email}</p>
          </div>
        </div>
        <button
          onClick={() => signOut()}
          className="w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-red-600 hover:bg-red-700"
        >
          Sign out
        </button>
      </div>
    </div>
  );
}