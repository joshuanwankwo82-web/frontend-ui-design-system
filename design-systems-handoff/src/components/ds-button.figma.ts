/**
 * Figma Code Connect Template (`Button.figma.ts`)
 * Bridges the Figma `Button` component node directly to production code in Dev Mode
 * and exposes exact prop/variant contracts to AI agents via the Figma MCP server.
 * Ref: https://developers.figma.com/docs/code-connect/
 */

// url=https://www.figma.com/design/design-system-core/Primitives?node-id=104-22
import figma from "figma";

const instance = figma.selectedInstance;

export default {
  id: "ds-button",
  imports: [
    'import "@design-system/tokens/generated/tokens.css";',
    'import { Button } from "@design-system/components/Button";',
  ],
  example: figma.code`
    <Button
      variant=${instance.getEnum("Variant", {
        Primary: "primary",
        Secondary: "secondary",
        Danger: "danger",
      })}
      size=${instance.getEnum("Size", {
        Medium: "md",
        Small: "sm",
      })}
      disabled=${instance.getBoolean("Disabled")}
      loading=${instance.getBoolean("Loading")}
    >
      ${instance.getString("Label")}
    </Button>
  `,
};
