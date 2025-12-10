import { Highlight } from "prism-react-renderer";

import type { PrismTheme } from "prism-react-renderer";

const myTheme: PrismTheme = {
  plain: { color: "#000", backgroundColor: "#f5f5f5" },
  styles: [
    { types: ["comment"], style: { color: "#6a737d", fontStyle: "italic" } },
    { types: ["string"], style: { color: "#032f62" } },
    { types: ["keyword"], style: { color: "#d73a49", fontWeight: "bold" } },
    { types: ["function"], style: { color: "#6f42c1" } },
    { types: ["number"], style: { color: "#005cc5" } },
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
