export const categories = [
  { id: 'all', label: '全部', en: 'All' },
  { id: 'anime', label: '动漫', en: 'Anime' },
  { id: 'realism', label: '写实', en: 'Realism' },
  { id: 'art', label: '艺术', en: 'Art' },
  { id: 'architecture', label: '建筑', en: 'Architecture' },
]

export const promptEntries = [
  {
    id: 'abstract-silk-flow',
    slug: 'abstract-silk-flow',
    title: 'Abstract Silk Flow',
    titleZh: '抽象丝绸流动',
    filterGroup: 'art',
    filterLabel: '艺术 / Art',
    categoryLabel: 'Abstract',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuCoFxkYfjnidhmlmr_Tvya1pXBnWhWgIn7uhB8nEVro99EaZaWhGwz5R56Ji3nOw963IerKU9Id1-FTIprtFNq2m0WqheXVWPMZNvZr3HYCara7XtKUQwDAANAGQ2YHo9VsZZ1WLMTZXuR4m1t3JsBc29FXtXC15HdHXMc2t6TEsy19OV1TBjiiMxiwHygVorNzlH77ZX1r3JoIABngvhM0aH-V5WOq_INT9Ti4w7ldu29PDmAwjCuWwx1s-mYbbsrD_oOQqWkX-PU',
    imageAlt: 'abstract flowing silk',
    excerpt: '"Flowing silk weaving through void, bright yellow vs dark grey contrast, minimalist, 4k."',
    prompt:
      'flowing silk weaving through void, luminous banana yellow against charcoal gray, editorial lighting, premium art direction, oversized negative space, ultra detailed, cinematic texture',
    seed: '8492011',
    guidance: '7.5',
    tags: ['abstract', 'minimalist', 'fabric'],
  },
  {
    id: 'cyberpunk-noir',
    slug: 'cyberpunk-noir',
    title: 'Cyberpunk Noir',
    titleZh: '赛博黑金肖像',
    filterGroup: 'realism',
    filterLabel: '写实 / Realism',
    categoryLabel: 'Portrait',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuDSqFnuFqUtQYlWjxjrE_CpReKXQgs0SEaXcNs8H-UxfhXA24e_1QGDuh7iu0GdQuZHTdUjgMS2nnnL51_gw1EB5i3tffjBOQagsotoG--tz4uLuKtW1WM481kN8tTLPRJHK2oWi_Q1E3QhBqTfqWcGuEb1wCdPM6cWJboNuxiCaKeKw1lY-11t7PrLkM8IZQm9M95TYJNy5HK8oSEFd8neeEChuJoIQuS1A11VTaxr1hjo-Yt7vMRQ3BNBCJV7NqOpoypJG5Ytdmg',
    imageAlt: 'cyberpunk portrait',
    excerpt: '"Cyberpunk portrait, golden headpiece, neon yellow lighting, cinematic noir."',
    prompt:
      'cyberpunk portrait, sculptural golden headpiece, neon yellow rim light, cinematic noir atmosphere, hyper detailed skin, glossy blacks, editorial portrait photography',
    seed: '1102933',
    guidance: '11.0',
    tags: ['portrait', 'cyberpunk', 'cinematic'],
  },
  {
    id: 'golden-sunrise-tower',
    slug: 'golden-sunrise-tower',
    title: 'Golden Sunrise Tower',
    titleZh: '金色晨曦塔楼',
    filterGroup: 'architecture',
    filterLabel: '建筑 / Architecture',
    categoryLabel: 'Architecture',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuC2g-CY11pOniXVPBxyN7qcxVpgANpoERocSe57jfdNxr3bhnKBrQx8xKDOb0Rvm9GUJLRoshYOryeOekSggu_o7lLQ0jzU7YkfOH6iGblPZ9D1HWoaJU8UQDyPUUeuDk2fWNxgpm9XTXdx8AzgliRtOG4aG4wuBjeE_WDdrn2VOTN7gKh5H18YIBNfx0ZxpiNO-VLzI8mRr1odiP50vBbNqp9uk_u6wTtxAj8Tz5EF2BGB6h0LvAGXYK0klD_PPF1VC9gKRGUaYXA',
    imageAlt: 'modern architecture',
    excerpt: '"Modern glass skyscraper, reflecting bright yellow sunrise, misty cityscape."',
    prompt:
      'modern glass skyscraper, bright yellow sunrise reflections, misty cityscape, clean geometry, atmospheric depth, large scale architecture photography, ultra sharp',
    seed: '4459203',
    guidance: '8.0',
    tags: ['architecture', 'city', 'sunrise'],
  },
  {
    id: 'techno-yellow-studio',
    slug: 'techno-yellow-studio',
    title: 'Techno-Yellow Studio',
    titleZh: '科技黄工作室',
    filterGroup: 'anime',
    filterLabel: '动漫 / Anime',
    categoryLabel: 'Anime',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuDSkvPYDloVmddzkU4_JJL51Xnz87qcKvHnmnBduYj0darRkBS-DuT5xloAHrGXg8jImo14fBXcT0IrPxNAJUI30mje3ED5LJXrjWct4Gf2WPfk4s4QHDCKHwVrgQYbiNm0rCdUD26uekvdUwj55u2FsbdF_hjU3qamy08ptpyvRtjp2vD4NnFY3WLCwUO6ZxwB2LnqWnTdjbxrtC_tNIe22XpMS7v4bn99oD6NeFFlT7StDSm-b3ORTqJbx6Z4SfLzVy-d-1_qdKo',
    imageAlt: 'anime interior',
    excerpt:
      '"Futuristic room anime illustration, glowing consoles, yellow aesthetic, ultra detailed."',
    prompt:
      'futuristic anime room, glowing consoles, yellow aesthetic, ultra detailed illustration, layered screens, moody shadows, high fidelity environment design',
    seed: '9928174',
    guidance: '9.5',
    tags: ['anime', 'interior', 'futuristic'],
  },
  {
    id: 'floral-dew-morning',
    slug: 'floral-dew-morning',
    title: 'Floral Dew Morning',
    titleZh: '晨露花瓣微距',
    filterGroup: 'realism',
    filterLabel: '写实 / Realism',
    categoryLabel: 'Nature',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuBcr_rzZyb7-GO_gcEkZBA_7um82JE-V37CK0TcpdFFZP3_nh8hh22Y1giRDNhPHk4wdkFx9WRAfjyq9Yb0YmFOJOuGO1zHDW-eQEEbUXGhjiOdL5oifpDEUDyoC9u6tD2QIq7iVRHazqp3RObDJRygeVl3oj2lPVwv7qbg1rJSD05SoWkel3v8X-Y32tNT9om8RyzlC9_ZbMFpXFZpHZObpva8x4AeYNhDs3jBP8FGI0A3Tpvf8wJovZFqyGr9NQ-4SdJPqAV_nGE',
    imageAlt: 'nature realism',
    excerpt:
      '"Macro photography of bright yellow flower petals with dew drops in soft morning light."',
    prompt:
      'macro photography of bright yellow flower petals with dew drops, soft morning light, shallow depth of field, luminous details, realistic botanical study',
    seed: '1288390',
    guidance: '7.0',
    tags: ['nature', 'macro', 'flower'],
  },
  {
    id: 'modern-velvet-loft',
    slug: 'modern-velvet-loft',
    title: 'Modern Velvet Loft',
    titleZh: '天鹅绒阁楼空间',
    filterGroup: 'realism',
    filterLabel: '写实 / Realism',
    categoryLabel: 'Interior',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuBEC4IHM6tO5lOPHXos2colHZeDtizW2JFyVA-Zqp3RlY_VkxDOSxGBgropNTlvV-JKK30p4ErgX5IgXNy5VRwUxqfsvh2aH1vmAJy-17yHpdVcJjwrL16ihkYk9mIg8vEH3_79xuTFoWLa52IUzNYSFlXV6s9dqss70x-V08N-vBWiZU-u9imz3-JQkCind9-pvJhwaH8A2wEVURzBnOSt_YZcHHRqWyYa3D2R8qg6hUivleH1tfJ_TqUxVbA838qCIy3vEOr0SrE',
    imageAlt: 'interior design',
    excerpt:
      '"Minimalist interior design with yellow velvet sofa and concrete walls with shadow play."',
    prompt:
      'minimalist interior design, yellow velvet sofa, raw concrete wall, dramatic shadow play, premium styling, calm composition, high resolution architectural digest aesthetic',
    seed: '5543110',
    guidance: '8.5',
    tags: ['interior', 'minimalist', 'shadow'],
  },
  {
    id: 'impasto-textures',
    slug: 'impasto-textures',
    title: 'Impasto Textures',
    titleZh: '厚涂笔触实验',
    filterGroup: 'art',
    filterLabel: '艺术 / Art',
    categoryLabel: 'Art',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuDGU9_rJLbjokGEq4UQhwuOOqgcA2Osum34mn9bpoWxIVzustgnBKu613SuVrbq5g6g8JW34M0ljgxMzZBQ3OudOhfhrUay-RsEhh7Z2aw2VxqbsRLOCs9zz9dCYj4LBbooQHOtD7m-XKwhJLpb0xNsryeYa20Fmqi4bTAYnVNoiSxcp-kfbWrhO-Ysuac6whivCKon5orgQRAfDM17NDNyCa2zhbczD82dwZQtWvhrHI8nobvtGbZSYDNFnb24ihhJnK-rmBbIwSU',
    imageAlt: 'impasto art',
    excerpt:
      '"Abstract painting with thick impasto brushstrokes of yellow and white on a dark canvas."',
    prompt:
      'abstract painting with thick impasto brushstrokes of yellow and white on dark canvas, tactile materiality, gallery lighting, expressive texture, museum quality composition',
    seed: '7762119',
    guidance: '12.0',
    tags: ['art', 'painting', 'texture'],
  },
  {
    id: 'golden-spheres',
    slug: 'golden-spheres',
    title: 'Golden Spheres',
    titleZh: '金色球体构成',
    filterGroup: 'art',
    filterLabel: '艺术 / Art',
    categoryLabel: 'Concept',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuBsPvn2MbDjpP5QS-JzJcvQmsVUN6BdmcLXGssbqY1eXkOesdh5wcX-qaM2TK1mPJ2OER6Q9mI9-ybM50hHH6lA6xcrvJwH56JLVlsKxUdGL_8AbAgcH3qW0oiZnHtiupR9TJTmBUPEIvRRaTK3kXEi6-atr2aotzOKeK5NyRDmXjjrxrSgIs7OiXt9WXey6V1Fpyz0JKLJhzC2jMV9jubr5cj3S7u6h2tqf3l4GxFWqU4pAfabmt9lnL9m0WOq54SQrOsub6toPz0',
    imageAlt: '3d concept',
    excerpt:
      '"Vibrant conceptual art piece with spheres of various sizes in shades of yellow and charcoal."',
    prompt:
      'vibrant conceptual 3d art, spheres in shades of yellow and charcoal, spatial composition, crisp lighting, premium branding visual, minimal but bold, studio render',
    seed: '3329014',
    guidance: '10.0',
    tags: ['concept', '3d', 'branding'],
  },
]
