/* ============================================================
   FIDARMAHOON · UTIL · PICTURE COMPONENT
   Generates responsive <picture> markup for optimized images
   ============================================================ */

/**
 * Generate responsive picture HTML for an image.
 *
 * @param {string} src - Base path like "projects/karim-cover"
 *                       (no extension, no size suffix)
 * @param {string} alt - Required alt text (bilingual format)
 * @param {object} opts
 * @param {string} opts.aspectRatio - e.g. "1.414/1", "16/9", "4/5"
 * @param {string} opts.sizes - Optional sizes attribute
 * @param {boolean} opts.eager - True for above-fold (hero) images
 * @param {string} opts.lqip - Base64 LQIP data URI for blur-up
 *
 * @returns {string} - Picture HTML
 */
export const picture = (src, alt, opts = {}) => {
  const {
    aspectRatio = '1.414/1',
    sizes = '(max-width: 767px) 100vw, (max-width: 1279px) 80vw, 60vw',
    eager = false,
    lqip = null,
  } = opts;

  const basePath = `/images/${src}`;
  const loading = eager ? 'eager' : 'lazy';
  const fetchpriority = eager ? 'high' : 'auto';

  const srcsetFor = (format) =>
    `${basePath}-sm.${format} 640w, ${basePath}-md.${format} 1280w, ${basePath}-lg.${format} 1920w`;

  // LQIP background for blur-up effect
  const lqipStyle = lqip
    ? `background-image: url('${lqip}'); background-size: cover; background-position: center;`
    : '';

  return `
    <picture style="aspect-ratio: ${aspectRatio}; ${lqipStyle}">
      <source type="image/avif" srcset="${srcsetFor('avif')}" sizes="${sizes}" />
      <source type="image/webp" srcset="${srcsetFor('webp')}" sizes="${sizes}" />
      <img
        src="${basePath}-md.jpg"
        srcset="${srcsetFor('jpg')}"
        sizes="${sizes}"
        alt="${alt}"
        loading="${loading}"
        fetchpriority="${fetchpriority}"
        decoding="${eager ? 'sync' : 'async'}"
      />
    </picture>
  `;
};

/**
 * Hydrate existing <img> elements into responsive <picture> blocks.
 * Used to upgrade older markup automatically.
 */
export const hydrateImages = () => {
  const images = document.querySelectorAll('img[data-src-base]');
  images.forEach((img) => {
    const src = img.dataset.srcBase;
    const alt = img.alt;
    const aspectRatio = img.dataset.aspectRatio || '1.414/1';
    const eager = img.hasAttribute('data-eager');

    const wrapper = document.createElement('div');
    wrapper.innerHTML = picture(src, alt, { aspectRatio, eager });
    img.replaceWith(wrapper.firstElementChild);
  });
};
