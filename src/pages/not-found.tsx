/* Any path but the island itself. */
export function NotFoundPage() {
  return (
    <main className="curtain-sky flex h-svh items-center justify-center p-8 text-center">
      <div>
        <div className="font-display text-4xl leading-none text-white">farshore</div>
        <p className="mt-4 font-sans text-[15px] font-bold text-white">
          Nothing out here.{" "}
          <a href="/" className="underline underline-offset-4 hover:opacity-70">
            Back to the island
          </a>
        </p>
      </div>
    </main>
  );
}
