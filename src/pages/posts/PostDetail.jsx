import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { getPostById } from "../../services/postService";

export default function PostDetail() {
  const { slug } = useParams();
  const [post, setPost] = useState(null);

  useEffect(() => {
    getPostById(slug).then(setPost).catch(console.error);
  }, [slug]);

  // useEffect(() => {
  //   const loadData = async () => {
  //     try {
  //       setLoading(true);
  //       const data = await getPostById(slug);
  //       setPost(data);
  //     } catch (err) {
  //       setError(err.message);
  //     } finally {
  //       setLoading(false);
  //     }
  //   };

  //   loadData();
  // }, [slug]);

  if (!post) return <div>Loading...</div>;

  return (
    <div>
      <h3>{post.title}</h3>
      <p>{post.name}</p>
      <p>Tác giả: {post.author_name}</p>
      <p>Ngày đăng: {post.published_at}</p>
      <Link to="/posts">Quay lại</Link>
    </div>
  );
}
