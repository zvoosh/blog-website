// src/data/blogs.ts

export type BlogArticle = {
  title: string;
  description?: string[];
  code?: string;
};

export type Blog = {
  id: string;
  title: string;
  date: string;
  author: string;
  summary: string;
  imageUrl?: string;
  sections: BlogArticle[];
};

export const blogs: Blog[] = [
  {
    id: "press-office-2026",
    title: "Press Office 2026 - Freelance Project",
    date: "2026-03-18",
    author: "Dušan Ilić",
    imageUrl: "/images/press-office-2026.png",
    summary: "My exprience on this project",
    sections: [
      {
        title: "A Quick summary",
        description: [
          `The project development was devided in three phases. First phase was the planning phase, analyzing the client's needs, planing the software architecture and project design pattern.
        The project had over 30 static pages out of which 18 and 9 pages are very similar as a group internaly, making me wonder if the pages could be patterned and componenents mapped with a JSON object, rendering the mapped components with it's props in the right order based on the page's needs.`,
        ],
      },
      {
        title: "1. Enviroment setup",
        description: [
          "As my build options, I went with Vite including libraries Tailwind, TypeScript and React Router",
        ],
        code: `// Vite + Tailwind + TypeScript + React Router
npm create vite@latest my-project --template react-ts
npm install tailwindcss @tailwindcss/vite
npm install react-router
`,
      },
      {
        title: "2. Initial Page Prototype",
        description: [
          "My first step was to build a regular non-modulated React Page Component as an example of code that the page contains, modulating it in the second phase/step into smaller building blocks of future pages.",
        ],
      },
      {
        title: "3. Key components",
        description: [
          `This project's key components include: <b><i>About, TextImgSection, ImgTextSection and HeroSection</i></b>
        Let's get an overview of one of the key components, the <b class="underline">About</b> component.`,
          `In this component we implement the properties such as number, subtitle, title and paragraphs. The paragraphs property is an array of strings making it iterable. Also it is wrapped inside a dangerouslySetInnerHTML for the purpose of having bold and italic characters. The white space pre-line notices that next line spaces are included. Other than these two features, the rest is standard react component code.`,
          `The rest of the components are coded in the same sort and difficulty.`,
        ],
        code: `
export const About = ({
  number,
  subtitle,
  title,
  paragraphs,
}: {
  number?: string;
  subtitle: string;
  title?: string;
  paragraphs?: string[];
}) => {
  return (
    <section className="self-start px-5 lg:px-30 w-full max-w-360 2xl:w-360 h-full">
      <div className="w-full h-full flex flex-col gap-7 2xl:gap-13.5">
        <div
          className="text-[20px] leading-6.25 font-semibokd uppercase flex gap-1 text-start"
        >
          <div>{number && number}</div>
          <div>{subtitle}</div>
        </div>
        {title && paragraphs && (
          <div className="w-full h-full flex flex-col xl:flex-row gap-7 xl:gap-34">
            <h5
              className="text-[24px] lg:text-[27px] font-medium tracking-[-0.2px] min-w-fit whitespace-nowrap"
              style={{ whiteSpace: "pre-line" }}
              dangerouslySetInnerHTML={{ __html: title }}
            ></h5>
            <div className="h-full w-full flex flex-col gap-7 text-md text-secondary">
              <div className="w-full max-w-175">
                {paragraphs.map((p, index) => (
                  <p
                    key={index}
                    style={{ whiteSpace: "pre-line" }}
                    dangerouslySetInnerHTML={{ __html: p }}
                  ></p>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

`,
      },
      {
        title: "4. Component and Page Mapping",
        description: [
          `The components are mapped key values pairs, where the key holds the whole React Component function. The function is later called in the PageRender page. We use the blockRegistry as a reference for our iterable JSON object that the PageRender page uses to render components accordingly.`,
          `As of now I suppose you figured out that every page will be a PageRender page with the property of the schema (JSON Object) for the according page path.`,
          `In the next section let's dive into one of our schemas!`,
        ],
        code: `
export const blockRegistry = {
  hero: HeroSection,
  about: About,
  aboutImg: AboutImg,
  aboutReverseImg: AboutReverseImg,
  aboutList: AboutList,
  aboutTags: AboutTags,
  textTitleSection: TextTitleSection,
  titleListSection: TitleListSection,
  textTitleListSection: TextTitleListSection,
  imgTextSection: ImgTextSection,
  textImgSection: TextImgSection,
  textVideoSection: TextVideoSection,
  videoTextSection: VideoTextSection,
  twoVideosSection: TwoVideosSection,
  twoImagesSection: TwoImagesSection,
  imageVideoSection: ImageVideoSection,
  threeImagesSection: ThreeImagesSection,
  heroVideoSection: HeroVideoSection,
  dedicationText: DedicationText,
  exploreMore: ExploreMore,
  metricsSection: MetricsSection,
} as const;

export type BlockType = keyof typeof blockRegistry;

export type BlockSchema = {
  type: BlockType;
  props: any;
};
export const pageSchemas: Record<
  string,
  {
    first: BlockSchema[];
    second: BlockSchema[];
  }
> = {
  khloud: khloudSchema,
  lct: lctSchema,
  syngenta: syngentaSchema,
  igniteTournaments: igniteTournamentsSchema,
  askGamblers: askGamblersSchema,
  hyperRing: hyperRingSchema,
  crowdCoach: crowdCoachSchema,
  chainscore: chainscoreSchema,
  exeon: exeonSchema,
  labFree: labfreeSchema,
  revycare: revycareSchema,
  innovationHub: innovationHubSchema,
  syngentaSeed: syngentaSeedSchema,
  zilouet: zilouetSchema,
  syngentaSocialMedia: syngentaSocialMediaSchema,
  astrace: astraceSchema,
  xarvio: xarvioSchema,
  playStudios: playStudiosSchema,
  alcs: alcsSchema,
  xarvioSocialMedia: xarvioSocialMediaSchema,
  mno: mnoSchema,
};


`,
      },
      {
        title: "5. Khloud Page Schema",
        description: [
          `As you can see the schema is divided into to sections, the first and the second section. The reason behind that lies in the PageRender component which gives different styles based on the section.`,
          `Finaly in the next section we'll have a look at the PageRender component`
        ],
        code: `export const khloudSchema: {
  first: BlockSchema[];
  second: BlockSchema[];
} = {
  first: [
    {
      type: "hero",
      props: { imgUrl: khloudImages[0], mainHero: true, maxHeight: "h-screen" },
    },
    {
      type: "aboutTags",
      props: {
        subtitle: "Branding & Identities",
        title: "A more refined smoking experience",
        paragraphs: [
          "In an oversaturated market of vaping, e-cigarettes and other tobacco products, how do you introduce a new tobacco product?",
          "You tell a story.",
          "You immerse people in it.",
          "Then you offer the product.",
        ],
        tags: [
          "Art Direction",
          "Visual Identity",
          "Content Strategy",
          "Packaging",
          "Website UX/UI",
          "Pitch Deck",
        ],
      },
    },
  ],
  second: [
    { type: "hero", props: { imgUrl: khloudImages[1] } },
    {
      type: "about",
      props: {
        number: "01",
        subtitle: "Brand identity",
        title: "From the grounds of the Middle East",
        paragraphs: [
          "Very popular in the Middle East for centuries, dokha is natural and tender Arabic tobacco. Unlike most tobaccos, dokha is smoked only in its pure form, with no additives or manmade chemicals, offering a unique smoking experience.",
          "The sensation of smoking dokha is often described as a rush or buzz.",
        ],
      },
    },
    {
      type: "textImgSection",
      props: {
        imgUrl: khloudImages[2],
        paragraphs: [
          "We concieved Khloud, a wordplay of cloud and dokha, in order to communicate a stimulating, smooth and decadent smoking experience for the real tobacco enthusiasts.",
          "We wanted to create a brand that would appeal both to people who smoke dokha regularly as well as those who are unfamiliar with dokha, but are open to try new things.",
        ],
        title: "Narrative conception",
      },
    },
    {
      type: "imgTextSection",
      props: {
        imgUrl: khloudImages[3],
        paragraphs: [
          "We set out to create a modern aesthetic for centuries of rush that represent Khloud's tender, yet extravagant tobacco taste.",
          "A brand that would raise a toast to all tobacco aficionados and offer them something really authentic: a product unlike any other on the market.",
        ],
        title: "Setting the aesthetics",
        rounded: true,
      },
    },
    {
      type: "hero",
      props: {
        imgUrl: khloudImages[4],
      },
    },
    {
      type: "textImgSection",
      props: {
        imgUrl: khloudImages[5],
        title: "Colors of abundance",
        paragraphs: [
          "The brand called for rich color palette. We chose the one that instantly sparks feeling of luxury: deep emerald. Inspired by shades of green, but made more premium and modern. The rest of the palette feels comforting and soothing to create an instant emotional reaction.",
        ],
      },
    },
    {
      type: "hero",
      props: {
        imgUrl: khloudImages[6],
      },
    },
    {
      type: "textTitleSection",
      props: {
        paragraphs: [
          "Green also represents affluence and abundance. Adding gold and metallic accent, we evoked the feeling of rich Arabic heritage that influenced the philosophy behind Khloud.",
        ],
      },
    },
    {
      type: "textImgSection",
      props: {
        title: "Typegraphy",
        paragraphs: [
          "We selected Montserrat as the primary typeface. It's a sans-serif font that is timeless, yet modern just like Khloud. Secondary typeface used is Fraunces, selected for its contrast to the primary typeface. Together, these two make a unique complementary asset of the brand.",
        ],
        imgUrl: khloudImages[7],
      },
    },
    {
      type: "about",
      props: {
        number: "02",
        subtitle: "Brand Identity",
        title: "Khloud dot com",
        paragraphs: [
          "As part of the project, Press Office developed the Khloud website. Fully embracing the visual identity, we set out to create a website that breaks the template of what a website should look like in the world of tobacco products.",
        ],
      },
    },
    {
      type: "imgTextSection",
      props: {
        imgUrl: khloudImages[8],
        title: "Where tradition meets modern UI",
        paragraphs: [
          "To pay hommage to the Middle Eastern culture, we took inspiration from different textures and patterns that are commonly found in the Middle East aesthetics.",
          "Each brand touchpoint, from logo to UI experience, expressed Khloud values to attract consumers. The website was created as a blend of Eastern tradition and modern UX/UI principles. Easy and intuitive to navigate, nice to look at.",
        ],
      },
    },
    {
      type: "hero",
      props: {
        imgUrl: khloudImages[9],
      },
    },
    {
      type: "textTitleSection",
      props: {
        title: "Making finance look beautiful",
        paragraphs: [
          "We kept the same approach when creating Khloud pitch deck. Natural elements - sand, smoke, stone, fire - were used to visually support business information, making this pitch deck a piece of art that easily gained investor buy-in.",
        ],
      },
    },
    {
      type: "hero",
      props: {
        imgUrl: khloudImages[10],
      },
    },
    {
      type: "exploreMore",
      props: {
        cardkeys: ["ignite", "chainscore", "lct", "astrace"],
      },
    },
  ],
};
`,
      },
      {
        title: "6. PageRender Component",
        description: [
          `PageRender component takes in one argument, the pageKey. The pagekey is a key value pair of a page schema that holds all the traits of the page in an object.`
        ],
        code: `const CaseStudiesPageRenderer = ({
  pageKey,
}: {
  pageKey: keyof typeof pageSchemas;
}) => {
  const schema = pageSchemas[pageKey];

  if(!schema) {
    return <div className="w-screen h-screen flex items-center justify-center">
      <h1 className="text-3xl font-bold">Case Study Not Found</h1>
    </div>
  }

  return (
    <div className="w-screen flex flex-col items-center pt-[70px] lg:pt-0 space-y-10 md:space-y-20 2xl:space-y-[120px]">
      {schema.first.map((block, index) => {
        const Component = blockRegistry[block.type];
        return <Component key={index} {...block.props} />;
      })}
      <main className="w-full lg:max-w-[1440px] flex flex-col gap-10 md:gap-20 2xl:gap-[120px]">
        {schema.second.map((block, index) => {
          const Component = blockRegistry[block.type];
          return <Component key={index} {...block.props} />;
        })}
        <ExploreMoreServices />
      </main>
    </div>
  );
};

`,
      },
    ],
  },
];
