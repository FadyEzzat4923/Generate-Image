import logo from "../assets/logo.jpg";

export default function Image({ data, isPending }) {
  function handleImageError(event) {
    event.target.src = logo;
  }

  function handleInstallImage() {
    if (!data?.image) return;

    const link = document.createElement("a");
    link.href = data.image;
    link.download = "generated-image.png";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  }

  return (
    <div
      data-status={isPending ? "Generating..." : "AI Generating Image"}
      className={
        "view-generated-image my-5 rounded-2xl overflow-clip relative " +
        (data
          ? ""
          : "before:w-full before:h-full before:absolute before:top-0 before:bg-stone-950/35 after:absolute after:top-1/2 after:left-1/2 after:transform after:-translate-x-1/2 after:-translate-y-1/2 after:text-2xl after:text-center after:font-bold after:content-[attr(data-status)]") +
        (isPending ? " animate-pulse" : "")
      }
    >
      <img
        className="image w-full"
        src={data?.image || logo}
        alt="Generated Image"
        onError={handleImageError}
      />
      {data?.image && (
        <button
          className="absolute bottom-2 right-2 bg-stone-900/50 hover:bg-stone-900 px-4 py-2 rounded-xl shadow-md"
          onClick={handleInstallImage}
        >
          Download
        </button>
      )}
    </div>
  );
}
