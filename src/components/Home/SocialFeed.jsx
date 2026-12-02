function SocialFeed() {
  const slots = [1, 2, 3, 4, 5, 6, 7, 8, 9];

  return (
    <section className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">
      <div className="mb-4 flex items-center gap-3">
        <span
          aria-hidden="true"
          className="flex h-9 w-9 items-center justify-center rounded-full bg-[#FF4700] text-xs font-bold text-white"
        >
          F5
        </span>
        <h2 className="text-sm font-bold text-[#111827]">@factoriaf5</h2>
      </div>

      <div className="grid grid-cols-3 gap-2">
        {slots.map((slot) => (
          <div
            key={slot}
            className="flex aspect-square items-center justify-center rounded-lg border border-gray-200 bg-gray-100 p-2 text-center text-xs text-gray-500"
          >
            Publicación {slot}
          </div>
        ))}
      </div>
    </section>
  );
}

export default SocialFeed;
