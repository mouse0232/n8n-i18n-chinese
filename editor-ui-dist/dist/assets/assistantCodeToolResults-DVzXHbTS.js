const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/AssistantToolResultCode-B77K2BSh.js","assets/vendor-A743J4Eq.js","assets/rolldown-runtime-DpEnGzO4.js","assets/vendor-CB64RKTG.css","assets/app-cvc5rNjp.js","assets/app-CjKNC9Wr.css","assets/ToolDataBlock-W7jnfQLt.js","assets/ToolDataBlock-BAl44PHS.css","assets/ToolDataViews-XnXOOU5B.js","assets/ToolDataSection-SQ-3xEiu.js","assets/ToolDataSection-ahqXVLHm.css","assets/AssistantToolResultCode-DJM_jZFu.css"])))=>i.map(i=>d[i]);
import { CO as unwrapToolCatalogCall, Hj as isRecord, yP as __vitePreload } from "./app-cvc5rNjp.js";
import { Xd as defineAsyncComponent, nf as init_runtime_core_esm_bundler } from "./vendor-A743J4Eq.js";
import "./ToolDataBlock-W7jnfQLt.js";
import { t as extractToolCallCode } from "./toolResultCode-Bs0i6YjL.js";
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
	toolOutputComponent: defineAsyncComponent(async () => await __vitePreload(() => import("./AssistantToolResultCode-B77K2BSh.js"), __vite__mapDeps([0,1,2,3,4,5,6,7,8,9,10,11])))
};
export { getAssistantToolCallCode as n, assistantCodeToolResultExtension as t };
