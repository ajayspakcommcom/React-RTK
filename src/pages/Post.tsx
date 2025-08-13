import { useParams } from "react-router-dom";
import { useGetPostQuery } from "../services/api";


export default function Post() {
  const { id } = useParams();
  const { data, isFetching } = useGetPostQuery(Number(id));
  if (!data) return <p>Loading…</p>;
  return (
    <article>
      <h2>{data.title}</h2>
      {isFetching && <small>Refreshing…</small>}
      <p>{data.body}</p>
    </article>
  );
}
