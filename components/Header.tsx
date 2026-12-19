export default function Header() {
  return (
    <header className="mb-8 w-full">
      <div className="relative overflow-hidden before:absolute before:top-0 before:start-1/2 before:bg-[url('https://preline.co/assets/svg/examples/polygon-bg-element.svg')] before:bg-no-repeat before:bg-top before:bg-cover before:size-full before:-z-[1] before:transform before:-translate-x-1/2">
        <div className="mx-auto max-w-[85rem] px-4 pb-10 pt-24 sm:px-6 lg:px-8">
          <h1 className="mx-auto mt-5 max-w-2xl text-center text-4xl font-bold text-gray-800 md:text-6xl lg:text-7xl">
            Hey , I&apos;m <span className="gradient-text">Ullas</span>
          </h1>
          <p className="mx-auto mt-5 max-w-3xl py-4 text-center font-Poppins text-lg text-gray-600">
            I make cool websites, apps and games okay.
          </p>
          <div className="mt-8 flex justify-center gap-3">
            <a
              href="/cv.pdf"
              download
              className="inline-flex items-center justify-center gap-x-3 rounded-md border border-transparent bg-gradient-to-tl from-blue-600 to-violet-600 px-4 py-3 text-center text-sm font-medium text-white hover:from-violet-600 hover:to-blue-600 focus:from-violet-600 focus:to-blue-600"
            >
              Download CV
              <svg
                aria-hidden="true"
                className="size-4 shrink-0"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="m9 18 6-6-6-6" />
              </svg>
            </a>
            <a
              href="https://github.com/ullaslgd"
              className="inline-flex items-center rounded-lg border border-gray-200 bg-white p-2 ps-3 font-mono text-sm text-gray-800 shadow-sm hover:bg-gray-50 focus:bg-gray-50"
            >
              git hub
            </a>
          </div>
        </div>
      </div>
    </header>
  );
}
