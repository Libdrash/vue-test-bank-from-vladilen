import { createStore, createLogger } from "vuex";
import { authModule } from "./modules/auth.module";
import { requestModule } from "./modules/request.module";

const plugins = [];

if (process.env.NODE_ENV === "development") {
  plugins.push(createLogger());
}

export interface RootState {
  message: null | {
    value: string;
    type: string;
  };
  sidebar: boolean;
}

export default createStore<RootState>({
  state() {
    return {
      message: null,
      sidebar: false,
    };
  },
  plugins,
  mutations: {
    setMessage(state, message) {
      state.message = message;
    },
    clearMessage(state) {
      state.message = null;
    },
    openSidebar(state) {
      state.sidebar = true;
    },
    closeSidebar(state) {
      state.sidebar = false;
    },
  },
  actions: {
    setMessage({ commit }, message) {
      commit("setMessage", message);
      setTimeout(() => {
        commit("clearMessage");
      }, 5000);
    },
  },
  modules: { auth: authModule, request: requestModule },
});
