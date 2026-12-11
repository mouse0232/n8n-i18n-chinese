import { Bd as createVNode, Gf as unref, Hd as defineComponent, Md as computed, Of as init_reactivity_esm_bundler, Pd as createBlock, Sf as withCtx, Vo as useRoute, of as openBlock, qd as init_runtime_core_esm_bundler } from "./vendor-DPbs-c9m.js";
import { n as ProjectSelfHealingSection_default } from "./src-C-pzqS88.js";
import { t as PageViewLayout_default } from "./PageViewLayout-R7_txnrr.js";
import { t as ResourcesListSkeleton_default } from "./ResourcesListSkeleton-3pA-Bza-.js";
import { t as ProjectHeader_default } from "./ProjectHeader-CD3WuA7M.js";
import { hg as useProjectsStore } from "./app-UZria5bf.js";
// src/features/collaboration/projects/views/PersonalSelfHealingView.vue?vue&type=script&setup=true&lang.ts
init_runtime_core_esm_bundler(), init_reactivity_esm_bundler();
// src/features/collaboration/projects/views/PersonalSelfHealingView.vue
var PersonalSelfHealingView_default = /* @__PURE__ */ defineComponent({
	__name: "PersonalSelfHealingView",
	setup(__props) {
		const route = useRoute();
		const projectsStore = useProjectsStore();
		const projectId = computed(() => {
			const id = projectsStore.currentProject?.id;
			return id && id === route.params.projectId ? id : void 0;
		});
		return (_ctx, _cache) => {
			return openBlock(), createBlock(PageViewLayout_default, null, {
				header: withCtx(() => [createVNode(ProjectHeader_default, { "main-button": "selfHealing" })]),
				default: withCtx(() => [projectId.value ? (openBlock(), createBlock(unref(ProjectSelfHealingSection_default), {
					key: 0,
					"project-id": projectId.value,
					variant: "personalTab"
				}, {
					loading: withCtx(() => [createVNode(ResourcesListSkeleton_default)]),
					_: 1
				}, 8, ["project-id"])) : (openBlock(), createBlock(ResourcesListSkeleton_default, { key: 1 }))]),
				_: 1
			});
		};
	}
});
export { PersonalSelfHealingView_default as default };
