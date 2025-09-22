import Link from "next/link";
export default function NotFound() {
  return (
    <div className="bg-primary min-h-screen flex flex-col items-center justify-center">
      <div className="flex flex-col items-center gap-6">
        <span className="tag">404</span>
        <h1 className="heading">Page Not Found</h1>
        <p className="sub-heading mb-6">Sorry, the page you are looking for does not exist or has been moved.</p>
        <button
          className="border-[5px] border-black rounded-[80px] text-[24px] px-5 py-5 bg-white max-w-xs text-center font-semibold"
        >
          <Link href='/'>
             Go back to Homepage
          </Link>
          
        </button>
      </div>
    </div>
  );
}

