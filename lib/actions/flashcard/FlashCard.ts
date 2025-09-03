
"use server";

import { prisma } from "@/lib/prisma";
import { redirect } from "next/navigation";

type FormShape = {
  type: "text" | "spelling";
  front: string;
  back: string;
};

export async function createFlashcard(
  classId: string,
  lessonId: string,
  _: any,
  formData: FormData
) {
  const payload: FormShape = {
    type: (formData.get("type") as "text" | "spelling") ?? "text",
    front: (formData.get("front") as string) || "",
    back: (formData.get("back") as string) || "",
  };

  await prisma.flashcard.create({
    data: {
      type: payload.type,
      front: payload.front,
      back: payload.back,
      lessonId,
    },
  });

  redirect(`/class/${classId}/lesson/${lessonId}`);
}

export async function updateFlashcard(
  classId: string,
  lessonId: string,
  flashcardId: string,
  _: any,
  formData: FormData
) {
  const payload: FormShape = {
    type: (formData.get("type") as "text" | "spelling") ?? "text",
    front: (formData.get("front") as string) || "",
    back: (formData.get("back") as string) || "",
  };

  await prisma.flashcard.update({
    where: { id: flashcardId },
    data: {
      type: payload.type,
      front: payload.front,
      back: payload.back,
    },
  });

  redirect(`/class/${classId}/lesson/${lessonId}`);
}
