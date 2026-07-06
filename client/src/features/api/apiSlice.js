import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

export const apiSlice = createApi({
  reducerPath: "api",
  baseQuery: fetchBaseQuery({
    baseUrl: "http://localhost:5000/api",
    prepareHeaders: (headers, { getState }) => {
      const token = getState().auth.token;
      if (token) {
        headers.set("authorization", `Bearer ${token}`);
      }
      return headers;
    },
  }),
  tagTypes: ["Question", "Answer", "Vote"],
  endpoints: (builder) => ({
    login: builder.mutation({
      query: (credentials) => ({
        url: "/login",
        method: "POST",
        body: credentials,
      }),
    }),
    getUserInfo: builder.query({
      query: () => "/userInfo",
    }),
    getQuestions: builder.query({
      query: () => "/getQuestions",
      providesTags: ["Question", "Vote"],
    }),
    getQuestionAnswer: builder.query({
      query: (id) => `/getQuestionAnswer/${id}`,
      providesTags: ["Answer"],
    }),
    createQuestion: builder.mutation({
      query: (questionData) => ({
        url: "/createQuestion",
        method: "POST",
        body: questionData,
      }),
      invalidatesTags: ["Question"],
    }),
    createAnswer: builder.mutation({
      query: (answerData) => ({
        url: "/answer",
        method: "POST",
        body: answerData,
      }),
      invalidatesTags: ["Answer", "Question"],
    }),
    vote: builder.mutation({
      query: (voteData) => ({
        url: "/vote",
        method: "POST",
        body: voteData,
      }),
      invalidatesTags: ["Answer", "Question"],
    }),
    getVotes: builder.query({
      query: (answerId) => `/getVotes/${answerId}`,
    }),
  }),
});

export const {
  useLoginMutation,
  useGetUserInfoQuery,
  useGetQuestionsQuery,
  useGetQuestionAnswerQuery,
  useCreateQuestionMutation,
  useCreateAnswerMutation,
  useVoteMutation,
  useGetVotesQuery,
} = apiSlice;