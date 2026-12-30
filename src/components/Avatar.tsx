/** The profile picture. It is the largest thing on the first screen, so the browser fetches it first. */
const Avatar = ({ alt }: { alt: string }) => (
  <img
    // React 18 only passes this attribute on in lower case, which its types don't know.
    {...{ fetchpriority: "high" }}
    src="/amirhossein-soleimani.webp"
    srcSet="/amirhossein-soleimani-192.webp 192w, /amirhossein-soleimani.webp 320w"
    sizes="(min-width: 640px) 144px, 96px"
    alt={alt}
    width="320"
    height="320"
    className="h-24 w-24 rounded-full ring-1 ring-border sm:h-36 sm:w-36"
  />
);

export default Avatar;
