import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

type ApiEnvelope<T> = {
  status: string;
  data: T;
  error: unknown | null;
  msg: string | null;
};

export interface Test {
  _id: string;
  name: string;
  profilePicture: string;
  is_deleted: boolean;
  created_at: string;
  updated_at: string;
  deleted_at: string | null;
  __v: number;
}

export const testApi = createApi({
    reducerPath: "testApi",
    baseQuery: fetchBaseQuery({
        baseUrl: import.meta.env.VITE_API_URL ?? "http://localhost:3333/api"
    }),
    tagTypes: ["Test"],
    refetchOnFocus: true,
    refetchOnReconnect: true,
    endpoints: (build) => ({

        // GET /api/test  ->  { status, data: Test[] }
        getTests: build.query<Test[], void>({
            query: () => ({ url: "/test", method: "GET",  }),
            transformResponse: (res: ApiEnvelope<Test[]>) => res?.data ?? [],
            providesTags: (result) => [...((Array.isArray(result) ? result : []).map((item) => ({type: "Test" as const,id: item._id}))),{ type: "Test" as const, id: "LIST" }],
        }),

        // GET /api/test/:id  ->  { status, data: Test }
        getTest: build.query<Test, string>({
            query: (id) => ({ url: `/test/${id}`, method: "GET" }),
            transformResponse: (res: ApiEnvelope<Test>) => res.data,
            providesTags: (_res, _err, id) => [{ type: "Test", id }],
        }),

        // POST /api/test  ->  { status, data: Test }
        addTest: build.mutation<Test, Partial<Test>>({
            query: (body) => ({url: "/test",method: "POST",body}),
            transformResponse: (res: ApiEnvelope<Test>) => res.data,
            invalidatesTags: [{ type: "Test", id: "LIST" }],
        }),
        
        // PUT /api/test/:id  ->  { status, data: Test }
        updateTest: build.mutation<Test, Partial<Test> & { _id: string }>({
            query: ({ _id, ...patch }) => ({url: `/test/${_id}`,method: "PUT",body: patch}),
            transformResponse: (res: ApiEnvelope<Test>) => res.data,
            invalidatesTags: (_res, _err, { _id }) => [{ type: "Test", id: _id }],
        }),

        // DELETE /api/test/:id  ->  { status, data: { success: boolean, _id: string } } (adjust if different)
        deleteTest: build.mutation<{ success: boolean; _id: string }, string>({
            query: (id) => ({ url: `/test/${id}`, method: "DELETE" }),
            invalidatesTags: (_res, _err, id) => [{ type: "Test", id },{ type: "Test", id: "LIST" }],
        })

    }),
});

// Auto-generated hooks
export const {useGetTestsQuery,useGetTestQuery,useAddTestMutation,useUpdateTestMutation,useDeleteTestMutation} = testApi;
