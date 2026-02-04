export type SeoConfig = {
  title: string;
  description: string;
  image?: string;
};

const DEFAULT_IMAGE = "/og-placeholder.svg";

export function setSeo({ title, description, image }: SeoConfig) {
  document.title = title;

  const metaTags: Array<{ name?: string; property?: string; content: string }> = [
    { name: "description", content: description },
    { property: "og:title", content: title },
    { property: "og:description", content: description },
    { property: "og:image", content: image || DEFAULT_IMAGE }
  ];

  metaTags.forEach((meta) => {
    const selector = meta.name
      ? `meta[name="${meta.name}"]`
      : `meta[property="${meta.property}"]`;
    let element = document.querySelector<HTMLMetaElement>(selector);
    if (!element) {
      element = document.createElement("meta");
      if (meta.name) element.setAttribute("name", meta.name);
      if (meta.property) element.setAttribute("property", meta.property);
      document.head.appendChild(element);
    }
    element.setAttribute("content", meta.content);
  });
}
