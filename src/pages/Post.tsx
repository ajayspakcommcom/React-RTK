import { useParams } from "react-router-dom";
import { useGetTestQuery } from "../services/testApi";


export default function Post() {
  const { id } = useParams();
  const { data, isFetching } = useGetTestQuery(id!);
  if (!data) return <p>Loading…</p>;
  return (
    <article>
      <h2>{data.name}</h2>
      {isFetching && <small>Refreshing…</small>}
      <p>{data.name}</p>
    </article>
  );
}
