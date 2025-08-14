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

export const testApi1 = createApi({
    reducerPath: "testApi1",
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
            transformResponse: (res: ApiEnvelope<Test[]>) => {
                // console.log('res?.data', res?.data);
                return res?.data ?? []
            },
            // providesTags: (result) => [...((Array.isArray(result) ? result : []).map((item) => ({type: "Test" as const,id: item._id}))),{ type: "Test" as const, id: "LIST" }],
            providesTags: (result) => {
                // console.log("providesTags called with:", result);
                const tags = [
                        ...((Array.isArray(result) ? result : []).map((item) => {
                        //console.log("Mapping item to tag:", item);
                        return { type: "Test" as const, id: item._id };
                        })),
                        { type: "Test" as const, id: "LIST" },
                ];
                return tags;
            },
        }),

        // GET /api/test/:id  ->  { status, data: Test }
        getTest: build.query<Test, string>({
            query: (id) => ({ url: `/test/${id}`, method: "GET" }),
            transformResponse: (res: ApiEnvelope<Test>) => {
                return res?.data ?? []
            },
            // providesTags: (_res, _err, id) => [{ type: "Test", id }],
            providesTags: (res, err, id) => {
                console.log("providesTags called");
                console.log("Result:", res);
                console.log("Error:", err);
                console.log("Arg (id):", id);

                const tags = [{ type: "Test" as const, id }];
                console.log("Tags returned:", tags);

                return tags;
            },
        }),

        // POST /api/test  ->  { status, data: Test }
        addTest: build.mutation<Test, Partial<Test>>({
            query: (body) => ({url: "/test",method: "POST",body}),
            transformResponse: (res: ApiEnvelope<Test>) => {
                return res?.data ?? []
            },
            invalidatesTags: [{ type: "Test", id: "LIST" }],
             async onQueryStarted(arg, { queryFulfilled }) {
                console.log("Mutation started with arg:", arg);
                try {
                const res = await queryFulfilled;
                console.log("Mutation success:", res);
                console.log("Invalidated tags: [{ type: 'Test', id: 'LIST' }]");
                } catch (err) {
                console.log("Mutation failed:", err);
                }
            },
        }),
        
        // PUT /api/test/:id  ->  { status, data: Test }
        updateTest: build.mutation<Test, Partial<Test> & { _id: string }>({
            query: ({ _id, ...patch }) => ({url: `/test/${_id}`,method: "PUT",body: patch}),
            transformResponse: (res: ApiEnvelope<Test>) => {
                return res?.data;
            },
            // invalidatesTags: (_res, _err, { _id }) => [{ type: "Test", id: _id }],
            invalidatesTags: (res, err, arg) => {
                console.log("=== invalidatesTags called ===");
                console.log("Result:", res);
                console.log("Error:", err);
                console.log("Arg:", arg); // full argument object
                console.log("Extracted _id:", arg?._id);
                return [{ type: "Test" as const, id: arg?._id }];
            },
        }),

        // DELETE /api/test/:id  ->  { status, data: { success: boolean, _id: string } } (adjust if different)
        deleteTest: build.mutation<{ success: boolean; _id: string }, string>({
            query: (id) => ({ url: `/test/${id}`, method: "DELETE" }),
            // invalidatesTags: (_res, _err, id) => [{ type: "Test", id },{ type: "Test", id: "LIST" }],
            invalidatesTags: (res, err, id) => {
                console.log("[invalidatesTags] called");
                console.log("  result:", res);   // { success: boolean, _id: string } on success
                console.log("  error:", err);    // FetchBaseQueryError | SerializedError | undefined
                console.log("  arg (id):", id);  // the id you passed to the mutation
                const tags = [{ type: "Test" as const, id },{ type: "Test" as const, id: "LIST" }];
                console.log("returning tags:", tags);
                return tags;
            },
        })

    }),
});

// Auto-generated hooks
export const {useGetTestsQuery,useGetTestQuery,useAddTestMutation,useUpdateTestMutation,useDeleteTestMutation} = testApi1;
