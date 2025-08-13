import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

export interface Post {
    id: number;
    title: string;
    body: string;
}

export const api = createApi({
    reducerPath: "api",
    baseQuery: fetchBaseQuery({
        baseUrl: import.meta.env.VITE_API_URL ?? "https://jsonplaceholder.typicode.com",
    }),
    tagTypes: ["Post"],
    refetchOnFocus: true,
    refetchOnReconnect: true,
    endpoints: (build) => ({
        getPosts: build.query<Post[], void>({
            query: () => "/posts",
            providesTags: (result) =>
                result ? [...result.map(({ id }) => ({ type: "Post" as const, id })),{ type: "Post" as const, id: "LIST" }] : [{ type: "Post", id: "LIST" }],
        }),
        getPost: build.query<Post, number>({
            query: (id) => `/posts/${id}`,
            providesTags: (_res, _err, id) => [{ type: "Post", id }],
        }),
        addPost: build.mutation<Post, Partial<Post>>({
            query: (body) => ({
                url: "/posts",
                method: "POST",
                body,
            }),
            invalidatesTags: [{ type: "Post", id: "LIST" }],
        }),
        updatePost: build.mutation<Post, Partial<Post> & Pick<Post, "id">>({
            query: ({ id, ...patch }) => ({
                url: `/posts/${id}`,
                method: "PUT",
                body: patch,
            }),
            invalidatesTags: (_res, _err, { id }) => [{ type: "Post", id }],
        }),
        deletePost: build.mutation<{ success: boolean; id: number }, number>({
            query: (id) => ({ url: `/posts/${id}`, method: "DELETE" }),
            invalidatesTags: (_res, _err, id) => [{ type: "Post", id }, { type: "Post", id: "LIST" }],
        }),
    }),
});

// Auto-generated hooks
export const {
    useGetPostsQuery,
    useGetPostQuery,
    useAddPostMutation,
    useUpdatePostMutation,
    useDeletePostMutation,
} = api;
