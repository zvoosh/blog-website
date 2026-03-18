import { Highlight } from "prism-react-renderer";

import type { PrismTheme } from "prism-react-renderer";

const myTheme: PrismTheme = {
  plain: { color: "#ffff", backgroundColor: "#3a3b3d9e", },
  styles: [
    { types: ["comment"], style: { color: "#7f9f7f", fontStyle: "italic" } }, // muted green
    { types: ["string"], style: { color: "#ffb86c" } }, // warm orange
    { types: ["keyword"], style: { color: "#ff79c6", fontWeight: "bold" } }, // magenta/pink
    { types: ["function"], style: { color: "#50fa7b" } }, // bright green
    { types: ["number"], style: { color: "#8be9fd" } }, // cyan
  ],
};

export const CodeBlock = ({
  code,
  language = "tsx",
}: {
  code: string;
  language: string;
}) => (
  <Highlight code={code.trim()} language={language} theme={myTheme}>
    {({ className, style, tokens, getLineProps, getTokenProps }) => (
      <pre className={`${className} p-4 overflow-x-auto text-sm`} style={style}>
        {tokens.map((line, i) => (
          <div key={i} {...getLineProps({ line, key: i })}>
            {line.map((token, key) => (
              <span key={key} {...getTokenProps({ token, key })} />
            ))}
          </div>
        ))}
      </pre>
    )}
  </Highlight>
);
