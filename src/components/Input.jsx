export default function Input({ lable, type = "text", id, ...props }) {
  return (
    <div className="mb-4">
      <label htmlFor={id} className="block text-sm font-medium mb-1">
        {lable}
      </label>
      <input
        {...props}
        type={type}
        id={id}
        name={id}
        className="w-full p-2 border bg-stone-500 border-gray-100 focus:outline-pink-300 rounded"
      />
    </div>
  );
}
