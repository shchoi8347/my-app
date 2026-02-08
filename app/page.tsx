export default function Home() {
  return (
    <main className="flex items-center justify-center min-h-screen">
      <div className="text-center">
        <h1 className="text-4xl font-bold mb-4">Welcome to My App</h1>
        <p className="text-gray-600 mb-8">User Profile Management System</p>
        <div className="space-x-4">
          <a
            href="/login"
            className="inline-block px-6 py-2 bg-blue-500 text-white rounded hover:bg-blue-600"
          >
            로그인
          </a>
          <a
            href="/signup"
            className="inline-block px-6 py-2 bg-gray-500 text-white rounded hover:bg-gray-600"
          >
            회원가입
          </a>
        </div>
      </div>
    </main>
  );
}
