export default function ChatHeader() {
  return (
    <header className="border-b border-gray-200 bg-white sticky top-0 z-10">
      <div className="max-w-3xl mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-xl font-semibold text-gray-800">AI Chat</h1>
            <p className="text-sm text-gray-500">Powered thanks Spaghetti Prompt</p>
          </div>
        </div>
      </div>
    </header>
  );
}
