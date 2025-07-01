export default function Landing() {
    return (
        <div className="flex items-center justify-center h-screen bg-gray-100 dark:bg-[#0d0d0d]">
            <div className="flex flex-col items-center">
                <svg
                    className="animate-spin h-12 w-12 text-emerald-500 mb-4"
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                >
                    <circle
                        className="opacity-25"
                        cx="12"
                        cy="12"
                        r="10"
                        stroke="currentColor"
                        strokeWidth="4"
                    ></circle>
                    <path
                        className="opacity-75"
                        fill="currentColor"
                        d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
                    ></path>
                </svg>
                <p className="text-zinc-700 dark:text-zinc-300 text-lg font-medium animate-pulse">
                    Loading content, please wait...
                </p>
            </div>
        </div>
    );
}
