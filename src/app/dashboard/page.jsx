export const dynamic = "force-dynamic";

export default function page() {
  return (
    <div className="h-screen w-full flex items-center justify-center">
      <div className="text-center p-8">
        <h1 className="text-4xl font-extrabold text-gray-900 mb-4">
          Dashboard
        </h1>
        <p className="text-lg text-gray-600">
          This is a demo of a React authentication flow using a custom hook.
        </p>
      </div>
    </div>
  );
}
