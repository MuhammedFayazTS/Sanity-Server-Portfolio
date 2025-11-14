import { defineField, defineType } from "sanity";

export default defineType({
  name: "project",
  title: "Project",
  type: "document",
  fields: [
    defineField({
      name: "name",
      title: "Project Name",
      type: "string",
      validation: (rule) => rule.required(),
    }),

    defineField({
      name: "duration",
      title: "Duration",
      type: "string",
      description: "Eg: Oct, 2025 – ongoing",
    }),

    defineField({
      name: "description",
      title: "Description",
      type: "text",
      validation: (rule) => rule.required(),
    }),

    defineField({
      name: "image",
      title: "Project Image",
      type: "image",
      options: { hotspot: true },
    }),

    defineField({
      name: "stack",
      title: "Tech Stack",
      type: "array",
      of: [{ type: "string" }],
      description: "Eg: react, tailwind, typescript",
    }),

    defineField({
      name: "github",
      title: "GitHub URL",
      type: "url",
    }),

    defineField({
      name: "live",
      title: "Live URL",
      type: "url",
    }),
  ],
});
