import ImageForm from "./ImageForm";
import { useMutation } from "@tanstack/react-query";
import { generateImage } from "../util/apis";
import Image from "./Image";
import { useState } from "react";
import Modal from "./Modal";

export default function GenerateImage({ auth }) {
  const [showError, setShowError] = useState(false);
  const [showGenerateImageError, setShowGenerateImageError] = useState(false);
  const [error, setError] = useState("");

  const { mutate, data, isPending } = useMutation({
    mutationFn: generateImage,
    onError: (error) => {
      setError(error.message);
      setShowError(true);
    },
    
  });

  function handleCloseModal() {
    setShowError(false);
    setShowGenerateImageError(false);
    setError("");
  }

  function handleGenerateImageErrors(errors) {
    setError(errors);
    setShowGenerateImageError(true);
  }

  function handleGenerateImage(data) {
    const newImageData = {
      prompt: data.prompt,
      // option: {
      //   aspectRatio: data.aspectRatio,
      //   quality: data.quality,
      //   format: data.format,
      // },
    };
    mutate({ token: auth.token, data: newImageData });
  }
  return (
    <>
      {showError && (
        <Modal onClose={handleCloseModal}>
          <h1 className="text-2xl font-bold">Generate Image Errors</h1>
          <div className="errors">
            <p className="text-red-500">{error}</p>
          </div>
        </Modal>
      )}
      {showGenerateImageError && (
        <Modal onClose={handleCloseModal}>
          <h1 className="text-2xl font-bold">Generate Image Errors</h1>
          <div className="errors">
            {error.map((err) => {
              return (
                <p key={err} className="text-red-500">
                  {err}
                </p>
              );
            })}
          </div>
        </Modal>
      )}
      <div className="mx-5 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-5 items-center">
        <ImageForm
          onError={handleGenerateImageErrors}
          onGenerate={handleGenerateImage}
          isPending={isPending}
        />
        <Image data={data} isPending={isPending} />
      </div>
    </>
  );
}
