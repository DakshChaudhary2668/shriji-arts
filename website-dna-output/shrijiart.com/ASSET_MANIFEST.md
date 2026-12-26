# Source assets and display decisions

Inspected 26 December 2026. Reuse is authorized by the user's request to import this brand's existing catalogue. No stock-site substitutes or generated product imagery were introduced.

- [Complete product image manifest](../../docs/catalogue-assets.json): 283 native original images, source URLs, source hashes, decoded-pixel hashes, dimensions, products and processing method.
- [Public image-library archive](../../docs/store-image-library.json): all 417 publicly returned records, including the product originals and 134 other image-library records. The API reports 422, leaving five unexposed records unresolved.
- [Raw product source](../../docs/catalogue-source.json): all 50 source records, prices, stock flags, full source descriptions, source URLs, original image URLs and the fetch timestamp.
- [Data issues](../../docs/catalogue-data-issues.json): copied red description on the yellow Monk and five 500×500 Khatu Shyam originals.
- [Screenshot metadata](evidence/capture-index.json): source and target-before image URLs and capture dimensions.

## Customer-requested collection photographs

| Slot                  | Real source product                            | Handling                                                                     |
| --------------------- | ---------------------------------------------- | ---------------------------------------------------------------------------- |
| Spiritual             | Product 3112, Elegant Marble dust Lakshmi Mata | Original white Lakshmi photo, contained in the existing arch                 |
| Home Décor            | Product 3678, Seven Running Horses             | Original seven-horse photo, complete product preserved                       |
| Car Dashboard         | Product 3713, Ashirwad Orange Hanuman Ji       | Original orange Hanuman photo; same-pixel duplicate removed from its gallery |
| Gifting               | Existing approved gift-box artwork             | Preserved                                                                    |
| Hero and Hindi emblem | Existing approved files                        | Preserved                                                                    |

## Quality and repetition

275 product masters are byte-identical native originals; eight are native-size lossless WebP exports. The pipeline compares decoded pixels before accepting exports. Product rendering uses Next Image at quality 90, with responsive sizes and explicit image geometry. Existing differing photographic backgrounds remain genuine source content.

One duplicate gallery photo was found by exact decoded-pixel comparison. Similar angles and real design/color alternatives are retained. Related-product rails no longer repeat the same first catalogue items on every page.

Five images for product 3651 are only 500×500. The source does not supply higher-resolution versions through its returned gallery; a larger original is needed for genuinely crisp large/retina zoom. No artificial detail or upscaling was presented as recovered information.
