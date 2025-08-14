import { useEffect, useState } from "react";
import {
  useGetTestsQuery,
  useAddTestMutation,
  useDeleteTestMutation,
  useUpdateTestMutation,
} from "../services/testApi";

type Test = {
  _id: string;
  name: string;
  profilePicture: string;
};

export default function Home() {
  // const { data, isLoading, isError, error, refetch } = useGetTestsQuery();
  // const { data, isLoading, isError, error, refetch, isFetching, isSuccess, isUninitialized, status,currentData,endpointName,fulfilledTimeStamp,originalArgs,requestId,startedTimeStamp } = useGetTestsQuery(undefined, {skip: false, refetchOnFocus: false, refetchOnReconnect: true});
  
  const { data, isLoading, isError, error, refetch } = useGetTestsQuery(undefined, {skip: false, refetchOnFocus: true, refetchOnReconnect: true});

  const { count, count1 } = useGetTestsQuery(undefined, {selectFromResult: ({ data }) => ({ count: data?.length ?? 0, count1:  (data?.length ?? 0) - 5}),});

  console.log('count', count);
  console.log('count1', count1);

  const [addPost, { isLoading: isAdding }] = useAddTestMutation();
  const [deletePost, { isLoading: isDeleting }] = useDeleteTestMutation();
  const [updatePost, { isLoading: isUpdating }] = useUpdateTestMutation();

  // Add form state
  const [name, setName] = useState("");
  const [profilePicture, setProfilePicture] = useState("");

  // Edit state
  const [editId, setEditId] = useState<string | null>(null);
  const [editName, setEditName] = useState("");
  const [editProfile, setEditProfile] = useState("");

  if (isLoading) return <p>Loading…</p>;
  if (isError) return <pre>Error: {JSON.stringify(error, null, 2)}</pre>;

  const startEdit = (row: Test) => {
    setEditId(row._id);
    setEditName(row.name ?? "");
    setEditProfile(row.profilePicture ?? "");
  };

  const cancelEdit = () => {
    setEditId(null);
    setEditName("");
    setEditProfile("");
  };

  const saveEdit = async () => {
    if (!editId) return;
    await updatePost({ _id: editId, name: editName, profilePicture: editProfile });
    cancelEdit();
  };

  return (
    <section>
      <h1>Posts</h1>

      {/* Add Post Form */}
      <form
        onSubmit={async (e) => {
          e.preventDefault();
          if (!name.trim() || !profilePicture.trim()) return;
          await addPost({ name, profilePicture });
          setName("");
          setProfilePicture("");
        }}
        style={{ display: "flex", gap: 8, marginBottom: 12 }}
      >
        <input
          placeholder="Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <input
          placeholder="Profile Picture"
          value={profilePicture}
          onChange={(e) => setProfilePicture(e.target.value)}
        />
        <button disabled={isAdding}>Add</button>
        <button type="button" onClick={() => refetch()}>
          Refetch
        </button>
      </form>

      {/* <button onClick={() => setIsData(true)}>Toggle Data</button> */}

      {/* Data Table */}
      <table border={1} cellPadding={8} cellSpacing={0} style={{ width: "100%", maxWidth: 800 }}>
        <thead>
          <tr>
            <th style={{ textAlign: "left" }}>Name</th>
            <th style={{ textAlign: "left" }}>Profile</th>
            <th style={{ textAlign: "left", width: 220 }}>Actions</th>
          </tr>
        </thead>
        <tbody>
          {data?.slice(0, 10).map((p: Test) => {
            const isRowEditing = editId === p._id;

            return (
              <tr key={p._id}>
                <td>
                  {isRowEditing ? (
                    <input
                      value={editName}
                      onChange={(e) => setEditName(e.target.value)}
                    />
                  ) : (
                    p.name
                  )}
                </td>
                <td>
                  {isRowEditing ? (
                    <input
                      value={editProfile}
                      onChange={(e) => setEditProfile(e.target.value)}
                    />
                  ) : (
                    p.profilePicture
                  )}
                </td>
                <td>
                  {isRowEditing ? (
                    <>
                      <button onClick={saveEdit} disabled={isUpdating}>
                        {isUpdating ? "Saving…" : "Save"}
                      </button>
                      <button onClick={cancelEdit} style={{ marginLeft: 8 }}>
                        Cancel
                      </button>
                    </>
                  ) : (
                    <>
                      <button onClick={() => startEdit(p)}>Update</button>
                      <button
                        onClick={async () => {
                          await deletePost(p._id);
                        }}
                        style={{ marginLeft: 8 }}
                        disabled={isDeleting}
                      >
                        {isDeleting ? "Deleting…" : "Delete"}
                      </button>
                    </>
                  )}
                </td>
              </tr>
            );
          })}
          {!data?.length && (
            <tr>
              <td colSpan={3}>No records found.</td>
            </tr>
          )}
        </tbody>
      </table>
    </section>
  );
}
