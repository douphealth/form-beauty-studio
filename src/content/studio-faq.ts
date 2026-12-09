import { PRO_PRICE_DISPLAY } from "@/lib/pro";

export const HOME_FAQS = [
  {
    question: "Is ImageAlchemy free?",
    answer: `The compression studio is free to use without an account. The website image audit is a separate Pro feature, a ${PRO_PRICE_DISPLAY} one-time purchase.`,
  },
  {
    question: "Where are my files processed?",
    answer:
      "Your browser decodes and encodes the files on your device. The compressor does not upload the images you select.",
  },
  {
    question: "Which image format should I choose?",
    answer:
      "Start with WebP for a website photo, JPEG for an email attachment, or PNG for a screenshot with fine text. Try AVIF alongside WebP and compare the resulting size and detail.",
  },
  {
    question: "How many images can I compress?",
    answer:
      "Add up to 200 images per batch and up to 50 MB per image. Large images need more working memory, so smaller batches can help on a phone.",
  },
  {
    question: "Will compression change the quality?",
    answer:
      "JPEG, lossy WebP and AVIF can change fine detail. Inspect the output at the size readers will see. PNG keeps the encoded pixels lossless, although resizing still changes the image dimensions.",
  },
];
