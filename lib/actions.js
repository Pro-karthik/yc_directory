"use server";

import { auth } from "@/auth";
import slugify from "slugify";
import { writeClient } from "@/sanity/lib/write-client";

export const createPitch = async (state, form, pitch) => {
  const session = await auth();

  if (!session) {
    return {
      error: "Not signed in",
      status: "ERROR",
    };
  }

  const { title, description, category, link } = Object.fromEntries(
    Array.from(form).filter(([key]) => key !== "pitch")
  );

  const slug = slugify(title, { lower: true, strict: true });

  try {
    const startup = {
      title,
      description,
      category,
      image: link,
      views: 0,
      slug: {
        _type: slug,
        current: slug,
      },
      author: {
        _type: "reference",
        _ref: session?.id,
      },
      pitch,
    };

    const result = await writeClient.create({ _type: "startup", ...startup });

    return {
      ...result,
      error: "",
      status: "SUCCESS",
    };
  } catch (error) {
    console.log(error);

    return {
      error: JSON.stringify(error),
      status: "ERROR",
    };
  }
};
