const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/AssistantToolResultCode-CVgLQh6e.js","assets/vendor-DPbs-c9m.js","assets/rolldown-runtime-DpEnGzO4.js","assets/vendor-CB64RKTG.css","assets/app-LatP3_od.js","assets/app-ajnBujq1.css","assets/ToolDataBlock-oZCTGhj0.js","assets/ToolDataBlock-BAl44PHS.css","assets/ToolDataViews-DEMjfmjD.js","assets/ToolDataViews-ahqXVLHm.css","assets/AssistantToolResultCode-DJM_jZFu.css"])))=>i.map(i=>d[i]);
import { QN as isRecord, jI as __vitePreload, nA as unwrapToolCatalogCall } from "./app-LatP3_od.js";
import { Vd as defineAsyncComponent, qd as init_runtime_core_esm_bundler } from "./vendor-DPbs-c9m.js";
import "./ToolDataBlock-oZCTGhj0.js";
import { t as extractToolCallCode } from "./toolResultCode-CpOZOM7n.js";
// src/features/ai/instanceAi/assistantAgent/assistantCodeToolResults.ts
init_runtime_core_esm_bundler();
/**
* The code in the output of an Assistant code tool call, or `undefined` for
* another call, an output without code, or code too long to highlight. The
* default output block shortens long values, so it shows those.
*/
function getAssistantToolCallCode(toolCall) {
	const { toolName, args } = unwrapToolCatalogCall(toolCall.tool, isRecord(toolCall.input) ? toolCall.input : {});
	const code = extractToolCallCode(toolName, args, toolCall.output);
	return code && code.length <= 1e5 ? code : void 0;
}
/** Shows the workflow code and node type definitions of the Assistant tools as highlighted code. */
var assistantCodeToolResultExtension = {
	key: "assistant_tool_result_code",
	matchToolOutput: (toolCall) => getAssistantToolCallCode(toolCall) !== void 0,
	toolOutputComponent: defineAsyncComponent(async () => await __vitePreload(() => import("./AssistantToolResultCode-CVgLQh6e.js"), __vite__mapDeps([0,1,2,3,4,5,6,7,8,9,10])))
};
export { getAssistantToolCallCode as n, assistantCodeToolResultExtension as t };
