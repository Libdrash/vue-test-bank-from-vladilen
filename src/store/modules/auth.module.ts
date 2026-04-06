import { Module } from "vuex";
import { RootState } from "..";
import axios, { AxiosError } from "axios";
import { error } from "@/utils/error";

const FB_KEY = process.env.VUE_APP_FB_KEY;

interface AuthState {
  token: string | null;
}
const TOKEN_KEY = "jwt-token";
export const authModule: Module<AuthState, RootState> = {
  namespaced: true,
  state: (): AuthState => {
    return {
      token: localStorage.getItem(TOKEN_KEY) || null,
    };
  },
  getters: {
    token(state) {
      return state.token;
    },
    isAuthenticated(_, getters) {
      return !!getters.token;
    },
  },
  mutations: {
    setToken(state, token) {
      state.token = token;
      localStorage.setItem(TOKEN_KEY, token);
    },
    logout(state, token) {
      state.token = null;
      localStorage.removeItem(TOKEN_KEY);
    },
  },
  actions: {
    async login({ commit, dispatch }, payload) {
      try {
        const url = `https://identitytoolkit.googleapis.com/v1/accounts:signInWithPassword?key=${FB_KEY}`;
        const res = await axios.post(url, {
          ...payload,
          returnSecureToken: true,
        });

        commit("setToken", res.data.idToken);
        commit("clearMessage", null, { root: true });
      } catch (e) {
        const err = e as AxiosError<{ error: { message: string } }>;

        dispatch(
          "setMessage",
          {
            value: error(err.response?.data.error.message),
            type: "danger",
          },
          { root: true },
        );
        throw new Error();
      }
    },
  },
};
