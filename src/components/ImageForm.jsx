import Input from "./Input";

export default function ImageForm({ isPending, onGenerate, onError }) {
  const prompt = "Generate an image of car in a race.";
  function handleImageData(event) {
    event.preventDefault();
    const fd = new FormData(event.target);
    const formData = Object.fromEntries(fd.entries());
    const errors = [];
    if (formData.prompt.trim() === "") {
      errors.push("Prompt is required");
    }
    if (errors.length > 0) {
      onError(errors);
    } else {
      onGenerate(formData);
      event.target.reset();
    }
  }
  return (
    <form onSubmit={handleImageData} className="space-y-4">
      <h2 className="text-2xl font-bold">Generate Image</h2>
      <div className="text-stone-200">
        <textarea
          id={"prompt"}
          name={"prompt"}
          className="w-full h-32 bg-stone-600 rounded-md p-2 outline-pink-400"
          placeholder={prompt}
        />
        <button
          disabled={isPending}
          type="submit"
          className="w-full bg-purple-500 text-white py-2 rounded hover:bg-purple-700"
        >
          {isPending ? "Generating..." : "Generate"}
        </button>
      </div>
    </form>
  );
}
