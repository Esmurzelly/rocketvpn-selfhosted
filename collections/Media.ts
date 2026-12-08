import path from "path";
import { fileURLToPath } from "url";
import type { CollectionConfig } from "payload";
import { revalidateAfterChange, revalidateAfterDelete } from "../lib/revalidate";

const dirname = path.dirname(fileURLToPath(import.meta.url));

const mediaDir = process.env.MEDIA_DIR || path.resolve(dirname, "../media");

export const Media: CollectionConfig = {
  slug: "media",
  labels: { singular: "Файл", plural: "Медиафайлы" },
  access: { read: () => true },
  upload: {
    staticDir: mediaDir,
    mimeTypes: ["image/png", "image/jpeg", "image/webp", "image/avif"],
    adminThumbnail: "thumbnail",
    imageSizes: [
      { name: "thumbnail", width: 400 },
      { name: "card", width: 800 }, // для списка статей
    ],
    resizeOptions: { width: 2400, withoutEnlargement: true },
  },
  hooks: {
    afterChange: [revalidateAfterChange("media")],
    afterDelete: [revalidateAfterDelete("media")],
  },
  fields: [
    {
      name: "alt",
      type: "text",
      required: true,
      label: "Описание картинки (alt)",
      admin: { description: "Коротко, что на картинке. Нужно для доступности и поиска" },
    },
  ],
};