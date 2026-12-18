import { notFound } from "next/navigation";

/** Sends unknown URLs to this section's not-found page, so it renders inside the right layout. */
export default function Missing() {
  notFound();
}
