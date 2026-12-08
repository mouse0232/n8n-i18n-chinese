import { Lf as init_reactivity_esm_bundler, Ud as createBlock, Vd as computed, Wd as createCommentVNode, Zd as defineComponent, ep as unref, hf as openBlock, nf as init_runtime_core_esm_bundler } from "./vendor-A743J4Eq.js";
import { eM as AiActivityStep_default } from "./app-cvc5rNjp.js";
import { t as useInstanceContextLabel } from "./instanceContextLabels-DXmrEL3w.js";
import { n as parseInstanceContextHostEvent } from "./assistantHostEvents-BQKli9RQ.js";
// src/features/ai/instanceAi/assistantAgent/AssistantInstanceContextHostEvent.vue?vue&type=script&setup=true&lang.ts
init_runtime_core_esm_bundler(), init_reactivity_esm_bundler();
// src/features/ai/instanceAi/assistantAgent/AssistantInstanceContextHostEvent.vue
var AssistantInstanceContextHostEvent_default = /* @__PURE__ */ defineComponent({
	__name: "AssistantInstanceContextHostEvent",
	props: { event: {} },
	setup(__props) {
		const props = __props;
		const { getInstanceContextLabel } = useInstanceContextLabel();
		const label = computed(() => {
			const summary = parseInstanceContextHostEvent(props.event);
			return summary ? getInstanceContextLabel(summary) : "";
		});
		return (_ctx, _cache) => {
			return label.value ? (openBlock(), createBlock(unref(AiActivityStep_default), {
				key: 0,
				label: label.value,
				"has-content": false,
				"data-test-id": "assistant-agent-instance-context"
			}, null, 8, ["label"])) : createCommentVNode("", true);
		};
	}
});
export { AssistantInstanceContextHostEvent_default as default };
