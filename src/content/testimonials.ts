/**
 * Client testimonials (brief 1 §10).
 *
 * Empty on purpose: the previous site published 24 invented reviews, which
 * were removed. Add a testimonial only with the client's written permission,
 * record who approved it and when, and set status to "published". Logos need
 * separate approval. Never add ratings or aggregate scores without a real,
 * verifiable source.
 */
import type { Testimonial } from "@/content/types";

export const TESTIMONIALS: Testimonial[] = [];

export function getPublishedTestimonials(): Testimonial[] {
  return TESTIMONIALS.filter((t) => t.status === "published" && t.authorization !== null);
}
