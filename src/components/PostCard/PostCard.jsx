const PostCard = ({ post: { title, body } }) => {
  return (
    <>
      <h2>{title}</h2>
      <p>{body}</p>
    </>
  )
}

export default PostCard
