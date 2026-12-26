# Source-to-target decisions

Source: https://shrijiart.com/. Target: the existing Next.js Shriji Art frontend at http://127.0.0.1:3000. Inspected at 1440×900 and 390×844 on 26 December 2026.

| Source evidence / client request                           | Target decision                                                                                      | Remaining input                                                                            |
| ---------------------------------------------------------- | ---------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------ |
| 50 source products; target had 24 partial galleries        | Import all 50 products and 283 original images; deduplicate one exact repeated gallery image         | Five 500×500 Khatu Shyam masters need larger originals                                     |
| Single/pair elephants and real Monk/Guru color listings    | Photo links to separately priced source products; each retains its own cart identity                 | No WooCommerce variation arrays are exposed; do not fabricate parent/variant relationships |
| Multiple Ganesh and Lakshmi/Ganesh designs                 | Label choices as designs, not identical-model colors or an unverified single/set bundle              | Owner must map any additional same-model single/set variants explicitly                    |
| Specified Lakshmi / seven-horse / Hanuman collection cards | Reuse the exact real catalogue photos within existing arches                                         | None for the supplied slots; hero and gifting art preserved                                |
| Unequal English word gaps                                  | Shared wordmark uses equal font-relative gaps in navbar/footer                                       | Hindi emblem preserved                                                                     |
| Bulk form too low                                          | Reduce header spacing and bring form before introduction on mobile                                   | Actual enquiry endpoint is backend work; email draft remains explicit                      |
| Owner-approved four trust cues and revised promo           | Match the requested labels; update summary pages                                                     | Full privacy/legal terms and return/refund operational detail still required               |
| Dummy checkout/account content                             | Default public build shows honest unavailable-service states and existing-store/contact actions      | Real authentication, orders, payment, inventory and shipping integration                   |
| Repetitive product imagery                                 | Remove same-pixel duplicate; context-specific related rails; original high-resolution image delivery | Similar angles were retained unless genuinely identical                                    |

This pass transfers the brand's own authorized content and approved client corrections. It does not replace the target's visual identity with the WordPress template or adopt unverified reviews/discounts/claims.
