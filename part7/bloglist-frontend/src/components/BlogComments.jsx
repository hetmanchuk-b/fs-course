import PropTypes from "prop-types";
import BlogForm from "./BlogForm.jsx";
import Toggleable from "./Toggleable.jsx";
import {useRef} from "react";

const BlogComments = ({comments, onSaveComment, isPending}) => {
  const commentFormRef = useRef(null);

  const handleComment = async (e) => {
    e.preventDefault();
    const body = e.target.comment.value
    await onSaveComment(body)
    e.target.comment.value = ''
    commentFormRef.current.toggleVisibility()
  }

  return (
    <div className="bg-zinc-800 pt-4">
      <h3 className="text-center font-semibold text-lg md:text-xl mb-4">Comments</h3>

      <div className="px-2">
        <Toggleable buttonLabel='Create new comment' className="px-4" refs={commentFormRef}>
          <form onSubmit={handleComment} className="flex flex-col gap-2">
            {/*<input type="text" placeholder='Comment' name='comment'/>*/}
            <textarea name="comment" placeholder='Leave comment' className="w-full text-lg"></textarea>
            <button type='submit' disabled={isPending}>Add comment</button>
          </form>
        </Toggleable>
      </div>


      {comments.length > 0 ? (
        <ul className="mt-4">
          {comments.map((comment) => (
            <li key={comment._id} className="border-b-4 border-zinc-800 bg-neutral-900 odd:bg-gray-900 px-2 py-4 leading-tight">
              <span></span>
              {comment.body}
            </li>
          ))}
        </ul>
      ) : (
        <p className="text-neutral-400 text-center px-2 py-4">There are no comments here yet</p>
      )}
    </div>
  );
};

BlogComments.propTypes = {
  comments: PropTypes.array.isRequired,
  onSaveComment: PropTypes.func.isRequired,
  isPending: PropTypes.bool.isRequired
}

export default BlogComments;