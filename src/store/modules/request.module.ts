import { Module } from "vuex";
import { RootState } from "..";
import { requestAxios } from "@/axios/request";

export type StatusType = "active" | "canceled" | "done" | "pending";
export type RequestType = {
  id: string;
  amount: number;
  fio: string;
  phone: string;
  status: StatusType;
};
interface RequestState {
  requests: Array<RequestType>;
}

interface ApiError {
  message: string;
  response?: {
    data?: {
      error?: string;
    };
    status?: number;
  };
}

export const requestModule: Module<RequestState, RootState> = {
  namespaced: true,
  state() {
    return {
      requests: [],
    };
  },
  getters: {
    requests(state) {
      return state.requests;
    },
  },
  mutations: {
    setRequests(state, requests) {
      state.requests = requests;
    },
    addRequest(state, request) {
      state.requests.push(request);
    },
  },
  actions: {
    async load({ commit, dispatch, rootGetters }) {
      try {
        const token = rootGetters["auth/token"];
        const { data } = await requestAxios.get(`/requests.json?auth=${token}`);
        const requests = Object.keys(data).map((id) => ({
          ...data[id],
          id,
        }));
        commit("setRequests", requests);
      } catch (e) {
        const error = e as ApiError;
        dispatch(
          "setMessage",
          {
            value: error.message,
            type: "danger",
          },
          { root: true },
        );
      }
    },
    async loadById({ dispatch, rootGetters }, id) {
      try {
        const token = rootGetters["auth/token"];
        const { data } = await requestAxios.get(
          `/requests/${id}.json?auth=${token}`,
        );
        return { ...data, id } as RequestType;
      } catch (e) {
        const error = e as ApiError;
        dispatch(
          "setMessage",
          {
            value: error.message,
            type: "danger",
          },
          { root: true },
        );
      }
    },
    async removeById({ dispatch, rootGetters }, id) {
      try {
        const token = rootGetters["auth/token"];
        await requestAxios.delete(`/requests/${id}.json?auth=${token}`);
        dispatch(
          "setMessage",
          {
            value: "Успешно!",
            type: "primary",
          },
          { root: true },
        );
      } catch (e) {
        const error = e as ApiError;
        dispatch(
          "setMessage",
          {
            value: error.message,
            type: "danger",
          },
          { root: true },
        );
      }
    },
    async updateById({ dispatch, rootGetters }, request) {
      try {
        const { id, ...rest } = request;
        const token = rootGetters["auth/token"];
        await requestAxios.put(`/requests/${id}.json?auth=${token}`, rest);

        dispatch(
          "setMessage",
          {
            value: "Успешно!",
            type: "primary",
          },
          { root: true },
        );
      } catch (e) {
        const error = e as ApiError;
        dispatch(
          "setMessage",
          {
            value: error.message,
            type: "danger",
          },
          { root: true },
        );
      }
    },

    async create({ dispatch, commit, rootGetters }, payload) {
      try {
        const token = rootGetters["auth/token"];
        const { data } = await requestAxios.post(
          `/requests.json?auth=${token}`,
          payload,
        );

        commit("addRequest", { ...payload, id: data.name });

        dispatch(
          "setMessage",
          {
            value: "Заявка успешно создана!",
            type: "primary",
          },
          { root: true },
        );
      } catch (e) {
        const error = e as ApiError;
        dispatch(
          "setMessage",
          {
            value: error.message,
            type: "danger",
          },
          { root: true },
        );
      }
    },
  },
};
